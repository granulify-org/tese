#!/usr/bin/env python3
"""Assinatura de integridade do webbook.

Grava em assinatura/SHA256SUMS o SHA-256 de cada arquivo publicado, no formato
de `shasum -a 256`. O SHA-256 do próprio SHA256SUMS é a assinatura do site: um
único valor que muda quando qualquer arquivo publicado muda. Os revisores
conferem esse valor em verificar.html ou pelo terminal.

    python3 tools/assinatura.py             # gera o manifesto e mostra a assinatura
    python3 tools/assinatura.py --conferir  # confere o site publicado contra o manifesto local
"""

import argparse
import datetime
import hashlib
import json
import re
import subprocess
import sys
import urllib.request
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
PASTA = RAIZ / 'assinatura'
MANIFESTO = PASTA / 'SHA256SUMS'
RESUMO = PASTA / 'assinatura.json'
SITE = 'https://granulify-org.github.io/tese'
# Nomes que funcionam sem escape em URLs e no `while read` dos revisores.
NOME_SEGURO = re.compile(r'^[A-Za-z0-9._/-]+$')


def publicado(caminho):
    """Ficam fora a própria assinatura, as ferramentas do build e o que o GitHub Pages
    não serve como está: arquivos ocultos e Markdown, que o Jekyll converte."""
    partes = caminho.split('/')
    if any(parte.startswith('.') for parte in partes):
        return False
    if partes[0] in ('assinatura', 'tools'):
        return False
    return not caminho.endswith('.md')


def arquivos_do_site():
    saida = subprocess.run(
        ['git', 'ls-files', '-z', '--cached', '--others', '--exclude-standard'],
        cwd=RAIZ, capture_output=True, check=True,
    ).stdout.decode()
    nomes = sorted(n for n in set(saida.split('\0')) if n and publicado(n) and (RAIZ / n).is_file())
    inseguros = [n for n in nomes if not NOME_SEGURO.match(n)]
    if inseguros:
        sys.exit('Renomeie antes de assinar (use só letras, números, ".", "_", "-" e "/"):\n  ' + '\n  '.join(inseguros))
    return nomes


def sha256(dados):
    return hashlib.sha256(dados).hexdigest()


def nao_publicados(nomes):
    """Arquivos do manifesto com alterações ainda fora do último commit."""
    saida = subprocess.run(
        ['git', 'status', '--porcelain', '--untracked-files=all', '--', *nomes],
        cwd=RAIZ, capture_output=True, check=True, text=True,
    ).stdout
    return [linha[3:] for linha in saida.splitlines()]


def gerar():
    nomes = arquivos_do_site()
    manifesto = ''.join(f'{sha256((RAIZ / n).read_bytes())}  {n}\n' for n in nomes).encode()
    assinatura = sha256(manifesto)

    PASTA.mkdir(exist_ok=True)
    MANIFESTO.write_bytes(manifesto)
    anterior = json.loads(RESUMO.read_text()) if RESUMO.exists() else {}
    if anterior.get('hash') != assinatura:
        # A data só muda quando o conteúdo muda: gerar de novo a mesma versão não cria diferença.
        resumo = {
            'algoritmo': 'SHA-256',
            'hash': assinatura,
            'arquivos': len(nomes),
            'gerado_em': datetime.datetime.now().astimezone().isoformat(timespec='seconds'),
            'manifesto': 'assinatura/SHA256SUMS',
            'site': SITE + '/',
        }
        RESUMO.write_text(json.dumps(resumo, ensure_ascii=False, indent=2) + '\n')

    print(f'{len(nomes)} arquivos em assinatura/SHA256SUMS\n')
    print(f'Assinatura do site (SHA-256):\n  {assinatura}\n')
    print(f'Link para os revisores:\n  {SITE}/verificar.html?hash={assinatura}\n')
    pendentes = nao_publicados(nomes)
    if pendentes:
        print('Atenção: estes arquivos ainda não estão no último commit, então o site publicado não confere:')
        print('  ' + '\n  '.join(pendentes) + '\n')
    print('Faça commit e push de assinatura/ e do site, aguarde o GitHub Pages publicar e rode')
    print('  python3 tools/assinatura.py --conferir')
    print('antes de enviar a assinatura aos revisores.')


def baixar(url):
    pedido = urllib.request.Request(url, headers={'Cache-Control': 'no-cache', 'User-Agent': 'webbook-assinatura'})
    with urllib.request.urlopen(pedido, timeout=60) as resposta:
        return resposta.read()


def conferir(site):
    local = MANIFESTO.read_bytes()
    esperada = sha256(local)
    try:
        publicado_ = baixar(f'{site}/assinatura/SHA256SUMS')
    except OSError as erro:
        sys.exit(f'Não foi possível baixar {site}/assinatura/SHA256SUMS: {erro}')

    falhas = []
    if publicado_ != local:
        falhas.append('assinatura/SHA256SUMS publicado difere do local (o push foi publicado?)')
    for linha in publicado_.decode().splitlines():
        hash_, nome = linha.split('  ', 1)
        try:
            atual = sha256(baixar(f'{site}/{nome}'))
        except OSError as erro:
            falhas.append(f'{nome}: indisponível ({erro})')
            continue
        if atual != hash_:
            falhas.append(f'{nome}: alterado')

    print(f'Assinatura local:     {esperada}')
    print(f'Assinatura publicada: {sha256(publicado_)}')
    if falhas:
        print('\nO site publicado NÃO confere:\n  ' + '\n  '.join(falhas))
        sys.exit(1)
    print(f'\nO site publicado confere com a assinatura ({len(publicado_.splitlines())} arquivos).')


def main():
    parser = argparse.ArgumentParser(description='Assinatura SHA-256 do webbook publicado.')
    parser.add_argument('--conferir', nargs='?', const=SITE, metavar='URL',
                        help=f'confere o site publicado contra o manifesto local (padrão: {SITE})')
    args = parser.parse_args()
    if args.conferir:
        conferir(args.conferir.rstrip('/'))
    else:
        gerar()


if __name__ == '__main__':
    main()
