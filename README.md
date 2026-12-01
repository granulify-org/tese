# Granulify · Webbook

Abra `index.html` diretamente no navegador. A leitura, a busca e o guia funcionam localmente. As figuras e o PDF de referência estão em `assets/`.

- **Sumário** para navegar pelos nove capítulos, pelo Resumo, pelas referências e pelos quatro apêndices. O botão no cabeçalho recolhe ou reabre o sumário.
- **Guia de leitura** para consultar as 88 siglas da tese, os identificadores das equipes e produtos, conceitos selecionados e as 13 equações numeradas. No texto, selecione um termo sublinhado ou o botão de uma equação. No celular, o guia abre como painel.
- **Códigos da pesquisa**, em **Siglas e casos**, reúne os objetivos específicos, as questões e hipóteses, os critérios e métricas do mapeamento, os níveis GCS e as dimensões do GSM. O filtro também aceita `M1` para encontrar `M01`.
- **Busca** por palavras, siglas ou fórmulas. O atalho `/` abre a busca.
- **Tabelas** e **Figuras** no Guia de leitura levam direto ao item no capítulo ou apêndice. Filtre pelo título ou pelo número.
- **Linhas** mostra ou oculta os números de linha na margem. A contagem recomeça em cada capítulo e acompanha a largura da leitura.
- Clique em um **número de linha** para salvar o ponto de leitura no navegador. Clique na linha marcada para apagar a marcação. Ela é recuperada ao reabrir o webbook e também pode ser acessada em **Retomar leitura**, no sumário.
- **Copiar trecho** aparece ao selecionar texto. A cópia traz o capítulo, a seção ou subseção e as linhas do webbook, mesmo com a numeração oculta.
- **Escore de Saturação** com exemplo interativo de NB e TV. Os exemplos do guia são didáticos e estão apresentados separadamente do texto da tese.

## Atualizar a partir do LaTeX

A partir da raiz do projeto da tese, compile a versão PDF em `texto/` com o fluxo habitual e execute:

```sh
python3 webtese/tools/build.py
```

O gerador usa `make4ht` com MathML e, quando disponível, `pdftoppm` para rasterizar as figuras vetoriais. Ele lê a bibliografia e os auxiliares do LaTeX e não modifica os fontes em `texto/`. As explicações didáticas ficam em `webtese/guia.js`.
