"""Exporta a versão HTML a partir dos arquivos da tese e do TeX4ht."""

import argparse
import html
import json
from pathlib import Path
import re
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]
THESIS = ROOT / "texto"
TOOLS = ROOT / "tools"
ASSETS = ROOT / "assets"
CHAPTER_HEADING = re.compile(
    r'<h2 class="(?:chapterHead|appendixHead|likechapterHead)">.*?</h2>', re.S
)
TITLEMARK = re.compile(r'<span class="titlemark">(.*?)</span>\s*(?:<br\s*/?>)?', re.S)
TAG = re.compile(r"<[^>]+>")
ID = re.compile(r'\sid="([^"]+)"')
NOTE_LINK = re.compile(
    r'<a\s+href="#(Hfootnote\.\d+)"\s*>\s*<span class="footnote-mark">\s*'
    r'<a\s+href="(main\d+\.html)#(fn[^"]+)"\s+role="doc-noteref"\s*>(.*?)</a></span></a>',
    re.S,
)


def plain(markup):
    return " ".join(html.unescape(TAG.sub("", markup)).split())


def sections(raw):
    abstracts = re.findall(r'<section role="doc-abstract".*?</section>', raw, re.S)
    if len(abstracts) != 2:
        raise ValueError("O Resumo em português e o Abstract devem estar presentes.")
    abstracts = [re.sub(r'<h3 class="abstracttitle">.*?</h3>', "", item, flags=re.S)
                 for item in abstracts]
    yield "resumo", "Resumo", "", "<h2>Resumo</h2>" + abstracts[0] + (
        '<h3 lang="en">Abstract</h3>' + abstracts[1]
    )

    begin = raw.index('<h2 class="chapterHead">')
    end = raw.index("</body>", begin)
    document = raw[begin:end]
    headings = list(CHAPTER_HEADING.finditer(document))
    for i, match in enumerate(headings):
        heading = match.group()
        mark = TITLEMARK.search(heading)
        badge = plain(mark[1]).title() if mark else ""
        title = plain(TITLEMARK.sub("", heading))
        slug = badge.lower().replace("í", "i").replace("ê", "e").replace(" ", "-")
        key = slug or "referencias"
        stop = headings[i + 1].start() if i + 1 < len(headings) else len(document)
        content = TITLEMARK.sub("", heading) + document[match.end():stop]
        yield key, title, badge, content


def acknowledgments():
    # A página do webbook acrescenta os profissionais da indústria aos agradecimentos do PDF.
    page = (TOOLS / "agradecimentos.html").read_text()
    source = (THESIS / "content/pt-br/front-matter/agradecimentos.tex").read_text()
    body = re.search(r"\\begin\{agradecimentos\}(.*?)\\end\{agradecimentos\}", source, re.S)
    if not body:
        raise ValueError("Os agradecimentos não foram localizados no LaTeX.")
    text = plain(page)
    for paragraph in re.split(r"\n\s*\n", body[1].strip()):
        if " ".join(paragraph.split()) not in text:
            raise ValueError("Os agradecimentos do PDF mudaram. Atualize tools/agradecimentos.html.")
    return page


def add_notes(content, converted):
    notes = {}
    for reference, filename, note_id, _ in NOTE_LINK.findall(content):
        document = (converted / filename).read_text()
        note = re.search(r'<aside role="doc-footnote".*?</aside>', document, re.S)
        if note is None or note_id not in note[0]:
            raise ValueError(f"Nota ausente: {note_id}")
        notes[note_id] = note[0].replace(
            "</aside>", f'<a class="note-return" href="#{reference}">Voltar ao trecho</a></aside>'
        )
    if notes:
        content = NOTE_LINK.sub(r'<a id="\1" href="#\3" role="doc-noteref">\4</a>', content)
        content += '<section class="book-notes"><h3>Notas</h3>' + "".join(notes.values()) + "</section>"
    return content


def clean_table_ids(content):
    seen = set()

    def unique(match):
        if match[1] in seen:
            return ""
        seen.add(match[1])
        return match[0]

    # Linhas de continuação geradas pelo TeX4ht podem repetir IDs de tabela.
    return re.sub(r'\sid="(TBL-[^"]+)"', unique, content)


def copy_images(content, converted):
    def image(match):
        relative = Path(match[1])
        source = converted / relative
        if not source.is_file():
            raise FileNotFoundError(source)
        name = relative.name.replace("-.png", ".png")
        target = ASSETS / name
        pdf = source.with_name(name).with_suffix(".pdf")
        if relative.name.endswith("-.png") and pdf.is_file() and shutil.which("pdftoppm"):
            subprocess.run(
                ["pdftoppm", "-png", "-r", "175", "-singlefile", str(pdf), str(target.with_suffix(""))],
                check=True,
            )
        else:
            shutil.copyfile(source, target)
        return f'src="assets/{name}"'
    return re.sub(r'\bsrc="([^"]+)"', image, content)


def metadata(converted, content):
    raw_acronyms = (THESIS / "content/pt-br/front-matter/acronyms.tex").read_text()
    acronyms = dict(
        (sigla.replace(r"\_", "_"), definition.replace(r"\_", "_"))
        for sigla, definition in re.findall(
            r'\\newacronym(?:\[[^\]]*\])?\{[^}]+\}\{([^}]+)\}\{([^}]+)\}', raw_acronyms
        )
    )
    anchors = set(ID.findall(content))
    auxiliary = (converted / "main.aux").read_text()
    equations = {
        key: {"anchor": anchor, "number": int(number)}
        for key, anchor, number in re.findall(
            r'\\newlabel\{(eq:[^}]+)\}\{\{\\rEfLiNK\{([^}]+)\}.*?\{equation\}(\d+)',
            auxiliary,
        )
    }
    if not equations or not all(item["anchor"] in anchors for item in equations.values()):
        raise ValueError("Os destinos das equações não foram localizados no HTML.")
    labels = dict(re.findall(r'\\newlabel\{([^}]+)\}\{\{\\rEfLiNK\{([^}]+)\}', auxiliary))
    guide_sections = {}
    for label in (
        "sub:met-contexto-inicial", "sub:met-casos", "sub:objetivosespecifos",
        "sub:tr-questoes", "tab:tr-dimensoes", "ap:matrizes-mapeamento", "sub:fund-niveis",
        "tab:tr-criterios-operacionais", "sec:granulify-indicadores", "sub:questoes_pesquisa",
        "tab:met-rastreabilidade-triangulacao", "tab:res-triangulacao-itens-t1",
        "tab:res-triangulacao-itens-t2", "tab:res-utilidade-t2",
        "tab:tr-inclusao", "tab:tr-exclusao", "tab:tr-corpus", "tab:ap-metricas-mapeamento",
        "tab:ap-niveis-mapeamento", "tab:met-questionario", "ap:triangulacao-itens", "tab:intro-producao",
    ):
        anchor = labels.get(label)
        if anchor not in anchors:
            raise ValueError(f"O destino de {label} não foi localizado no HTML.")
        guide_sections[label] = anchor
    case_sections = {label: guide_sections[label] for label in ("sub:met-contexto-inicial", "sub:met-casos")}
    return {"acronyms": acronyms, "equations": equations, "caseSections": case_sections,
            "guideSections": guide_sections}


def cover_metadata():
    source = (THESIS / "config/metadata.tex").read_text()
    profiles = {
        "Yan de Lima Justino": {
            "LinkedIn": "https://www.linkedin.com/in/yanjustino/",
            "ORCID": "https://orcid.org/0000-0001-7248-716X",
        },
        "Rafael Batista Duarte": {
            "LinkedIn": "https://br.linkedin.com/in/rafaelbatistaduarte/en",
            "ORCID": "https://orcid.org/0000-0003-3697-263X",
        },
        "Carlos Eduardo da Silva": {
            "LinkedIn": "https://www.linkedin.com/in/kaduardo",
            "ORCID": "https://orcid.org/0000-0001-9608-439X",
        },
    }
    fields = {}
    for token, command in {
        "TITLE": "titulo", "AUTHOR": "autor", "ADVISOR": "orientador", "COADVISOR": "coorientador",
    }.items():
        match = re.search(rf"^\\{command}\{{(.+)\}}[ \t]*$", source, re.M)
        if not match:
            raise ValueError(f"Metadado da capa ausente: {command}")
        value = re.sub(r"\\textbf\{\\(?:co)?orientadorname\}\s*", "", match[1])
        if token != "TITLE":
            value = value.removeprefix("Dr. ")
        fields[f"<!-- THESIS {token} -->"] = re.sub(
            r"\\textit\{([^{}]+)\}", r"<em>\1</em>", html.escape(value)
        )
        if token == "TITLE":
            continue
        name = value
        if name not in profiles:
            raise ValueError(f"Perfis da capa ausentes para {name}")
        photo = ASSETS / f"autor-foto-{name.split()[0].lower()}.png"
        fields[f"<!-- THESIS {token} PHOTO -->"] = (
            f'<img class="credit-photo" src="assets/{html.escape(photo.name, quote=True)}" '
            'width="48" height="48" alt="" loading="lazy">'
            if photo.is_file() else ""
        )
        fields[f"<!-- THESIS {token} LINKS -->"] = " ".join(
            f'<a href="{html.escape(url, quote=True)}" target="_blank" rel="noopener noreferrer" '
            f'aria-label="{service} de {html.escape(name, quote=True)}">{service}</a>'
            for service, url in profiles[name].items()
        )
    # Natureza do trabalho, como na folha de rosto.
    preamble = re.search(r"^\\preambulo\{(.+)\}[ \t]*$", source, re.M)
    if not preamble:
        raise ValueError("Metadado da capa ausente: preambulo")
    fields["<!-- THESIS PREAMBLE -->"] = html.escape(preamble[1])
    return fields


def render(converted):
    raw = (converted / "main.html").read_text()
    records = [("agradecimentos", "Agradecimentos", "", acknowledgments()), *sections(raw)]
    if len(records) != 16 or records[-1][0] != "apendice-d" or "</body>" not in raw:
        raise ValueError("Conversão incompleta. Verifique o relatório do TeX4ht.")
    articles, navigation = [], []
    for key, title, badge, content in records:
        content = add_notes(content, converted)
        content = copy_images(content, converted)
        if badge:
            content = f'<p class="chapter-badge">{html.escape(badge)}</p>' + content
        articles.append(
            f'<article class="chapter" id="{key}" data-title="{html.escape(title, quote=True)}" '
            f'data-badge="{html.escape(badge, quote=True)}">{content}</article>'
        )
        number = badge.split()[-1] if badge else ""
        navigation.append(
            f'<a href="#{key}" class="chapter-link">'
            f'<span class="nav-number" aria-hidden="true">{number}</span>'
            f'<span>{html.escape(title)}</span></a>'
        )
    book = clean_table_ids("\n".join(articles))
    targets = set(re.findall(r'href="#([^"]+)"', book))
    if missing := targets.difference(ID.findall(book)):
        raise ValueError(f"Destinos internos ausentes: {sorted(missing)}")
    index = metadata(converted, book)
    (ASSETS / "indice.js").write_text(
        "window.INDICE_TESE = " + json.dumps(index, ensure_ascii=False, indent=2) + ";\n"
    )
    layout = (TOOLS / "layout.html").read_text()
    for placeholder, value in cover_metadata().items():
        layout = layout.replace(placeholder, value)
    (ROOT / "index.html").write_text(
        layout.replace("<!-- NAVIGATION -->", "\n".join(navigation))
              .replace("<!-- CHAPTERS -->", book)
    )
    shutil.copyfile(THESIS / "main.pdf", ASSETS / "tese.pdf")
    print(f"{len(records)} partes, {len(index['acronyms'])} siglas e {len(index['equations'])} equações.")


def main():
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("--from-tex4ht", type=Path, help="Reaproveita uma conversão já gerada.")
    args = cli.parse_args()
    ASSETS.mkdir(exist_ok=True)
    if args.from_tex4ht:
        render(args.from_tex4ht)
        return
    with tempfile.TemporaryDirectory(prefix="webtese-") as stage:
        converted = Path(stage) / "latex"
        shutil.copytree(THESIS, converted, ignore=shutil.ignore_patterns(".texpadtmp", ".DS_Store"))
        command = ["make4ht", "-a", "warning", "-f", "html5", "main.tex", "mathml,charset=utf-8"]
        result = subprocess.run(command, cwd=converted, capture_output=True, text=True)
        if result.returncode and not (converted / "main.html").exists():
            raise RuntimeError(result.stdout + result.stderr)
        # O DOM do make4ht pode falhar na pós-conversão do documento grande.
        # Usamos o HTML já emitido e validamos seus capítulos, notas e âncoras.
        render(converted)


if __name__ == "__main__":
    main()
