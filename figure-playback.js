'use strict';

window.WEBBOOK_FIGURE_PLAYBACK = (() => {
  // The regions use percentages of the artwork, shared by the PT and EN images.
  const process = [
    ['Mapear a granularidade', 'Identifique as unidades, aplique o GCS e colete as métricas. A saída é o relatório de mapeamento.', [[18.2, 6.5, 63.6, 17.6]]],
    ['Há indícios?', 'Se houver indícios, meça a saturação. Caso contrário, mantenha as fronteiras e reavalie depois.', [[35.8, 28.4, 28.4, 8], [72.6, 28.1, 24.8, 8.5]]],
    ['Medir a saturação', 'O GSM processa as séries de métricas e produz um sinal para avaliar as fronteiras.', [[18.2, 40.6, 63.6, 17.6]]],
    ['A revisão é necessária?', 'Se o sinal justificar uma revisão, examine as fronteiras em contexto. Caso contrário, mantenha-as e reavalie depois.', [[35.8, 62.6, 28.4, 8], [72.6, 62.3, 24.8, 8.5]]],
    ['Revisar a arquitetura', 'Considere dividir, consolidar, reorganizar ou manter as fronteiras. Registre a decisão em um ADR.', [[18.2, 74.8, 63.6, 17.7]]],
    ['Retomar o mapeamento', 'Use a arquitetura revisada como entrada para o próximo ciclo de mapeamento.', [[8.5, 14.4, 9.7, 70]]]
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

  function timelineSteps(language, translate) {
    // Table 28 supplies the baseline. Table 29 supplies the subsequent observations.
    const baseline = document.getElementById('TBL-31-8-2');
    const table = document.getElementById('TBL-32');
    if (!baseline || !table) return [];
    const rows = [...table.rows].filter((row) => row.cells[2]?.textContent.trim().match(/^\d+$/));
    if (rows.length !== 12) return [];
    const month = new Intl.DateTimeFormat(language, { month: 'long', year: 'numeric', timeZone: 'UTC' });
    const metric = new Intl.NumberFormat(language, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const number = (cell) => Number(cell.textContent.replace(/\s/g, '').replace('−', '-').replace(',', '.'));
    return [[number(baseline)], ...rows.map(({ cells }) => [number(cells[2]), number(cells[3]), number(cells[4])])]
      .map(([count, nb, tv], index) => {
        const [event, callout] = events[index] || [];
        const date = month.format(new Date(Date.UTC(2023, 8 + index, 1)));
        const phase = index <= 5 ? translate('Fase retrospectiva') : translate('Fase prospectiva');
        const regions = [[7.6 + index * 7.21, 4.2, 3.2, 76.1]];
        if (callout) regions.push(callout);
        return {
          title: `${date.charAt(0).toLocaleUpperCase(language)}${date.slice(1)} · ${phase}`,
          summary: index === 0 ? translate('{count} serviços. Registro inicial, ainda sem NB ou TV.', { count })
            : translate('{count} serviços · NB {nb} · TV {tv}', { count, nb: metric.format(nb), tv: metric.format(tv) }),
          note: event && translate(event),
          regions,
          duration: event && index !== 11 ? 4200 : 1800
        };
      });
  }

  const figures = {
    'macroprocesso-granulify-pb.png': {
      number: 10,
      overview: 'Acompanhe as três fases do método e os pontos de decisão do ciclo.',
      stages: process
    },
    'gsm-janela-calibracao.png': {
      number: 16,
      overview: 'Acompanhe a calibração de junho de 2024 a partir das observações de T0.',
      stages: calibration
    },
    'linha-tempo-aplicacao-inicial-pb.png': {
      number: 17,
      overview: 'Percorra os 13 meses observados e os quatro eventos assinalados na figura.',
      timeline: true
    }
  };

  const panelStyles = `
    :host { display: block; margin: .2rem 0 .75rem; color: var(--ink); font: .86rem/1.45 var(--ui); }
    :host, *, *::before { box-sizing: border-box; }
    .controls { display: flex; flex-wrap: wrap; align-items: center; gap: .36rem; }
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
    .arrow { font-size: 1rem; }
    .progress { margin-inline-start: auto; color: var(--muted); font-variant-numeric: tabular-nums; }
    .detail { padding: .55rem 0 0; }
    .detail > * { display: block; }
    .summary, .note { margin: 0; }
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
    const steps = figure.timeline ? timelineSteps(language, translate)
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
    for (const button of [play, previous, next]) button.type = 'button';
    previous.title = translate('Etapa anterior');
    next.title = translate('Próxima etapa');
    previous.setAttribute('aria-label', previous.title);
    next.setAttribute('aria-label', next.title);
    const progress = element('span', 'progress');
    toolbar.append(play, previous, next, progress);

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
      (_, index) => element('span', figure.timeline && index === 0 ? 'figure-playback-cursor' : 'figure-playback-highlight'));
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
      }, steps[index].duration ?? 3300);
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

    function move(offset) {
      const target = index + offset;
      if (target < -1 || target > last) return;
      index = target;
      stop();
      renderStep();
    }

    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));
    renderControls();
    renderStep();
    return stop;
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) pause();
  });

  return { attach, pause };
})();
