'use strict';

// Trajetórias reais das equipes da tese (T0, T1 e T2), no mesmo formato de cenarios.js.
// Cada mês vira um ciclo. Contagem, equipe e indicadores I1–I4 vêm prontos de leituras.js (GSMRealData);
// as leituras do GSM de cada ciclo também (GSMLeituras). Este arquivo só monta os textos.
const CenariosReais = (() => {
  const { t, locale } = GSMText;

  const teams = {
    t0: {
      label: 'T0',
      // A formulação inicial (Tabela 19 da tese) chama a baixa evidência de "baixa evidência/estável".
      regimeNames: { BE: t('Baixa evidência/estável', 'Low Evidence/Stable') },
      intro: t('Aplicação inicial do GSM. A série vai de setembro de 2023 a setembro de 2024. A equipe é estimada pela razão desenvolvedores por serviço (DS) multiplicada pela contagem.',
        'The initial application of the GSM. The series runs from September 2023 to September 2024. Team size is estimated from the developers-per-service ratio (DS) times the count.')
    },
    t1: {
      label: 'T1',
      intro: t('Reaplicação do GSM. Governança em laço aberto: a equipe decidia as fronteiras sem orientação da pesquisa. Série de junho de 2025 a maio de 2026.',
        'Reapplication of the GSM. Open-loop governance: the team decided its boundaries without guidance from the research. Series from June 2025 to May 2026.')
    },
    t2: {
      label: 'T2',
      intro: t('Reaplicação do GSM. Governança em laço fechado: arquitetos orientavam e monitoravam as fronteiras. Série de junho de 2025 a maio de 2026.',
        'Reapplication of the GSM. Closed-loop governance: architects guided and monitored the boundaries. Series from June 2025 to May 2026.')
    }
  };

  // Fatos registrados no Capítulo 6 da tese para alguns meses.
  const notes = {
    't0-202401': ['Primeiro mês com a base mínima de três meses anteriores.', 'The first month with the minimum base of three prior months.'],
    't0-202402': ['Na fase retrospectiva, fevereiro trouxe um sinal adverso logo após o crescimento do inventário.', 'In the retrospective phase, February brought an adverse signal right after the count grew.'],
    't0-202405': ['Os registros associam o saldo negativo de maio, mesmo sem mudança na contagem, à abertura de uma investigação de causa.', 'The records link May\'s negative balance, even with an unchanged count, to the opening of a root-cause investigation.'],
    't0-202407': ['Nas revisões, a sucessão de sinais de saturação deslocou o foco de novas divisões para a revisão de fronteiras.', 'In the reviews, consecutive saturation signals shifted the focus from new splits to reviewing boundaries.'],
    't0-202408': ['A saturação se repete. O foco das revisões passa de novas divisões para a revisão de fronteiras.', 'Saturation repeats. The reviews shift their focus from new splits to reviewing boundaries.'],
    't0-202409': ['A plataforma reduziu a contagem de 62 para 60. Os registros relacionam parte da queda de custo à desativação de filas, funções Lambda, monitoração e bancos de dados das cargas retiradas.', 'The platform reduced the count from 62 to 60. The records link part of the cost drop to decommissioning queues, Lambda functions, monitoring, and databases of the removed workloads.'],
    't1-202602': ['Único mês de T1 com decomposição com SS na faixa alta na janela observada.', 'T1\'s only month of decomposition with SS in the high band in the observed window.'],
    't1-202603': ['Depois da decomposição com SS na faixa alta de fevereiro, o inventário continuou crescendo durante três meses de sobredecomposição.', 'After February\'s decomposition with SS in the high band, the count kept growing through three months of over-decomposition.'],
    't1-202604': ['Segundo mês seguido de sobredecomposição. O custo operacional chegou a cerca de US$ 5,6 mil.', 'The second consecutive month of over-decomposition. Operational cost reached about US$ 5.6 thousand.'],
    't1-202605': ['Terceiro mês seguido de sobredecomposição. O custo operacional saltou para cerca de US$ 25,9 mil, e a causa não foi confirmada.', 'The third consecutive month of over-decomposition. Operational cost jumped to about US$ 25.9 thousand, and the cause was not confirmed.'],
    't2-202508': ['A maior parte da decomposição de 1 para 17 serviços ocorreu enquanto a régua ainda se formava.', 'Most of the decomposition from 1 to 17 services happened while the yardstick was still forming.'],
    't2-202511': ['O 18º serviço entrou em novembro. A tese ressalva que os 127 defeitos registrados neste mês têm origem não confirmada.', 'The 18th service arrived in November. The thesis notes that the 127 defects recorded this month have an unconfirmed origin.'],
    't2-202512': ['A governança usou o sinal de dezembro para examinar as métricas e investigar se a divisão recente foi adequada.', 'Governance used the December signal to examine the metrics and investigate whether the recent split was appropriate.'],
    't2-202603': ['A equipe descreveu a redução de 18 para 17 serviços como uma consolidação.', 'The team described the reduction from 18 to 17 services as a consolidation.']
  };

  const monthShort = t(
    ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
    ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  );
  const monthLong = new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const tick = period => monthShort[Number(period.slice(4)) - 1];
  const short = period => `${tick(period)}/${period.slice(2, 4)}`;
  const long = period => monthLong.format(Date.UTC(Number(period.slice(0, 4)), Number(period.slice(4)) - 1, 1));
  const services = n => t(`${n} ${n === 1 ? 'serviço' : 'serviços'}`, `${n} ${n === 1 ? 'service' : 'services'}`);
  const people = n => t(`${n} ${n === 1 ? 'pessoa' : 'pessoas'}`, `${n} ${n === 1 ? 'person' : 'people'}`);
  const indicatorNames = [t('equipe', 'team'), t('entrega', 'delivery'), t('código', 'code'), t('operação', 'operations')];
  const list = items => new Intl.ListFormat(locale, { type: 'conjunction' }).format(items);
  const ids = count => Array.from({ length: count }, (_, i) => `s${i + 1}`);

  function title(delta, count) {
    if (delta > 0) return t(`O inventário ganhou ${services(delta)}.`, `The count grew by ${services(delta)}.`);
    if (delta < 0) return t(`O inventário perdeu ${services(-delta)}.`, `The count fell by ${services(-delta)}.`);
    return t(`O inventário ficou em ${services(count)}.`, `The count held at ${services(count)}.`);
  }

  // Resume em uma frase quais indicadores melhoraram, pioraram ou não se moveram.
  function movement(values) {
    const up = indicatorNames.filter((_, i) => values[i] > 0);
    const down = indicatorNames.filter((_, i) => values[i] < 0);
    const flat = indicatorNames.filter((_, i) => values[i] === 0);
    const parts = [];
    if (up.length) parts.push(t(`Melhorou: ${list(up)}.`, `Improved: ${list(up)}.`));
    if (down.length) parts.push(t(`Piorou: ${list(down)}.`, `Got worse: ${list(down)}.`));
    if (flat.length) parts.push(t(`Sem variação: ${list(flat)}.`, `No change: ${list(flat)}.`));
    return parts.join(' ');
  }

  return Object.fromEntries(Object.entries(teams).map(([key, team]) => {
    const rows = GSMRealData[key];
    const [first] = rows;
    const steps = rows.slice(1).map((row, i) => {
      const previous = rows[i];
      const delta = row.CNS - previous.CNS;
      const note = notes[`${key}-${row.period}`];
      return {
        count: row.CNS,
        team: row.team,
        values: row.values,
        label: short(row.period),
        tick: tick(row.period),
        title: title(delta, row.CNS),
        text: `${movement(row.values)}${note ? ' ' + t(...note) : ''}`
      };
    });

    return [key, {
      kind: t('Dados da tese', 'Thesis data'),
      label: team.label,
      regimeNames: team.regimeNames,
      group: 'real',
      unit: t('Mês', 'Month'),
      start: {
        services: ids(first.CNS),
        team: first.team,
        label: short(first.period),
        tick: tick(first.period),
        title: t(`${services(first.CNS)} e ${people(first.team)} em ${long(first.period)}.`, `${services(first.CNS)} and ${people(first.team)} in ${long(first.period)}.`),
        text: team.intro
      },
      steps
    }];
  }));
})();
