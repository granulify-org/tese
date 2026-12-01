'use strict';

window.GUIA_TESE = {
  casos: {
    T0: {
      tipo: 'Equipe do estudo', nome: 'Investimentos e Gestão de Ativos',
      resumo: 'Equipe do Produto A acompanhada por 13 meses na aplicação inicial do Granulify, durante a modernização de uma arquitetura monolítica.',
      secao: 'sub:met-contexto-inicial', casosRelacionados: ['Produto A']
    },
    T1: {
      tipo: 'Equipe do estudo', nome: 'Adesão e Cadastro de Participantes',
      resumo: 'Uma das equipes do Produto B acompanhadas por 11 meses na reaplicação. Em laço aberto, a equipe decidiu sobre as fronteiras dos serviços e a pesquisa acompanhou essas decisões.',
      secao: 'sub:met-casos', casosRelacionados: ['Produto B', 'T2']
    },
    T2: {
      tipo: 'Equipe do estudo', nome: 'Arrecadação e Gestão de Contribuições',
      resumo: 'Uma das equipes do Produto B acompanhadas por 11 meses na reaplicação. Em laço fechado, arquitetos e engenheiros staff monitoravam os sinais mensalmente e orientavam as revisões de fronteiras.',
      secao: 'sub:met-casos', casosRelacionados: ['Produto B', 'T1']
    },
    'Produto A': {
      tipo: 'Produto do estudo', nome: 'Produtos de Renda Fixa',
      resumo: 'Subdomínio da instituição financeira em que o Granulify foi aplicado pela primeira vez, com a equipe T0.',
      secao: 'sub:met-contexto-inicial', casosRelacionados: ['T0']
    },
    'Produto B': {
      tipo: 'Produto do estudo', nome: 'Produtos de Fundos e Previdência',
      resumo: 'Subdomínio em que o Granulify foi reaplicado entre julho de 2025 e maio de 2026. T1 e T2 atuavam em recortes funcionais distintos desse mesmo produto.',
      secao: 'sub:met-casos', casosRelacionados: ['T1', 'T2']
    }
  },
  codigos: {
    'Objetivos específicos': {
      secao: 'sub:objetivosespecifos',
      itens: {
        OE1: ['Mapear a literatura', 'Identifica critérios, métricas, ações e instrumentos de granularidade. As lacunas de acompanhamento ao longo do tempo orientam os requisitos do Granulify.'],
        OE2: ['Construir o Granulify', 'Formaliza o GCS, o GSM e o processo de revisão de fronteiras com evidências quantitativas e contextuais.'],
        OE3: ['Analisar a aplicação inicial', 'Acompanha T0 durante 13 meses para examinar a evolução da granularidade, os indicadores e o uso dos sinais do GSM nas revisões.'],
        OE4: ['Avaliar a reaplicação', 'Examina como os sinais apoiam a revisão de fronteiras em T1 e T2. A utilidade percebida é investigada em T2.']
      }
    },
    'Questões do mapeamento': {
      secao: 'sub:tr-questoes',
      itens: {
        QPM0: ['Apoio à gestão da granularidade', 'Como a literatura apoia decisões de granularidade ao longo do ciclo de vida?'],
        QPM1: ['Perfil das publicações', 'Como os estudos se distribuem por ano, tipo e veículo de publicação?'],
        QPM2: ['Métodos e fontes de evidência', 'Como os estudos pesquisam e avaliam suas propostas? Que evidências utilizam?'],
        QPM3: ['Contribuições e artefatos', 'O que os estudos entregam? Quais artefatos descrevem ou disponibilizam para reúso?'],
        QPM4: ['Critérios e métricas de decisão', 'Que critérios e medidas os estudos usam para avaliar a granularidade e como os combinam?']
      }
    },
    'Critérios de inclusão do mapeamento': {
      secao: 'tab:tr-inclusao',
      linhas: /^IC\d+$/
    },
    'Critérios de exclusão do mapeamento': {
      secao: 'tab:tr-exclusao',
      linhas: /^EC\d+$/
    },
    'Estudos incluídos no mapeamento': {
      secao: 'tab:tr-corpus',
      linhas: /^P\d{2}$/,
      matrizes: {
        'Métricas-alvo do estudo': 'tab:ap-metricas-mapeamento',
        'Níveis de granularidade do estudo': 'tab:ap-niveis-mapeamento'
      }
    },
    'Dimensões de extração do mapeamento': {
      secao: 'tab:tr-dimensoes',
      itens: {
        D1: ['Metadados bibliográficos', 'Registra autoria, ano, veículo, tipo de publicação e comunidade científica.'],
        D2: ['Método e evidências', 'Registra o método de pesquisa, o desenho de avaliação, as fontes de evidência e o período observado.'],
        D3: ['Contexto, escala e domínio', 'Caracteriza onde o estudo foi aplicado, a escala reportada e o domínio do sistema.'],
        D4: ['Contribuições e artefatos', 'Identifica o tipo de contribuição, os artefatos descritos e como eles são disponibilizados.'],
        D5: ['Ações de granularidade', 'Registra as ações de granularidade e o estágio do ciclo de vida em que se aplicam.'],
        D6: ['Famílias de critérios', 'Identifica as famílias de critérios e como elas são combinadas para tomar decisões de granularidade.'],
        D7: ['Gestão contínua e saturação', 'Registra a gestão contínua, os gatilhos de revisão e a saturação conforme as regras de codificação.', 'O tipo de gatilho é preenchido somente quando o estudo atende ao critério C1 de gestão recorrente.']
      }
    },
    'Métricas-alvo do mapeamento': {
      secao: 'ap:matrizes-mapeamento',
      itens: {
        M01: ['Evolução do número de serviços', 'Acompanha a contagem de serviços em mais de um momento. Por exemplo, a passagem de 18 para 17 serviços.'],
        M02: ['Eficiência de planejamento e esforço', 'Relaciona planejamento e trabalho realizado, por exemplo comparando o esforço estimado com o efetivo.'],
        M03: ['Relação entre equipe e serviços', 'Relaciona o tamanho da equipe à quantidade de serviços, por exemplo em serviços por desenvolvedor.'],
        M04: ['Número de integrantes da equipe', 'Conta quantas pessoas compõem a equipe acompanhada.'],
        M05: ['Falhas de implantação ou recuperação de incidentes', 'Reúne medidas como a proporção de implantações que falham ou o tempo de recuperação.'],
        M06: ['Volume de mudanças', 'Mede a quantidade de alterações em um período, como o número de eventos de mudança por mês.'],
        M07: ['Cobertura de testes', 'Indica quanto do código é exercitado pelos testes.'],
        M08: ['Complexidade e medidas estruturais', 'Caracteriza a estrutura do código, por exemplo pela complexidade ciclomática.'],
        M09: ['Tamanho do código', 'Mede a extensão do código, por exemplo em linhas ou milhares de linhas.'],
        M10: ['Ocorrência ou densidade de code smells', 'Conta indícios de problemas de manutenção ou os expressa em relação ao tamanho do código.'],
        M11: ['Vulnerabilidades ou problemas de código', 'Agrupa medidas de vulnerabilidades ou problemas identificados no código.'],
        M12: ['Custo', 'Registra gastos, por exemplo o custo mensal de infraestrutura.'],
        M13: ['Defeitos, incidentes ou falhas reportadas', 'Agrupa registros de problemas reportados, como bugs e incidentes.']
      }
    },
    'Níveis de granularidade (GCS)': {
      secao: 'sub:fund-niveis',
      itens: {
        G0: ['Aplicação monolítica', 'Uma única unidade de implantação, de escopo amplo, com fronteiras internas pouco explícitas.'],
        G1: ['Monólito modular', 'O sistema é implantado como uma unidade. Internamente, tem módulos com interfaces explícitas.'],
        G2: ['Arquitetura baseada em serviços', 'Há várias unidades de implantação com autonomia parcial. Dados compartilhados e dependências podem exigir mudanças coordenadas.'],
        G3: ['Microsserviço de capacidade de negócio', 'Abrange uma capacidade de negócio, tem implantação independente e responde pelos próprios dados.'],
        G4: ['Microsserviço de subcapacidade ou subdomínio', 'Atende a uma parte mais específica do negócio e mantém fronteiras próprias de implantação e de dados.'],
        G5: ['Microsserviço centrado em uma função', 'Serviço persistente e autônomo com escopo restrito a uma função específica.'],
        G6: ['Função sob demanda', 'Executa uma tarefa pontual em resposta a um evento, com duração limitada, no modelo FaaS.']
      }
    },
    'Critérios operacionais do mapeamento': {
      secao: 'tab:tr-criterios-operacionais',
      itens: {
        C1: ['Gestão recorrente', 'O estudo propõe ciclos, rotinas ou gatilhos explícitos para rever a granularidade.'],
        C2: ['Decisão multicritério', 'O estudo combina explicitamente mais de um fator quantitativo ou qualitativo estruturado.'],
        C3: ['Observação longitudinal', 'O estudo apresenta observações empíricas em momentos, versões ou períodos distintos.'],
        C4: ['Contexto industrial', 'O estudo apresenta evidência de aplicação ou investigação em ambiente industrial real.'],
        C5: ['Instrumento reutilizável', 'O estudo descreve um método, procedimento ou ferramenta de forma que possa ser reutilizado.'],
        C6: ['Saturação temporal', 'O estudo usa um indicador temporal explícito para investigar a saturação da granularidade.']
      }
    },
    'Dimensões do GSM': {
      secao: 'sec:granulify-indicadores',
      itens: {
        I1: ['Eficiência da equipe', 'Acompanha aspectos como a relação entre equipe e serviços e a comparação entre esforço planejado e realizado.'],
        I2: ['Qualidade da entrega', 'Acompanha o volume de mudanças e falhas de implantação para interpretar a atividade e a estabilidade das entregas.'],
        I3: ['Saúde técnica do código', 'Acompanha medidas como cobertura de testes, complexidade e problemas no código.'],
        I4: ['Risco operacional', 'Acompanha custos e sinais de exposição ou ocorrências, como bugs, conforme o caso estudado.']
      }
    },
    'Hipóteses da aplicação inicial': {
      secao: 'sub:questoes_pesquisa',
      itens: {
        HB1: ['Hipótese diagnóstica', 'Investiga se mudanças de fronteira sem uma gestão sistemática acompanham problemas de qualidade, manutenção e operação.'],
        HB2: ['Hipótese de intervenção', 'Investiga como usar evidências para apoiar decisões de divisão e união de serviços e favorecer a qualidade e a manutenção.']
      }
    },
    'Questões da reaplicação': {
      secao: 'sub:questoes_pesquisa',
      itens: {
        QP1: ['Trajetórias e contexto', 'Compara a evolução da granularidade em T1 e T2 e considera as diferenças de escopo e maturidade.'],
        QP2: ['Localização dos prejuízos', 'Investiga quais dimensões de I1 a I4 se deterioram junto com a sobredecomposição em cada trajetória.'],
        QP3: ['Percepção e indicadores', 'Confronta a percepção das equipes sobre divisão e consolidação com os sinais do GSM.']
      }
    },
    'Bloco A e evidências da triangulação': {
      secao: 'tab:met-rastreabilidade-triangulacao',
      trilhas: {
        T1: 'tab:res-triangulacao-itens-t1',
        T2: 'tab:res-triangulacao-itens-t2'
      }
    },
    'Blocos do formulário da reaplicação': {
      secao: 'tab:met-questionario',
      itens: {
        'Bloco A': ['Percepção da trajetória e dos sintomas', 'Onze afirmações e três perguntas abertas. T1 e T2 responderam antes da apresentação do diagnóstico na sessão.'],
        'Bloco B': ['Confronto com o diagnóstico', 'Quatro afirmações e três perguntas abertas. T2 respondeu após a apresentação do diagnóstico.'],
        'Bloco C': ['Utilidade dos sinais para a decisão', 'Duas afirmações e três perguntas abertas, respondidas por T2 após os blocos anteriores.']
      }
    },
    'Bloco B do formulário da reaplicação (T2)': {
      secao: 'tab:res-utilidade-t2',
      escopo: 'formulario',
      itens: {
        B1: ['Correspondência com a memória do período', 'T2 considerou o histórico compatível com sua memória e registrou 5.'],
        B2: ['Tensões reveladas pelos indicadores', 'Os indicadores ajudaram a retomar episódios esquecidos. T2 registrou 4.'],
        B3: ['Dificuldades não captadas pelos indicadores', 'A avaliação consensual de T2 foi neutra, com resposta 3.'],
        B4: ['Decisões que poderiam mudar com os sinais', 'T2 registrou 4 e citou a projeção de custo como exemplo de uma decisão que poderia mudar.']
      }
    },
    'Bloco C do formulário da reaplicação (T2)': {
      secao: 'tab:res-utilidade-t2',
      escopo: 'formulario',
      itens: {
        C1: ['Influência dos sinais nas decisões arquiteturais', 'O item pergunta se os sinais influenciaram ou influenciariam as decisões arquiteturais. A resposta consensual de T2 foi 3 (neutra).'],
        C2: ['Confiança nos indicadores para decisões futuras de fronteira', 'O item pergunta se a equipe confiaria nos indicadores para apoiar decisões futuras de fronteira. A resposta consensual de T2 foi 5.']
      }
    },
    'Rótulos das trilhas da triangulação': {
      secao: 'ap:triangulacao-itens',
      escopo: 'triangulacao',
      itens: {
        C: ['Convergência', 'A percepção é compatível com as evidências selecionadas no confronto. A trilha explicita os limites dessa comparação.'],
        D: ['Divergência', 'A percepção e a evidência correspondente apontam em direções diferentes na análise publicada.'],
        P: ['Ponto cego', 'Uma ocorrência captada pelas evidências não foi reconhecida na percepção retrospectiva examinada.'],
        R: ['Ruído não medido', 'Um aspecto relatado fica fora do alcance das medidas usadas no confronto.'],
        'D leve': ['Divergência leve', 'Rótulo publicado para A1 de T2. A equipe não identificou perda clara de benefício, enquanto a análise interpretou saturação empírica.'],
        'C+P': ['Convergência e ponto cego', 'No eixo A3–A4 de T2, o relatório combina compatibilidade geral e um ponto cego pontual.'],
        'C+R': ['Convergência e ruído não medido', 'A percepção é compatível com as medidas selecionadas e o relato inclui um aspecto que elas não representam.']
      }
    },
    'Estratos Qualis na produção associada': {
      secao: 'tab:intro-producao',
      escopo: 'qualis',
      itens: {
        A1: ['Estrato reportado para ICSE-SEIP', 'A Tabela 2 registra A1 para o veículo da submissão ao ICSE 2027, na trilha SEIP.'],
        A3: ['Estrato reportado para SBES', 'A Tabela 2 registra A3 para o veículo do trabalho publicado no SBES 2025.'],
        A4: ['Estrato reportado para JSERD', 'A Tabela 2 registra A4 para o periódico Journal of Software Engineering Research and Development.'],
        B3: ['Estrato reportado para SBSI-E', 'A Tabela 2 registra B3 para os anais estendidos do SBSI.']
      }
    }
  },
  siglas: {
    GCS: { resumo: 'Classifica a forma arquitetural de uma unidade, do monólito às funções sob demanda.', exemplo: 'Uma unidade alinhada a uma capacidade de negócio pode ser classificada como microsserviço de nível G3.' },
    GSM: { resumo: 'Compara métricas de períodos consecutivos e situa os sinais no histórico para orientar a revisão das fronteiras entre serviços.', exemplo: 'Se a contagem de serviços sobe e as métricas de entrega pioram, o GSM ajuda a localizar o período e os componentes a investigar.', relacoes: ['eq:fund-variacao-bruta', 'eq:fund-ss'] },
    NB: { resumo: 'Mostra a direção típica das mudanças nos indicadores, já orientadas para que melhorias tenham sinal positivo.', exemplo: 'Com quatro variações de −0,4, −0,1, +0,1 e +0,4, a mediana é zero, mesmo havendo mudanças relevantes.', relacoes: ['eq:fund-nb', 'eq:fund-tv'] },
    TV: { resumo: 'Mostra o tamanho típico das mudanças, considerando a magnitude de cada indicador.', exemplo: 'Nos valores −0,4, −0,1, +0,1 e +0,4, as magnitudes produzem TV de 0,25.', relacoes: ['eq:fund-tv', 'eq:fund-ss'] },
    SS: { resumo: 'Coloca o balanço entre direção e magnitude na escala de 0 a 1. O centro da escala é 0,5.', exemplo: 'Com NB de 0,10 e TV de 0,40, a razão é 0,25 e SS vale 0,625.', relacoes: ['eq:fund-ss', 'eq:met-quantis'] },
    CNS: { resumo: 'Contagem de serviços presentes no inventário do período. Pode aumentar com adições e diminuir com consolidações.', exemplo: 'Ao passar de 18 para 17 serviços, a contagem cai em uma unidade.', relacoes: ['eq:fund-contagem'] },
    DSR: { resumo: 'Estratégia de pesquisa que desenvolve e avalia artefatos para enfrentar um problema prático.' },
    ID: { resumo: 'Identificador usado nas tabelas. Por exemplo, P01 identifica um estudo do corpus, IC1 identifica um critério de inclusão e EC1 identifica um critério de exclusão.' },
    IA: { nome: 'Inteligência artificial' },
    IAG: { nome: 'Inteligência artificial generativa' },
    MHL: { nome: 'Meta-Harness Language', resumo: 'Linguagem declarativa citada na produção técnica da tese para orquestrar fluxos com agentes de IA.' },
    MVP: { nome: 'Most Valuable Professional', resumo: 'Reconhecimento da Microsoft mencionado na produção técnica e de divulgação.' },
    CLI: { nome: 'Interface de linha de comando (Command-Line Interface)' },
    ISBN: { nome: 'Número Internacional Normalizado do Livro (International Standard Book Number)' },
    ISSN: { nome: 'Número Internacional Normalizado para Publicações Seriadas (International Standard Serial Number)' },
    KLOC: { resumo: 'Unidade que representa mil linhas de código.', exemplo: 'Um componente com 12.500 linhas tem 12,5 KLOC.' },
    CC: { resumo: 'Medida dos caminhos independentes que surgem de decisões e desvios no código.' },
    CFR: { resumo: 'Proporção das implantações que falharam no período considerado.' },
    'DEV_SPD': { resumo: 'Divide a contagem de serviços pela quantidade de desenvolvedores na reaplicação.' },
    DS: { resumo: 'Divide o número de desenvolvedores pelo número de serviços na aplicação inicial. A razão usada na reaplicação é a inversa.' },
    RVI: { resumo: 'Indica quanto uma métrica mudou em relação à observação anterior.', relacoes: ['eq:fund-variacao-bruta'] }
  },
  formulas: {
    'eq:fund-contagem': {
      titulo: 'Contagem e variação de serviços',
      resumo: 'Conte os serviços no inventário e compare o total com o do período anterior.',
      passos: ['Conte os serviços em cada um dos dois períodos.', 'Subtraia a contagem anterior da atual e observe o sinal do resultado.'],
      simbolos: [['𝒮ᵢ', 'Conjunto de serviços no inventário do período i.'], ['Nᵢ', 'Quantidade de elementos em 𝒮ᵢ.'], ['ΔNᵢ', 'Variação líquida na contagem.']],
      exemplo: 'Se o inventário passa de 18 para 17 serviços, ΔN = 17 − 18 = −1. O saldo é uma redução de um serviço.'
    },
    'eq:fund-variacao-bruta': {
      titulo: 'Variação relativa orientada',
      resumo: 'Compare a métrica com o valor anterior e ajuste o sinal para que a direção favorável seja positiva.',
      passos: ['Subtraia o valor anterior do atual e divida pela magnitude do valor anterior.', 'Multiplique pela polaridade da métrica. Se o valor anterior tiver magnitude abaixo do limiar, atribua zero ao cálculo.'],
      simbolos: [['xⱼ,ᵢ', 'Valor da métrica j no período i.'], ['pⱼ', '+1 se aumentar é favorável, −1 se diminuir é favorável.'], ['τzero', 'Limiar que protege o denominador.'], ['ρⱼ,ᵢ', 'Variação orientada antes da limitação de extremos.']],
      exemplo: 'Se a cobertura passa de 60% para 66%, a variação relativa é (66 − 60) ÷ 60 = 0,10. A polaridade +1 mantém o sinal positivo.',
      nota: 'Um zero atribuído pela proteção numérica é uma convenção de cálculo. Examine também os dados originais.'
    },
    'eq:fund-clip': {
      titulo: 'Limitação de extremos',
      resumo: 'Mantenha cada variação dentro de um intervalo simétrico antes de agregá-la.',
      passos: ['Preserve o valor que já estiver entre os limites.', 'Troque valores acima ou abaixo da faixa pelo limite correspondente.'],
      simbolos: [['ρⱼ,ᵢ', 'Variação antes da limitação.'], ['cclip', 'Limite positivo de magnitude.'], ['rⱼ,ᵢ', 'Variação depois da limitação.']],
      exemplo: 'Com limites de −1,5 e +1,5, uma variação de +2,4 vira +1,5 e uma variação de +0,3 permanece +0,3.'
    },
    'eq:fund-indicador': {
      titulo: 'Mediana das métricas de uma dimensão',
      resumo: 'Resuma as métricas de uma dimensão pelo valor central das suas variações orientadas.',
      passos: ['Reúna apenas as métricas selecionadas para a dimensão.', 'Ordene as variações e tome a do meio. Se houver uma quantidade par, faça a média das duas centrais.'],
      simbolos: [['𝓜(d)', 'Conjunto de métricas da dimensão d.'], ['rⱼ,ᵢ', 'Variação orientada e limitada da métrica j.'], ['r_d,ᵢ', 'Variação da dimensão d no período i.']],
      exemplo: 'As variações −0,20, +0,10 e +0,60 têm mediana de +0,10.',
      nota: 'Com duas métricas, a mediana coincide com a média das duas. Consulte os componentes para interpretar um extremo.'
    },
    'eq:fund-nb': {
      titulo: 'Benefício Líquido (NB)',
      resumo: 'Use o centro das variações dos quatro indicadores com seus sinais para resumir a direção no período.',
      passos: ['Ordene as variações dos indicadores I1 a I4 mantendo os sinais.', 'Faça a média dos dois valores centrais.'],
      simbolos: [['𝒟', 'Conjunto das quatro dimensões I1, I2, I3 e I4.'], ['r_d,ᵢ', 'Variação da dimensão d no período.'], ['NBᵢ', 'Mediana das quatro variações assinadas.']],
      exemplo: 'Com −0,4, −0,1, +0,1 e +0,4, NB = (−0,1 + 0,1) ÷ 2 = 0.',
      nota: 'Um NB próximo de zero pode coexistir com mudanças de magnitude relevante. Veja TV e os indicadores.'
    },
    'eq:fund-tv': {
      titulo: 'Variação Total (TV)',
      resumo: 'Use o centro das magnitudes dos quatro indicadores para medir quanto eles variaram.',
      passos: ['Tome o valor absoluto de cada variação.', 'Ordene as magnitudes e faça a média das duas centrais.'],
      simbolos: [['|r_d,ᵢ|', 'Magnitude da variação na dimensão d.'], ['TVᵢ', 'Mediana das magnitudes dos quatro indicadores.']],
      exemplo: 'As variações −0,4, −0,1, +0,1 e +0,4 dão magnitudes ordenadas 0,1, 0,1, 0,4 e 0,4. TV = (0,1 + 0,4) ÷ 2 = 0,25.'
    },
    'eq:fund-indicador-nb-tv': {
      titulo: 'Benefício e magnitude por dimensão',
      resumo: 'Separe direção e magnitude dentro de uma dimensão antes de construir o perfil de uma janela.',
      passos: ['Use a mediana das mudanças assinadas para o benefício da dimensão.', 'Use a mediana dos valores absolutos das métricas para a magnitude.'],
      simbolos: [['NB_d,ᵢ', 'Benefício da dimensão d no período i.'], ['TV_d,ᵢ', 'Magnitude calculada com os componentes dessa dimensão.'], ['𝓜(d)', 'Conjunto de métricas da dimensão.']],
      exemplo: 'Para −0,20, +0,10 e +0,60, o benefício da dimensão é +0,10 e a magnitude é 0,20.'
    },
    'eq:fund-perfil-indicador': {
      titulo: 'Perfil do indicador no radar',
      resumo: 'Resuma cada dimensão em uma escala de 0 a 100 usando as medianas de benefício e de magnitude da janela.',
      passos: ['Calcule, mês a mês, o benefício e a magnitude da dimensão.', 'Tome as duas medianas ao longo da janela. Se a mediana de magnitude for zero, use 50. Caso contrário, divida as medianas, some 1 e multiplique por 50.'],
      simbolos: [['𝒥', 'Janela de meses analisados.'], ['NB̃', 'Mediana temporal do benefício.'], ['TṼ', 'Mediana temporal da magnitude.'], ['P', 'Valor que aparece no radar para a dimensão.']],
      exemplo: 'Se as medianas da janela são NB̃ = 0,10 e TṼ = 0,40, o perfil vale 50 × (1 + 0,25) = 62,5.',
      nota: 'O perfil usa a razão entre duas medianas da janela. Ele tem uma interpretação própria em relação ao SS mensal.'
    },
    'eq:fund-ss': {
      titulo: 'Escore de Saturação (SS)',
      resumo: 'Divida a direção líquida pela magnitude e converta esse balanço para a escala de 0 a 1.',
      passos: ['Se TV estiver abaixo do limiar de proteção, use E = 0. Caso contrário, calcule NB ÷ TV.', 'Limite E entre −ceff e +ceff. Some 1 e divida por 2 para obter SS.'],
      simbolos: [['NBᵢ', 'Direção líquida das variações.'], ['TVᵢ', 'Magnitude típica das variações.'], ['τtv', 'Proteção para magnitude muito pequena.'], ['ceff', 'Limite da razão antes da conversão.'], ['Eᵢ', 'Razão protegida e limitada.']],
      exemplo: 'Com NB = 0,10 e TV = 0,40, a razão é 0,25. Aplicando a conversão, SS = (0,25 + 1) ÷ 2 = 0,625.',
      nota: 'SS = 0,5 pode resultar de equilíbrio no benefício ou da proteção aplicada. A interpretação do regime exige também o histórico e a contagem de serviços.',
      simulador: true
    },
    'eq:met-janela': {
      titulo: 'Janela histórica defasada',
      resumo: 'Use somente as variações anteriores ao período que será classificado.',
      passos: ['Retroceda até w períodos, excluindo o primeiro registro bruto.', 'Pare no período anterior ao atual. Verifique se há o mínimo de observações para calibrar.'],
      simbolos: [['Wᵢ', 'Índices dos períodos escolhidos para calibrar i.'], ['i', 'Período atual.'], ['w', 'Tamanho máximo da janela.'], ['k', 'Índice de um período anterior.']],
      exemplo: 'Para i = 7 e w = 3, a janela contém as variações dos períodos 4, 5 e 6.'
    },
    'eq:met-piso': {
      titulo: 'Piso histórico de evidência',
      resumo: 'Compare a magnitude atual com uma referência calculada a partir do quarto inferior das magnitudes anteriores.',
      passos: ['Separe os valores de TV da janela histórica.', 'Calcule o quantil de 25% desses valores. Compare TV do período atual com o piso obtido.'],
      simbolos: [['τᵢ', 'Piso de evidência do período que será classificado.'], ['Q₂₅', 'Quantil de 25%.'], ['TVₖ', 'Magnitude de um período anterior.']],
      exemplo: 'Com magnitudes 0,10, 0,20, 0,30 e 0,40, a interpolação linear usada na reanálise dá um piso de 0,175.'
    },
    'eq:met-quantis': {
      titulo: 'Faixas históricas de SS',
      resumo: 'Use os escores passados com magnitude suficiente para delimitar as faixas históricas do escore atual.',
      passos: ['Na janela, retenha os meses cujo TV atingiu o piso do período que será classificado.', 'Calcule os quantis de 25% e 75% dos escores SS desses meses.'],
      simbolos: [['Vᵢ', 'Escores anteriores que passaram pelo filtro de magnitude.'], ['q₂₅,ᵢ', 'Limite inferior da faixa histórica intermediária.'], ['q₇₅,ᵢ', 'Limite superior da faixa histórica intermediária.']],
      exemplo: 'Se os escores elegíveis forem 0,20, 0,40, 0,60 e 0,80, a interpolação linear dá limites de 0,35 e 0,65.',
      nota: 'As faixas situam um escore entre os anteriores. O valor 0,5 continua sendo a referência algébrica da direção líquida.'
    },
    'eq:quantil-reanalise': {
      titulo: 'Interpolação linear de quantis',
      resumo: 'Estime um quantil entre duas observações vizinhas, usando a posição desejada como peso.',
      passos: ['Ordene os n valores e calcule h = (n − 1) × p.', 'Use a parte inteira de h para localizar o primeiro vizinho e a parte fracionária para ponderar a distância ao seguinte.'],
      simbolos: [['p', 'Fração do quantil, como 0,25 para 25%.'], ['j', 'Parte inteira de h.'], ['γ', 'Parte fracionária de h e peso do valor seguinte.'], ['z₍ⱼ₊₁₎', 'Primeiro valor vizinho na lista indexada a partir de 1.']],
      exemplo: 'Para 10, 20, 30 e 40 com p = 0,25, h = 0,75. O resultado é 0,25 × 10 + 0,75 × 20 = 17,5.',
      nota: 'Essa convenção aparece no exemplo e na reanálise. A interpolação da implementação original não foi recuperada.'
    }
  },
  conceitos: {
    granularidade: { titulo: 'Granularidade', resumo: 'Grau de decomposição de um sistema, observado nas responsabilidades e fronteiras das suas unidades.', exemplo: 'Um serviço que reúne todas as operações de pagamento tem fronteiras mais amplas do que serviços separados por responsabilidades específicas.' },
    microsserviços: { titulo: 'Microsserviços', resumo: 'Unidades de software que delimitam responsabilidades e podem ser implantadas independentemente.' },
    saturação: { titulo: 'Saturação da granularidade', resumo: 'Situação em que novas divisões deixam de produzir benefícios observáveis nas métricas acompanhadas.', nota: 'O sinal orienta investigação. Examine as métricas componentes e o contexto das decisões.' },
    polaridade: { titulo: 'Polaridade', resumo: 'Convenção que orienta o sinal de uma mudança de acordo com o efeito esperado.', exemplo: 'Mais cobertura pode ser favorável. Mais falhas de implantação costuma apontar na direção oposta.', relacoes: ['eq:fund-variacao-bruta'] },
    mediana: { titulo: 'Mediana', resumo: 'Valor central de uma lista ordenada. Se houver dois valores centrais, use a média deles.', exemplo: 'A mediana de 1, 2 e 30 é 2. A mediana de 1, 2, 4 e 30 é 3.', relacoes: ['eq:fund-indicador'] },
    quantil: { titulo: 'Quantil', resumo: 'Valor de referência que situa uma parte dos dados em uma distribuição ordenada.', exemplo: 'O quantil de 25% marca a região perto do quarto inferior da lista.', relacoes: ['eq:quantil-reanalise'] },
    consolidação: { titulo: 'Consolidação', resumo: 'Reunião de responsabilidades ou serviços com redução registrada na contagem.', relacoes: ['eq:fund-contagem'] },
    triangulação: { titulo: 'Triangulação', resumo: 'Confronto entre fontes de evidência, como métricas, relatos das equipes e registros de revisão.' },
    'regime': { titulo: 'Regime de granularidade', resumo: 'Classificação do período após verificar histórico, magnitude, direção da contagem e faixa de SS.', relacoes: ['eq:fund-contagem', 'eq:fund-ss', 'eq:met-piso', 'eq:met-quantis'] },
    'sobredecomposição': { titulo: 'Sobredecomposição', resumo: 'Na regra de referência, aumento da contagem associado ao SS na faixa histórica baixa, com histórico e magnitude suficientes.', relacoes: ['eq:met-quantis'] }
  }
};
