'use strict';

window.WEBBOOK_FIGURE_PLAYBACK = (() => {
  // The regions use percentages of the artwork, shared by the PT and EN images.
  const screening = [
    ['Recuperar os registros',
      'A busca original recuperou 1.749 registros na ACM Digital Library, IEEE Xplore e ScienceDirect.',
      [[1.2, 8.7, 97.6, 10]]],
    ['Remover as duplicatas',
      'A remoção de duplicatas deixou 1.366 registros únicos.',
      [[1.2, 23.4, 44, 9.9]]],
    ['Triar pelos títulos',
      'A triagem por título reteve 346 documentos.',
      [[54.9, 23.4, 43.9, 9.9]]],
    ['Triar pelos resumos',
      'A leitura dos resumos selecionou 60 candidatos à leitura integral.',
      [[1.2, 38, 97.6, 10]]],
    ['Consolidar o corpus',
      'Oito dos 60 textos foram excluídos após leitura integral. Os 52 restantes compuseram o corpus consolidado.',
      [[1.2, 52.7, 97.6, 12.8]]],
    ['Reanalisar os 52 documentos',
      'Na reanálise de 3 de outubro de 2026, os 52 documentos foram relidos integralmente.',
      [[1.2, 73.8, 97.6, 9.9]]],
    ['Incluir os estudos na síntese',
      'A reanálise incluiu 31 estudos na síntese e excluiu 21 documentos.',
      [[1.2, 88.3, 44, 10], [54.9, 88.3, 43.9, 10]]]
  ];

  const researchMilestones = [
    ['2023/1 · Identificar o problema', 'A pesquisa partiu da necessidade de revisar continuamente as fronteiras dos serviços e identificar a saturação.'],
    ['2023/2 · Sistematizar as evidências', 'OE1 reuniu a primeira síntese da literatura e as lacunas de pesquisa.'],
    ['2024/1 · Propor os artefatos', 'OE2 articulou GCS, GSM e o processo de revisão. Começou a coleta da pesquisa-ação.'],
    ['2024/2 · Projetar e desenvolver', 'O trabalho em OE2 detalhou os critérios, indicadores e procedimentos do método.'],
    ['2025/1 · Avaliar a aplicação inicial', 'OE3 examinou as observações e as revisões de fronteiras da aplicação inicial.'],
    ['2025/2 · Refinar o mapeamento e o método', 'A base de evidências foi atualizada, o método refinado e a coleta da reaplicação iniciada.'],
    ['2026/1 · Reaplicar e triangular', 'Em OE4, a observação de T1 e T2 foi concluída e os sinais foram confrontados com as percepções das equipes.'],
    ['2026/2 · Explicitar e comunicar', 'A etapa reuniu aprendizados, limites e condições de transferência analítica, com manuscritos e a tese.']
  ].map(([title, summary], index) => {
    const top = 10.55 + index * 8.61;
    return [title, summary, [[2, top, 30.5, 7.3], [37.65, top, 59.9, 7.3]]];
  });

  const research = [...researchMilestones,
    ['Aplicar os artefatos',
      'O ciclo de refinamento começa com o uso dos artefatos na aplicação inicial.', [[2, 84.4, 20.3, 7.1]]],
    ['Coletar os indicadores',
      'A coleta registra as medidas que serão examinadas nas revisões.', [[27, 84.4, 20.3, 7.1]]],
    ['Interpretar com os profissionais',
      'Os profissionais discutem os sinais à luz dos acontecimentos e das decisões do período.', [[52, 84.4, 20.3, 7.1]]],
    ['Refinar e retornar à aplicação',
      'A interpretação orienta ajustes nos artefatos, que voltam a ser usados na aplicação.',
      [[77, 84.4, 20.3, 7.1], [11.8, 95.7, 75.5, 2.7]]]
  ];

  const process = [
    ['Mapear a granularidade', 'Identifique as unidades, aplique o GCS e colete as métricas. A saída é o relatório de mapeamento.', [[18.2, 6.5, 63.6, 17.6]]],
    ['Há indícios?', 'Se houver indícios, meça a saturação. Caso contrário, mantenha as fronteiras e reavalie depois.', [[35.8, 28.4, 28.4, 8], [72.6, 28.1, 24.8, 8.5]]],
    ['Medir a saturação', 'O GSM processa as séries de métricas e produz um sinal para avaliar as fronteiras.', [[18.2, 40.6, 63.6, 17.6]]],
    ['A revisão é necessária?', 'Se o sinal justificar uma revisão, examine as fronteiras em contexto. Caso contrário, mantenha-as e reavalie depois.', [[35.8, 62.6, 28.4, 8], [72.6, 62.3, 24.8, 8.5]]],
    ['Revisar a arquitetura', 'Considere dividir, consolidar, reorganizar ou manter as fronteiras. Registre a decisão em um ADR.', [[18.2, 74.8, 63.6, 17.7]]],
    ['Retomar o mapeamento', 'Use a arquitetura revisada como entrada para o próximo ciclo de mapeamento.', [[8.5, 14.4, 9.7, 70]]]
  ];

  const polarity = [
    ['Calcular as variações relativas',
      'Divida a diferença pela medida de maio. A cobertura caiu de 90,39% para 88,39%, uma variação de −0,0221. A taxa de falhas caiu de 20,00% para 8,33%, uma variação de −0,5835.',
      [[.9, 24.8, 27.9, 24.1], [.9, 55.6, 27.9, 14.4]]],
    ['Orientar a cobertura com p = +1',
      'A queda na cobertura é desfavorável. A polaridade +1 preserva o sinal. A variação orientada é aproximadamente −0,0221.',
      [[28.1, 34.5, 21.9, 14.3]]],
    ['Orientar as falhas com p = −1',
      'A queda na taxa de falhas é favorável. A polaridade −1 inverte o sinal. A variação de −0,5835 passa a aproximadamente +0,5835.',
      [[28.1, 56.2, 21.9, 14.3]]],
    ['Proteger o cálculo perto de zero',
      'Quando o valor absoluto da referência anterior é menor que 0,001, o GSM atribui ρ = 0 por proteção numérica.',
      [[.8, 77, 48.2, 15.5]]],
    ['Limitar os extremos',
      'A função limita a variação orientada a ±1,5. No exemplo ilustrativo, ρ = 2,1 resulta em r = 1,5.',
      [[55.8, 11.3, 40.8, 73], [53.8, 88.1, 41.5, 8.3]]]
  ];

  const medians = [
    ['Ordenar as variações com sinal',
      'Para T0 em junho de 2024, a ordem do menor para o maior é I3, I1, I4 e I2.',
      [[22.5, 20.6, 48.5, 17.1]]],
    ['Calcular o benefício líquido (NB)',
      'A média dos dois valores centrais com sinal, +0,2381 e +0,4683, dá NB ≈ +0,3532.',
      [[35.2, 28.5, 23.2, 9.4], [78.1, 28.5, 15.1, 9.4]]],
    ['Calcular a variação total (TV)',
      'Use os módulos em ordem crescente. A média dos dois módulos centrais, 0,2381 e 0,4683, dá TV ≈ 0,3532.',
      [[.8, 42, 17.8, 9.8], [35.2, 42, 23.2, 9.8], [78.1, 42, 15.1, 9.8]]],
    ['Direção neutra com variação',
      'No primeiro exemplo ilustrativo, −0,8, −0,6, +0,6 e +0,8 dão NB = 0 e TV = 0,7.',
      [[.8, 75.7, 95.4, 12.5]]],
    ['Direção neutra sem variação',
      'No segundo exemplo, as quatro variações são zero. O NB continua em 0 e a TV também vale 0.',
      [[.8, 88.6, 95.4, 10.6]]]
  ];

  const historicalBands = [
    ['Comparar o preenchimento (TV)',
      'O nível do líquido representa a magnitude da variação. Nos três exemplos, TV vale 0,24, 0,17 e 0,35, da esquerda para a direita.',
      [[11.9, 40.8, 15.2, 7.7], [43.6, 46.5, 14.9, 7.5], [74, 31.7, 15.3, 7.7]]],
    ['Ler o efeito líquido (NB)',
      'Partículas e depósito ilustram a perda líquida, o cinza intermediário indica um efeito quase neutro e o líquido claro ilustra o ganho.',
      [[12.5, 44, 14, 21.2], [43.8, 48.5, 14.4, 17], [74.5, 36.1, 14.1, 29.2], [11.1, 67.1, 80.6, 5.1]]],
    ['Situar o escore (SS) no histórico',
      'Os quantis q₂₅ e q₇₅ delimitam as faixas históricas. Os escores 0,01, 0,54 e 0,99 exemplificam as faixas baixa, intermediária e alta.',
      [[8.6, 72.2, 83.5, 5.7], [4.2, 78.1, 91.4, 11.8]]]
  ];

  const calibration = [
    ['Definir o mês em análise', 'Junho de 2024 é o período classificado e fica fora da calibração. Setembro de 2023 é o primeiro registro, ainda sem variação.', [[2.5, 11, 15.2, 30.3], [86.2, 11, 13.2, 30.3]]],
    ['Reunir as variações anteriores', 'A janela admite até 12 observações. Para junho de 2024, estão disponíveis oito variações, de outubro de 2023 a maio de 2024.', [[20.5, 11, 65, 30.3]]],
    ['Aplicar o piso de TV', 'O piso de TV é aproximadamente {floor}. Outubro e fevereiro ficam abaixo dele. Os outros seis escores entram na próxima etapa.', [[18.2, 55.2, 68.2, 9.5], [19.1, 73.1, 6.5, 9.3], [54.3, 73.1, 6.5, 9.3]]],
    ['Calcular os limites de SS', 'Com os seis escores selecionados, os quantis de 25% e 75% são aproximadamente {lower} e {upper}. Eles delimitam as faixas históricas.', [[27, 65, 26.1, 17.8], [62.4, 65, 24.9, 17.8], [37, 87.8, 62.2, 10]]]
  ];

  const events = {
    5: ['Primeiro sinal acionável. Fevereiro foi classificado como sobredecomposição.', [6, 84.9, 46, 4.9]],
    8: ['Sinal de atenção com a contagem de serviços estável.', [6, 89.7, 46, 4.9]],
    10: ['Julho e agosto foram classificados como saturação empírica.', [53, 84.9, 45.8, 4.9]],
    11: ['A saturação empírica registrada em julho se repetiu em agosto.', [53, 84.9, 45.8, 4.9]],
    12: ['A contagem caiu de 62 para 60 serviços. O mês foi classificado como consolidação eficiente.', [53, 89.7, 45.8, 4.9]]
  };

  const readNumber = (cell) => Number(cell.textContent.replace(/\s/g, '').replace('−', '-').replace(',', '.'));
  const monthlyMetric = (language) => new Intl.NumberFormat(language, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  function monthLabels(language, year, firstMonth) {
    const format = new Intl.DateTimeFormat(language, { month: 'long', year: 'numeric', timeZone: 'UTC' });
    return (index) => {
      const date = format.format(new Date(Date.UTC(year, firstMonth + index - 1, 1)));
      return date.charAt(0).toLocaleUpperCase(language) + date.slice(1);
    };
  }

  function timelineSteps(language, translate) {
    // Table 28 supplies the baseline. Table 29 supplies the subsequent observations.
    const baseline = document.getElementById('TBL-31-8-2');
    const table = document.getElementById('TBL-32');
    if (!baseline || !table) return [];
    const rows = [...table.rows].filter((row) => row.cells[2]?.textContent.trim().match(/^\d+$/));
    if (rows.length !== 12) return [];
    const month = monthLabels(language, 2023, 9);
    const metric = monthlyMetric(language);
    return [[readNumber(baseline)], ...rows.map(({ cells }) => [readNumber(cells[2]), readNumber(cells[3]), readNumber(cells[4])])]
      .map(([count, nb, tv], index) => {
        const [event, callout] = events[index] || [];
        const phase = index <= 5 ? translate('Fase retrospectiva') : translate('Fase prospectiva');
        const regions = [[7.6 + index * 7.21, 4.2, 3.2, 76.1]];
        if (callout) regions.push(callout);
        return {
          title: `${month(index)} · ${phase}`,
          summary: index === 0 ? translate('{count} serviços. Registro inicial, ainda sem NB ou TV.', { count })
            : translate('{count} serviços · NB {nb} · TV {tv}', { count, nb: metric.format(nb), tv: metric.format(tv) }),
          note: event && translate(event),
          regions
        };
      });
  }

  function reapplicationSteps(language, translate) {
    // Table 32 lists T1 and T2 in that order, with the same 11 months in each group.
    const months = 11;
    const table = document.getElementById('TBL-35');
    const rows = [...(table?.rows || [])].filter(({ cells }) => cells.length === 7 && /^\d+$/.test(cells[2].textContent.trim()));
    if (rows.length !== months * 2) return [];
    const t1 = rows.slice(0, months);
    const t2 = rows.slice(months);
    if (t1.some(({ cells }, index) => cells[0].textContent.trim() !== t2[index].cells[0].textContent.trim())) return [];
    const month = monthLabels(language, 2025, 7);
    const metric = monthlyMetric(language);
    const regimeLabels = { 'Over-composition': 'Over-decomposition', 'Insufficient basis': 'Insufficient history' };
    const teamSummary = (team, { cells }) => {
      const regime = cells[6].textContent.trim();
      return translate('{team} · CNS {count} · NB {nb} · {regime}', {
        team, count: readNumber(cells[2]), nb: metric.format(readNumber(cells[3])), regime: regimeLabels[regime] ?? regime
      });
    };
    return t1.map((row, index) => {
      const left = 9.7 + index * 7.63;
      return {
        title: month(index),
        summary: [teamSummary('T1', row), teamSummary('T2', t2[index])].join('\n'),
        regions: [[left, .95, 4.5, 38.6], [left, 49.5, 4.5, 39]]
      };
    });
  }

  const figures = {
    '01-selecao-extracao.png': {
      number: 1,
      overview: 'Siga a busca, a triagem e a reanálise até chegar aos estudos incluídos no mapeamento.',
      stages: screening
    },
    'percurso-dsr.png': {
      number: 9,
      overview: 'Percorra os marcos da pesquisa e o ciclo de refinamento observado na aplicação inicial.',
      stages: research
    },
    'macroprocesso-granulify-pb.png': {
      number: 10,
      overview: 'Acompanhe as três fases do método e os pontos de decisão do ciclo.',
      stages: process
    },
    'gsm-polaridade-clip.png': {
      number: 13,
      overview: 'Veja como o GSM orienta o sinal das variações e limita valores extremos.',
      stages: polarity
    },
    'gsm-medianas-nb-tv.png': {
      number: 14,
      overview: 'Use as medianas para acompanhar a diferença entre a direção (NB) e a magnitude (TV) das variações.',
      stages: medians
    },
    'faixas-saturacao-pb.png': {
      number: 15,
      overview: 'Explore o que o preenchimento, a aparência do líquido e o eixo do SS representam.',
      stages: historicalBands
    },
    'gsm-janela-calibracao.png': {
      number: 16,
      overview: 'Acompanhe a calibração de junho de 2024 a partir das observações de T0.',
      stages: calibration
    },
    'linha-tempo-aplicacao-inicial-pb.png': {
      number: 17,
      overview: 'Percorra os 13 meses observados e os quatro eventos assinalados na figura.',
      timeline: timelineSteps,
      cursors: 1
    },
    'trajetorias-mensais-reaplicacao-pb.png': {
      number: 18,
      overview: 'Compare NB, contagem de serviços (CNS) e regime de T1 e T2 ao longo dos 11 meses da reaplicação.',
      timeline: reapplicationSteps,
      cursors: 2
    }
  };

  const panelStyles = `
    :host { display: block; margin: .2rem 0 .75rem; color: var(--ink); font: .86rem/1.45 var(--ui); }
    :host, *, *::before { box-sizing: border-box; }
    .controls { display: flex; flex-wrap: wrap; align-items: center; gap: .36rem; }
    .step-controls { display: flex; gap: .36rem; }
    button { min-height: 2.75rem; min-width: 2.75rem; padding: .32rem .62rem; border: 1px solid var(--rule);
      background: var(--paper); color: inherit; font: inherit; font-weight: 650; cursor: pointer; }
    button:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
    button:hover:not([aria-disabled="true"]) { background: var(--wash); }
    [aria-disabled="true"] { opacity: .48; cursor: default; }
    .play, .play:hover:not([aria-disabled="true"]) { display: inline-flex; gap: .52rem; align-items: center;
      padding-inline: .75rem; border-color: var(--ink); background: var(--ink); color: var(--paper); }
    .play:hover:not([aria-disabled="true"]) { background: var(--muted); }
    .play::before { content: ''; width: .65rem; height: .72rem; background: currentColor;
      clip-path: polygon(0 0, 100% 50%, 0 100%); }
    .play[data-playing]::before { clip-path: none; background: linear-gradient(90deg,
      currentColor 0 34%, transparent 34% 66%, currentColor 66%); }
    .arrow, .reset { font-size: 1rem; }
    .progress { margin-inline-start: auto; color: var(--muted); font-variant-numeric: tabular-nums; }
    .detail { padding: .55rem 0 0; }
    .detail > * { display: block; }
    .summary, .note { margin: 0; }
    .summary { white-space: pre-line; }
    .note { color: var(--muted); }
    .detail [hidden] { display: none; }
  `;

  let activePause;

  function pause() {
    activePause?.();
  }

  function attach(surface, image, { language, translate, element, controls }) {
    const figure = figures[image.getAttribute('src').split('/').at(-1)];
    if (!figure) return;
    const precise = new Intl.NumberFormat(language, { minimumFractionDigits: 6, maximumFractionDigits: 6 });
    const values = { floor: precise.format(0.119664), lower: precise.format(0.141701), upper: precise.format(0.556715) };
    const steps = figure.timeline ? figure.timeline(language, translate)
      : figure.stages.map(([title, summary, regions]) => ({ title: translate(title), summary: translate(summary, values), regions }));
    if (!steps.length) return;

    // Keep controls and changing descriptions outside the chapter's selectable text.
    const panel = element('div', 'figure-playback');
    const shadow = panel.attachShadow({ mode: 'open' });
    const styles = element('style', '', panelStyles);
    const toolbar = element('div', 'controls');
    toolbar.setAttribute('role', 'group');
    toolbar.setAttribute('aria-label', translate('Reprodução da Figura {number}', { number: figure.number }));
    const play = element('button', 'play');
    const previous = element('button', 'arrow', '←');
    const next = element('button', 'arrow', '→');
    const reset = element('button', 'reset', '↻');
    for (const button of [play, previous, next, reset]) button.type = 'button';
    previous.title = translate('Etapa anterior');
    next.title = translate('Próxima etapa');
    reset.title = translate('Voltar à primeira etapa');
    previous.setAttribute('aria-label', previous.title);
    next.setAttribute('aria-label', next.title);
    reset.setAttribute('aria-label', reset.title);
    const stepControls = element('div', 'step-controls');
    stepControls.append(previous, next, reset);
    const progress = element('span', 'progress');
    toolbar.append(play, stepControls, progress);

    const detail = element('div', 'detail');
    detail.setAttribute('aria-atomic', 'true');
    const title = element('strong');
    const summary = element('div', 'summary');
    const note = element('div', 'note');
    detail.append(title, summary, note);
    shadow.append(styles, toolbar, detail);

    const frame = element('span', 'figure-playback-frame');
    const overlay = element('span', 'figure-playback-overlay');
    overlay.setAttribute('aria-hidden', 'true');
    const highlights = Array.from({ length: Math.max(...steps.map(({ regions }) => regions.length)) },
      (_, index) => element('span', index < (figure.cursors ?? 0) ? 'figure-playback-cursor' : 'figure-playback-highlight'));
    overlay.append(...highlights);
    if (controls) controls.append(panel);
    else surface.before(panel);
    surface.append(frame);
    frame.append(image, overlay);

    let index = -1;
    let timer;
    const last = steps.length - 1;

    function renderControls() {
      const playing = timer !== undefined;
      play.toggleAttribute('data-playing', playing);
      play.textContent = translate(playing ? 'Pausar' : index === last ? 'Repetir' : 'Reproduzir');
      previous.setAttribute('aria-disabled', String(index < 0));
      next.setAttribute('aria-disabled', String(index === last));
      detail.setAttribute('aria-live', playing ? 'off' : 'polite');
    }

    function renderStep() {
      const step = steps[index];
      progress.textContent = step ? translate('{current} de {total}', { current: index + 1, total: steps.length })
        : translate(figure.timeline ? '{total} meses' : '{total} etapas', { total: steps.length });
      title.hidden = !step;
      title.textContent = step?.title || '';
      summary.textContent = step?.summary || translate(figure.overview);
      note.hidden = !step?.note;
      note.textContent = step?.note || '';
      for (const [i, highlight] of highlights.entries()) {
        const region = step?.regions[i];
        highlight.hidden = !region;
        if (!region) continue;
        const [left, top, width, height] = region.map((value) => `${value}%`);
        Object.assign(highlight.style, { left, top, width, height });
      }
    }

    function stop() {
      clearTimeout(timer);
      timer = undefined;
      if (activePause === stop) activePause = undefined;
      renderControls();
    }

    function schedule() {
      timer = setTimeout(() => {
        if (index === last) return stop();
        index += 1;
        schedule();
      }, 1800);
      renderControls();
      renderStep();
    }

    play.addEventListener('click', () => {
      if (timer !== undefined) return stop();
      pause();
      activePause = stop;
      if (index < 0 || index === last) index = 0;
      schedule();
    });

    function selectStep(target) {
      if (target < -1 || target > last) return;
      index = target;
      stop();
      renderStep();
    }

    previous.addEventListener('click', () => selectStep(index - 1));
    next.addEventListener('click', () => selectStep(index + 1));
    reset.addEventListener('click', () => selectStep(0));
    renderControls();
    renderStep();
    return stop;
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });

  return { attach, pause };
})();
