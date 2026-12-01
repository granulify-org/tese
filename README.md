# Granulify · Webbook

Abra `index.html` diretamente no navegador. A leitura, a busca e o guia funcionam localmente. As figuras e o PDF de referência estão em `assets/`.

- **Tutorial** apresenta as principais funcionalidades na primeira visita. Use **Tutorial** no cabeçalho para reabri-lo a qualquer momento.
- **Sumário** para navegar pelos nove capítulos, pelo Resumo, pelas referências e pelos quatro apêndices. O botão no cabeçalho recolhe ou reabre o sumário.
- **Guia de leitura** para consultar siglas, identificadores das equipes e produtos, conceitos selecionados e as 13 equações numeradas. Abra os grupos recolhíveis na barra lateral ou use o filtro para ver as entradas correspondentes. Selecione um termo sublinhado ou o botão de uma equação para abrir a explicação junto ao trecho. O botão **Guia**, no cabeçalho, abre a barra lateral de consulta.
- **Códigos da pesquisa**, em **Siglas e casos**, reúne os objetivos específicos, as questões e hipóteses, as dimensões de extração D1–D7, os critérios e métricas do mapeamento, os níveis GCS e as dimensões do GSM. O filtro também aceita `M1` para encontrar `M01`.
- No mesmo grupo, os itens **A1 a A11** mostram as evidências da triangulação e as trilhas de T1 e T2. Busque **C1** ou **C2** para ver as entradas do mapeamento e do formulário da reaplicação com a origem de cada uma.
- **IC1 a IC7** e **EC1 a EC6** levam aos critérios de seleção. **P01 a P31** levam ao estudo no corpus e à sua linha nas duas matrizes do Apêndice A. O grupo também inclui os itens **B1 a B4**, os rótulos da triangulação e os estratos Qualis reportados na tese.
- **Busca** por palavras, siglas ou fórmulas. O atalho `/` abre a busca.
- **Tabelas** e **Figuras** no Guia de leitura levam direto ao item no capítulo ou apêndice. Filtre pelo título ou pelo número.
- Os números de linha aparecem por padrão. Use **Linhas** para ocultá-los ou mostrá-los. A contagem recomeça em cada capítulo e acompanha a largura da leitura.
- Clique em um **número de linha** para salvar o ponto de leitura no navegador. Clique na linha marcada para apagar a marcação. Ela é recuperada ao reabrir o webbook e também pode ser acessada em **Retomar leitura**, no sumário.
- Selecione texto para **Copiar trecho**, **Destacar** ou **Comentar**. A cópia inclui a referência no webbook. Destaques e comentários ficam salvos neste navegador. Use o balão na margem da primeira linha do trecho para reabrir, editar ou excluir o comentário.
- Abra **Anotações** no cabeçalho ou **Revisar anotações** no fim da tese para conferir todos os comentários e destaques por capítulo. Use **Copiar tudo** para colar o relatório em uma mensagem e enviá-lo ao autor.
- **Escore de Saturação** com exemplo interativo de NB e TV. Os exemplos do guia são didáticos e estão apresentados separadamente do texto da tese.

## Atualizar a partir do LaTeX

A partir da raiz do projeto da tese, compile a versão PDF em `texto/` com o fluxo habitual e execute:

```sh
python3 webtese/tools/build.py
```

O gerador usa `make4ht` com MathML e, quando disponível, `pdftoppm` para rasterizar as figuras vetoriais. Ele lê a bibliografia e os auxiliares do LaTeX e não modifica os fontes em `texto/`. As explicações didáticas ficam em `webtese/guia.js`.
