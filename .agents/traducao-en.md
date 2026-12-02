# Reaplicar a tradução para inglês

Sincronize a edição inglesa do webbook com a edição em português depois de rodar `python3 tools/build.py`. Traduza o que mudou no texto e nas figuras e mantenha a tradução existente para o que não mudou.

## Mapa da edição inglesa

| Arquivo em inglês | Fonte em português | O que traduzir |
|---|---|---|
| `index.en.html` | `index.html` | A capa e os 16 `<article class="chapter">`, dos Agradecimentos ao Apêndice D. O resto da página é interface e só muda quando `tools/layout.html` mudar. |
| `assets/en/*.png` | Fontes em `texto/content/pt-br/chapters/*/figures/` | Os textos visíveis das figuras. |
| `assets/indice.en.js` | `assets/indice.js` | Só `acronyms`. Copie `equations`, `caseSections` e `guideSections` como estão, porque são âncoras. |
| `guia.en.js` | `guia.js` | Os valores de texto, com as mesmas chaves. |
| `assets/ui.en.js` | Textos passados a `translate()` em `webbook.js` e `figure-playback.js` | Um par por texto. A chave é o texto em português. |
| `simulacao/en/evolution/index.html`, os textos em inglês de `simulacao/evolucao/reais.js` e `regimes` em `simulacao/idioma.js` | `simulacao/evolucao/index.html`, os textos em português de `reais.js` e `simulacao/rotulos.js` | O texto da animação do GSM aberta no Apêndice C e os nomes dos regimes. |

## Passos

### 1. Fixar a base

A **base** é a revisão do git cujo `index.html` a edição inglesa espelha hoje. Como a edição inglesa é commitada junto com a portuguesa ou depois dela, a base é o commit mais recente que alterou `index.en.html`: `git log -1 --format=%h -- index.en.html`. Isso vale tanto para um build ainda não commitado quanto para um build já commitado sem tradução. Se, desde essa base, algum commit alterou `index.en.html` sem que você saiba se ele traduziu o build, pergunte ao usuário qual é a base e espere a resposta.

**Pronto quando** a base estiver definida e você tiver listado `git diff --stat <base> -- index.html assets/ guia.js webbook.js figure-playback.js tools/layout.html`.

### 2. Inventariar as mudanças

Compare `git show <base>:index.html` com `index.html`, um artigo de cada vez. A unidade de comparação é o **bloco**: `p`, `li`, `h2` a `h6`, `figcaption`, `th`, `td` e `aside` (notas). Também conta como bloco cada um destes atributos: `alt`, `title`, `aria-label`, `data-title` e `data-badge`. Classifique cada bloco como **alterado**, **novo** ou **removido**.

- **Atribua cada bloco ao artigo pela posição no arquivo**: o bloco pertence ao último `<article … id="…">` que começa antes dele. Não use a árvore DOM para isso. O TeX4ht deixa `<span class="rotatebox">` sem fechamento, o parser fecha o `<article>` antes da hora e o resto do capítulo fica fora de qualquer artigo. Foi assim que o capítulo 7 inteiro sumiu de um inventário anterior.
- **Compare texto normalizado e marcação estrutural.** O TeX4ht quebra linhas de forma diferente a cada build, e essas quebras não contam como mudança. Ignore também os comentários `<!--l. N-->` e os `<span>` de fonte que dividem palavras acentuadas. Mudanças em elementos, `style` ou `<p>` dentro de células contam, mesmo sem mudança de texto. Exemplo: uma coluna de tabela que deixa de ser `white-space:nowrap` e passa a quebrar linha.

Inclua também no inventário:

- **Figuras**: cada PNG em `assets/` (fora de `assets/en/`) que mudou desde a base, e cada `src="assets/X.png"` do português que não tem `assets/en/X.png`.
- **Dados**: as entradas de `assets/indice.js` e `guia.js` que mudaram desde a base, e os textos de `translate()` que foram adicionados ou removidos em `webbook.js` e `figure-playback.js`.
- **Animação**: as mudanças em `simulacao/evolucao/index.html`, `simulacao/evolucao/reais.js` e `simulacao/rotulos.js` desde a base.

Salve o inventário em um arquivo de trabalho fora do repositório.

**Pronto quando** cada trecho de texto que mudou no diff pertencer a um item do inventário e os 16 artigos estiverem listados, inclusive os que não mudaram. Faça também uma contraprova: para cada termo que o build removeu por completo do português (por exemplo, um rótulo renomeado), a tradução antiga desse termo tem de aparecer no inglês apenas dentro de blocos do inventário.

### 3. Traduzir o texto

Aplique cada item do inventário no bloco equivalente de `index.en.html`. Para encontrar esse bloco, use o `id` mais próximo (os dois arquivos têm os mesmos ids) e a ordem dos blocos. Um bloco novo entra na mesma posição relativa que ocupa no português. O equivalente de um bloco removido sai do inglês.

O bloco em inglês tem a marcação estrutural do bloco atual em português: os mesmos elementos, ids, classes, `style`, links, `<p>` dentro de células e MathML. Os `<span>` de fonte do TeX4ht não são reproduzidos, porque o inglês traz texto corrido. Só mudam os nós de texto e os atributos listados no passo 2. Ao reformatar uma célula, preserve o MathML e os links que ela já tinha. Nas figuras traduzidas, o `src` aponta para `assets/en/`. Siga as [Regras de tradução](#regras-de-tradução).

Edite `index.en.html` substituindo trechos exatos do texto-fonte. Localize cada elemento pela posição em que sua tag começa e pela tag de fechamento correspondente. Regravar o documento inteiro por um parser reescreve milhares de linhas.

Se vários capítulos mudaram, você pode dar um capítulo a cada subagente. Passe a cada um as Regras de tradução e o trecho do inventário daquele capítulo.

**Pronto quando** todos os itens de texto do inventário estiverem aplicados.

### 4. Traduzir as figuras

Para cada figura do inventário:

1. Encontre a fonte com `grep -rl <nome sem .png> texto/content`. A fonte pode ser um script Python (com matplotlib, ou com TikZ compilado pelo pdflatex) ou um `.tex` standalone.
2. Copie `texto/content/pt-br/chapters/` para um diretório temporário e trabalhe nessa cópia. Os scripts gravam os PDFs ao lado de si mesmos, e `texto/` deve ficar como está.
3. Traduza apenas os textos visíveis: rótulos, legendas, eixos e anotações. Nos `.tex`, troque `\usepackage[brazilian]{babel}` por `\usepackage[english]{babel}`. Se o matplotlib não estiver instalado, rode `uv run --with matplotlib --with numpy python3 <script>`.
4. Rasterize do mesmo jeito que o build faz com a figura em português: `pdftoppm -png -r 175 -singlefile <figura>.pdf assets/en/<figura>`.
5. Abra `assets/<figura>.png` e `assets/en/<figura>.png` lado a lado e compare. Amplie um recorte dos trechos em que o inglês ficou mais longo que o português, como títulos sobre linhas de gráfico e células estreitas.

**A geometria tem de ser a mesma.** O `figure-playback.js` destaca regiões definidas em porcentagem da imagem, e essas regiões são as mesmas para o português e o inglês. Mantenha a posição, o tamanho e a ordem dos elementos. Se o texto em inglês não couber, encurte o texto ou quebre a linha em vez de mover a caixa. Quando houver nome abreviado já usado na tese, prefira essa forma.

Algumas figuras calculam o estilo a partir do texto. Na matriz do espectro G0–G6, uma célula fica sombreada quando difere da vizinha à esquerda. Traduza termos iguais da mesma linha com a mesma palavra, e termos diferentes com palavras diferentes.

Quando um script gera várias figuras, copie para `assets/en/` só as que estão no inventário. `relatorio-mapeamento.png` é uma captura de tela da ferramenta e continua em português. A edição inglesa aponta para `assets/relatorio-mapeamento.png`.

**Pronto quando** cada figura do inventário tiver uma nova versão em `assets/en/` que você abriu e conferiu: nenhum rótulo em português, nenhum texto cortado ou sobreposto, e as mesmas dimensões em pixels da versão em português (diferença de poucos pixels é aceitável).

### 5. Atualizar índice, guia e interface

- **`assets/indice.en.js`**: gere o arquivo a partir de `assets/indice.js`, com as mesmas chaves na mesma ordem. Copie `equations`, `caseSections` e `guideSections` como estão. Em `acronyms`, mantenha a definição em inglês já existente quando a definição em português não mudou, e traduza as novas ou alteradas.
- **`guia.en.js`**: traduza as entradas que mudaram desde a base. Chaves, códigos e referências de seção (`secao`) continuam iguais aos do português.
- **`assets/ui.en.js`**: adicione um par para cada texto novo de `translate()` e remova os pares cujo texto em português não existe mais.

**Pronto quando** o `node` carregar os três arquivos sem erro e:

- `indice.en.js` tiver as mesmas chaves de `indice.js`;
- `guia.en.js` tiver a mesma estrutura de `guia.js` quando os dois são comparados por posição. Os nomes de grupo e alguns rótulos de item são chaves traduzidas de propósito ("Objetivos específicos" → "Specific objectives", "Bloco A" → "Block A"). Os valores de `secao` têm de ser idênticos;
- `ui.en.js` tiver um par para cada texto de `translate()`. Ficam sem par apenas os modelos sem palavras em português, como `{team} · CNS {count} · NB {nb} · {regime}`. Quando o mesmo texto em português tem dois sentidos, `translate(texto, valores, contexto)` procura antes a chave `contexto|texto`. Exemplo: `anotação|Ir para o texto` → "Go to the text", enquanto o link de pular navegação usa `Ir para o texto` → "Skip to the text".

### 6. Verificar

Rode cada verificação e mostre a saída no relatório:

1. Os dois arquivos têm a mesma sequência de `<article class="chapter" id="...">`.
2. Todo `id` de `index.html` existe em `index.en.html`, e todo `href="#..."` de `index.en.html` aponta para um `id` que existe.
3. Toda figura traduzida em `index.en.html` aponta para `assets/en/`, e o arquivo existe.
4. **Citações**: o conjunto de citações entre parênteses com ano, como `(Avison et al., 1999)`, é idêntico nos dois arquivos, sem contar o artigo `referencias`.
5. **Resíduo de português**: no texto visível de `index.en.html`, fora do artigo `referencias`, procure `ção`, `ções`, ` não `, ` são `, ` para `, ` uma ` e ` pelo `. Cada ocorrência é tradução pendente ou nome próprio.
6. **Separador decimal**: procure `\d,\d` no texto visível e no MathML, fora do artigo `referencias`. Cada ocorrência é um decimal a converter segundo as Regras de tradução, ou é justificada no relatório como milhar em inglês ou separador de lista dentro de fórmula.

7. **Referências da animação**: em `simulacao/evolucao/index.html` e `simulacao/en/evolution/index.html`, as tabelas citadas como as de regimes mensais são as que trazem esses regimes na tese atual (hoje, as Tabelas 29 e 32). Um build pode renumerar tabelas. A cópia vinda do material complementar ainda citava as Tabelas 28 e 31.

As verificações 4 a 7 valem para o arquivo inteiro, não só para os blocos que você editou. Corrija tudo o que elas encontrarem.

**Pronto quando** todas as verificações passarem ou cada ocorrência restante estiver justificada no relatório.

### 7. Relatar

Deixe as alterações no working tree, sem commit, para a revisão do autor. No relatório, liste:

- os blocos traduzidos em cada capítulo;
- as figuras geradas de novo;
- as entradas alteradas no índice, no guia e na interface;
- as escolhas de tradução que o autor deve revisar;
- o lembrete de commitar a edição inglesa, junto com o build ou logo depois dele, porque o passo 1 da próxima execução depende disso.

## Regras de tradução

- **Registro**: inglês acadêmico americano (*modernization*, *behavior*).
- **Terminologia**: antes de traduzir um termo técnico, veja como `index.en.html` e `guia.en.js` já o traduzem e use a mesma forma.
- **Códigos da pesquisa** ficam iguais aos do português, porque o guia e a busca dependem deles: `OE1`–`OE4`, `QP…`, `T0`–`T2`, `G0`–`G6`, `D1`–`D7`, `IC`/`EC`, `P01`–`P31`, `A1`–`A11`, `B1`–`B4`, `C1`, `C2`, `M01…`, além das siglas dos índices e métricas (GCS, GSM, NB, TV, SS, CNS).
- **Rótulos**: Capítulo → Chapter, Apêndice → Appendix, Tabela → Table, Figura → Figure, Seção → Section, Equação → Equation, Resumo → Abstract.
- **Citações e referências**: nomes de autores e títulos de obras ficam exatamente como no original, inclusive os acentos, como em `Dresch; Lacerda; Júnior, 2020`. As entradas do artigo `referencias` ficam como estão. Traduza só o título desse artigo.
- **Siglas**: quando a definição em português já traz o nome original em inglês entre parênteses, use só esse nome. "Registro de decisão arquitetural (Architecture Decision Record)" vira "Architecture Decision Record".
- **Números e datas**: ponto como separador decimal e vírgula como separador de milhar (0,24 → 0.24; 1.749 → 1,749). Isso vale para o texto, as tabelas, o MathML e as figuras. Datas seguem o formato americano ("3 de outubro de 2026" → "October 3, 2026"). Nas figuras, meses abreviados em inglês (Mai/24 → May/24).
  - Decida cada ocorrência pelo trecho equivalente em português, nunca pelo número isolado. "3,000" é decimal numa tabela ("0,000 → 3,000") e milhar na prosa ("US$ 3 mil" → "US$3,000").
  - No MathML, a vírgula do português marca o decimal e também separa itens de lista, com a mesma marcação `<mo class="MathClass-punc">,</mo>` entre `<mn>`. Numa sequência "dígitos, dígitos, dígitos…", as vírgulas de posição ímpar são decimais e as de posição par separam itens: `median(0,022126, 0,238099)` → `median(0.022126, 0.238099)`. Uma sequência com número par de vírgulas é ambígua; resolva-a lendo o português.
- **Falas de participantes**: traduza e mantenha as aspas curvas “ ”.
- **MathML**: traduza só o conteúdo de `<mtext>`.
