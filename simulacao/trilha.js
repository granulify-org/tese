'use strict';

const { config, input, history, contrast } = EXEMPLO_T0;
const { t, locale, dimension: dimensionName, regime: regimeName, translateStudyMetrics, setLanguageParams } = GSMText;
const { dimensions, names } = GSM;
const metrics = translateStudyMetrics(GSM.metrics);
const [may, june] = input;
// Resultados já calculados de junho (exemplo-calculado.js): a página só os exibe.
const { variations, indicators, nb, tv, juneScore, floor, lower, upper, regimes, profiles } = EXEMPLO_T0_CALCULO;
const eligible = history.filter(row => EXEMPLO_T0_CALCULO.eligible.includes(row.period));

const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const formatters = new Map();
function number(value, digits = 4, plus = false) {
  const key = `${digits}:${plus}`;
  if (!formatters.has(key)) {
    formatters.set(key, new Intl.NumberFormat(locale, {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
      signDisplay: plus ? 'exceptZero' : 'auto'
    }));
  }
  return formatters.get(key).format(value).replace('-', '−');
}

const monthNames = t(
  ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
  ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
);
function month(period) {
  const [year, monthNumber] = period.split('-');
  return `${monthNames[Number(monthNumber) - 1]}/${year.slice(2)}`;
}

function miniCell(label, value, note = '', tone = '') {
  return `<div class="mini-cell ${tone}"><span>${label}</span><strong>${value}</strong>${note ? `<small>${note}</small>` : ''}</div>`;
}

function toggles(attribute, show) {
  const buttons = all(`[data-${attribute}]`);
  function select(value) {
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset[attribute] === value));
    }
    show(value);
  }
  for (const button of buttons) {
    button.addEventListener('click', () => select(button.dataset[attribute]));
  }
  select(buttons.find(button => button.getAttribute('aria-pressed') === 'true').dataset[attribute]);
  return select;
}

function fillSelect(select, options) {
  for (const [value, label] of options) select.add(new Option(label, value));
}

const metricSelect = $('#metric-select');
fillSelect(metricSelect, Object.entries(metrics).map(([key, metric]) => [key, `${key} · ${metric.name}`]));
const selectMetric = toggles('metric', key => {
  metricSelect.value = key;
  const { previous, current, polarity, r, magnitude } = variations[key];
  const { name, unit } = metrics[key];
  const digits = unit === '%' ? 2 : (key === 'CHURN' || key === 'KCOST' ? 0 : 3);
  const measure = value => number(value, digits) + (unit === '%' ? '%' : '');
  const unitNote = unit === '%' ? '' : unit;
  const direction = current < previous ? t('queda', 'a decrease') : t('alta', 'an increase');
  const favorableDirection = polarity === 1 ? t('subir', 'an increase') : t('cair', 'a decrease');
  const signal = r > 0 ? t('favorável', 'favorable') : t('desfavorável', 'unfavorable');
  const tone = r > 0 ? 'favorable' : 'adverse';
  const difference = current - previous;
  const differenceUnit = unit === '%' ? t(' pontos percentuais', ' percentage points') : t(' na unidade da métrica', ' in the original unit');

  $('#metric-view').innerHTML = `
    <div class="mini-flow">
      ${miniCell(t('Maio', 'May'), measure(previous), unitNote)}
      ${miniCell(t('Junho', 'June'), measure(current), unitNote)}
      ${miniCell(t('Variação orientada', 'Aligned change'), number(r, 4, true), t('Sinal ', 'Signal · ') + signal, tone)}
    </div>
    <ol class="plain-list metric-explanation" aria-label="${t(`Como o GSM compara ${name}`, `How GSM compares ${name}`)}">
      <li><strong>${t('Veja a diferença.', 'Find the difference.')}</strong> ${t(`Junho menos maio dá ${number(difference, digits, true)}${differenceUnit}.`, `June minus May gives ${number(difference, digits, true)}${differenceUnit}.`)}</li>
      <li><strong>${t('Compare com maio.', 'Compare with May.')}</strong> ${t(`Isso representa ${direction} de ${number(magnitude * 100, 2)}% em relação ao valor de maio, ou ${number(magnitude, 4)} na escala usada no cálculo.`, `This is ${direction} of ${number(magnitude * 100, 2)}% relative to May, or ${number(magnitude, 4)} on the calculation scale.`)}</li>
      <li><strong>${t('Ajuste o sinal.', 'Align the sign.')}</strong> ${t(`Como ${favorableDirection} é favorável nesta configuração, o resultado desta mudança recebe sinal ${signal}.`, `In this setup, ${favorableDirection} is favorable for this metric. This change is therefore ${signal}.`)}</li>
    </ol>`;
});
metricSelect.addEventListener('change', () => selectMetric(metricSelect.value));

function orderStrip(values, signed) {
  const sorted = [...values].sort((a, b) => a.value - b.value);
  const firstMiddle = Math.floor((sorted.length - 1) / 2);
  const lastMiddle = Math.floor(sorted.length / 2);

  return `<ol class="order-strip" style="--items: ${sorted.length}" ${t('aria-label="Valores do menor para o maior"', 'aria-label="Values from lowest to highest"')}>
    ${sorted.map(({ label, value }, index) => {
      const selected = index >= firstMiddle && index <= lastMiddle;
      return `<li class="${selected ? 'selected' : ''}"><span>${label}</span><strong>${number(value, 4, signed)}</strong>${selected ? t('<small>Valor central</small>', '<small>Middle value</small>') : ''}</li>`;
    }).join('')}
  </ol>`;
}

toggles('dimension', key => {
  const dimension = dimensions.find(({ id }) => id === key);
  const entries = dimension.fields.map(label => ({ label, value: variations[label].r }));
  const middle = indicators.find(({ label }) => label === key).value;
  const note = entries.length === 2 ? t('Os dois valores entram na média.', 'Average the two values.') : t('O valor destacado fica no meio dos três.', 'The highlighted value is the middle of the three.');
  $('#dimension-view').innerHTML = `
    <p class="diagram-note">${t(`Variações de ${dimension.id}, da menor para a maior`, `Changes in ${dimension.id}, from lowest to highest`)}</p>
    ${orderStrip(entries, true)}
    <p class="line-result">${t(`${dimension.id} fica em <b>${number(middle, 4, true)}</b>.`, `${dimension.id} is <b>${number(middle, 4, true)}</b>.`)} ${note}</p>`;
});

toggles('index', key => {
  const signed = key === 'NB';
  const entries = signed ? indicators : indicators.map(({ label, value }) => ({ label, value: Math.abs(value) }));
  const note = signed
    ? t('Mantenha os sinais para ver para que lado o conjunto se moveu.', 'Keep the signs to see the overall direction.')
    : t('Use o tamanho de cada variação. O indicador I3 entra como 0,0221 mesmo tendo sinal negativo.', 'Use only the magnitude of each change. I3 enters as 0.0221 even though its sign is negative.');
  $('#index-view').innerHTML = `
    <p class="diagram-note">${note}</p>
    ${orderStrip(entries, signed)}
    <p class="line-result">${t(`${key} de junho = <b>${number(signed ? nb : tv, 4, signed)}</b> pela média do par central.`, `June ${key} = <b>${number(signed ? nb : tv, 4, signed)}</b>, the average of the middle pair.`)}</p>`;
});

function bars(entries, max) {
  return `<ol class="chart">${entries.map(({ label, value, eligible }) => `
    <li class="${eligible === false ? 'inactive' : ''}">
      <span>${month(label)}</span>
      <span class="bar-track" aria-hidden="true"><i class="bar-fill" style="--value: ${value / max * 100}%"></i></span>
      <strong>${number(value)}</strong>
      <span class="flag">${eligible === undefined ? '' : eligible ? t('Entra', 'Included') : t('Fica fora', 'Excluded')}</span>
    </li>`).join('')}</ol>`;
}

function rangeBands(low, high) {
  return `<div class="ranges" aria-hidden="true">
      <i style="width: ${low * 100}%"></i>
      <i style="width: ${(high - low) * 100}%"></i>
      <i style="width: ${(1 - high) * 100}%"></i>
    </div>
    <div class="range-legend"><span>${t(`Baixa até ${number(low)}`, `Low up to ${number(low)}`)}</span><span>${t('Intermediária entre as marcas', 'Middle between the cutoffs')}</span><span>${t(`Alta a partir de ${number(high)}`, `High from ${number(high)}`)}</span></div>`;
}

const historyViews = {
  janela() {
    return `<p class="diagram-note">${t('O GSM pode buscar até 12 transições anteriores e precisa de pelo menos 3 nesta aplicação. Setembro de 2023 é o ponto de partida. A primeira transição termina em outubro.', 'In this application, the GSM looks back up to 12 transitions and needs at least 3. September 2023 is the starting point. The first transition ends in October.')}</p>
      <ol class="timeline" aria-label="${t('Oito transições no histórico de junho', 'Eight transitions in the history for June')}">
        ${history.map(row => `<li>${month(row.period)}</li>`).join('')}
        <li class="target-month">${month(june.PERIOD)}<span class="sr-only">${t(', mês avaliado, fora da janela', ', period under review, excluded from the window')}</span></li>
      </ol>
      <p class="line-result">${t(`<b>${history.length} transições anteriores</b> entram na janela. Junho fica de fora da própria régua.`, `The window contains <b>${history.length} prior transitions</b>. June does not set its own benchmark.`)}</p>`;
  },
  piso() {
    const values = floor.sorted.map(entry => ({ ...entry, eligible: entry.value >= floor.value }));
    return `<p class="diagram-note">${t(`Ordene os meses pelo tamanho da mudança (TV). A marca de 25% do caminho na lista fica entre ${month(floor.sorted[floor.j].label)} e ${month(floor.sorted[floor.upperIndex].label)}. Ela vira o piso que separa os meses usados no passo seguinte.`, `Order the months by the size of the change (TV). The point 25% of the way through the list is between ${month(floor.sorted[floor.j].label)} and ${month(floor.sorted[floor.upperIndex].label)}. This becomes the evidence floor for the next step.`)}</p>
      ${bars(values, Math.max(...values.map(({ value }) => value)))}
      <p class="line-result">${t(`Piso de junho ≈ <b>${number(floor.value)}</b>. Os ${eligible.length} meses no piso ou acima dele fornecem os escores para o próximo passo.`, `The June floor is about <b>${number(floor.value)}</b>. The ${eligible.length} months at or above it provide the scores for the next step.`)}</p>`;
  },
  faixas() {
    return `<p class="diagram-note">${t(`Agora ordene os escores (SS) dos ${eligible.length} meses que passaram pelo piso. Marque 25% e 75% do caminho na lista. Essas posições delimitam as faixas baixa, intermediária e alta.`, `Now order the scores (SS) for the ${eligible.length} months that met the floor. Mark the points 25% and 75% of the way through the list. They define the low, middle, and high bands.`)}</p>
      ${bars(lower.sorted, 1)}
      ${rangeBands(lower.value, upper.value)}
      <p class="line-result">${t(`Com SS de <b>${number(juneScore, 3)}</b>, junho fica na faixa alta.`, `With an SS of <b>${number(juneScore, 3)}</b>, June falls in the high band.`)}</p>`;
  }
};

toggles('history', key => {
  $('#history-view').innerHTML = historyViews[key]();
});

function decision(question, description, index) {
  return `<li class="${description ? '' : 'pending'}"><span aria-hidden="true">${index + 1}</span><div><strong>${question}</strong> ${description || t('A regra parou antes desta pergunta.', 'The rule stopped before this question.')}</div></li>`;
}

toggles('period', period => {
  const observed = contrast.find(row => row.period === period);
  const row = period === june.PERIOD ? {
    period, previousN: may.CNS, N: june.CNS, NB: nb, TV: tv, SS: juneScore,
    tau: floor.value, q25: lower.value, q75: upper.value, historyCount: history.length
  } : observed;
  const delta = row.N - row.previousN;
  const regime = regimes[period];
  const enoughHistory = regime !== 'HIST';
  const enoughChange = enoughHistory && regime !== 'BE';
  const useBand = enoughChange && delta !== 0;
  const countText = delta === 0 ? t(`Ficou em ${row.N} serviços.`, `The count stayed at ${row.N} services.`) : t(`Foi de ${row.previousN} para ${row.N} serviços (${number(delta, 0, true)}).`, `The count went from ${row.previousN} to ${row.N} services (${number(delta, 0, true)}).`);
  let band = '';
  if (useBand) {
    // A faixa sai do rótulo já calculado: alta em DE/CE, baixa em SD/CP, intermediária em SAT.
    const ss = number(row.SS);
    if (['DE', 'CE'].includes(regime)) band = t(`Faixa alta. SS de ${ss} alcança ou supera ${number(row.q75)}.`, `High band. An SS of ${ss} meets or exceeds ${number(row.q75)}.`);
    else if (['SD', 'CP'].includes(regime)) band = t(`Faixa baixa. SS de ${ss} fica em ${number(row.q25)} ou abaixo.`, `Low band. An SS of ${ss} is at or below ${number(row.q25)}.`);
    else band = t(`Faixa intermediária. SS de ${ss} fica entre ${number(row.q25)} e ${number(row.q75)}.`, `Middle band. An SS of ${ss} falls between ${number(row.q25)} and ${number(row.q75)}.`);
  }
  const rows = [
    [t('Há histórico suficiente?', 'Is there enough history?'), t(`${row.historyCount} transições anteriores. O mínimo é ${config.minimum_calibration_periods}.`, `${row.historyCount} prior transitions. The minimum is ${config.minimum_calibration_periods}.`)],
    [t('TV alcança o piso de evidência?', 'Does TV meet the evidence floor?'), enoughHistory ? `${t('TV de', 'A TV of')} ${number(row.TV)} ${enoughChange ? t('alcança ou supera', 'meets or exceeds') : t('fica abaixo de', 'falls below')} ${number(row.tau)}.` : ''],
    [t('A contagem mudou?', 'Did the service count change?'), enoughChange ? countText : ''],
    [t('Em que faixa está o SS?', 'Which band is SS in?'), band]
  ];
  const tone = ['DE', 'CE'].includes(regime) ? 'favorable' : ['SD', 'CP'].includes(regime) ? 'adverse' : '';
  $('#regime-view').innerHTML = `
    <ol class="decisions">${rows.map(([question, description], index) => decision(question, description, index)).join('')}</ol>
    <div class="decision-result ${tone}"><strong>${regimeName(regime, names[regime])}</strong><span>NB ${number(row.NB, 4, true)} · SS ${number(row.SS)}</span></div>`;
});

const profileSelect = $('#profile-select');
fillSelect(profileSelect, dimensions.map(({ id, name }) => [id, `${id} · ${dimensionName(id, name)}`]));
profileSelect.value = 'I3';

function showProfile() {
  const dimension = dimensions.find(({ id }) => id === profileSelect.value);
  const { summaries, direction, magnitude, profile } = profiles[dimension.id];
  const signal = profile > 50 ? t('favorável', 'favorable') : profile < 50 ? t('desfavorável', 'unfavorable') : t('neutra', 'neutral');
  $('#profile-view').innerHTML = `<div class="mini-flow">
    ${miniCell(t('Junho', 'June'), number(summaries[0].direction, 4, true), t('Intensidade ', 'Magnitude ') + number(summaries[0].magnitude))}
    ${miniCell(t('Julho', 'July'), number(summaries[1].direction, 4, true), t('Intensidade ', 'Magnitude ') + number(summaries[1].magnitude))}
    ${miniCell(t('Perfil na janela', 'Profile for the window'), number(profile, 2) + ' / 100', t('Direção ', 'Direction · ') + signal)}
  </div><p class="diagram-note">${t(`Na janela, a direção típica é ${number(direction, 4, true)} e a intensidade típica é ${number(magnitude)}.`, `Over this window, the typical direction is ${number(direction, 4, true)} and the typical magnitude is ${number(magnitude)}.`)}</p>`;
}

profileSelect.addEventListener('change', showProfile);
showProfile();

const feedback = {
  inventario: {
    divisoes: [false, t('O inventário mostra o saldo. Por exemplo, três adições e uma retirada também geram um aumento de dois serviços.', 'The inventory shows the net change. For example, three additions and one removal also increase the count by two.')],
    saldo: [true, t('Isso. Para saber quantas divisões, uniões ou outras mudanças ocorreram, consulte o registro das alterações.', 'Correct. Check the change log to see how many splits, merges, or other changes took place.')]
  },
  equilibrio: {
    parado: [false, t('As mudanças se equilibram em NB. Para TV, os quatro valores entram com tamanho 0,2.', 'The changes cancel out in NB. In TV, all four have a magnitude of 0.2.')],
    movimento: [true, t('Isso. Os sinais se equilibram em NB. TV registra o movimento porque usa o tamanho de cada mudança.', 'Correct. The signed changes cancel out in NB. TV captures the movement because it uses magnitudes.')]
  }
};

for (const quiz of all('[data-quiz]')) {
  const options = [...quiz.querySelectorAll('[data-answer]')];
  for (const button of options) {
    button.addEventListener('click', () => {
      for (const option of options) option.setAttribute('aria-pressed', String(option === button));
      const [right, explanation] = feedback[quiz.dataset.quiz][button.dataset.answer];
      button.dataset.state = right ? 'right' : 'wrong';
      quiz.querySelector('.quiz-feedback').textContent = explanation;
    });
  }
}

const sections = all('.lesson');
const navLinks = all('.step-list a');
const stepSelect = $('#step-select');
const stepIds = new Set(sections.map(section => section.id));
fillSelect(stepSelect, navLinks.map(link => [link.hash.slice(1), link.textContent.trim().replace(/\s+/g, ' ')]));

function showLesson(id, move = false) {
  const current = sections.findIndex(section => section.id === id);
  if (current < 0) return;

  sections.forEach((section, index) => { section.hidden = index !== current; });
  navLinks.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'step');
    else link.removeAttribute('aria-current');
  });
  stepSelect.value = id;
  setLanguageParams({});
  $('#nav-progress').textContent = t(`${current + 1} de ${sections.length}`, `${current + 1} of ${sections.length}`);
  $('#progress').setAttribute('aria-valuenow', current + 1);
  $('#progress').style.setProperty('--progress', `${(current + 1) / sections.length * 100}%`);

  if (move) {
    sections[current].querySelector('h2').focus({ preventScroll: true });
    if (matchMedia('(max-width: 680px)').matches) $('#trilha').scrollIntoView();
    else sections[current].scrollIntoView();
  }
}

// No webbook, a trilha roda num iframe. Trocar de etapa não deve criar entradas no histórico do leitor.
const embedded = document.documentElement.classList.contains('embed');

function goTo(id) {
  if (location.hash !== '#' + id) window.history[embedded ? 'replaceState' : 'pushState'](null, '', '#' + id);
  showLesson(id, true);
}

if (embedded) {
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !event.defaultPrevented) window.parent.postMessage({ type: 'granulify-simulacao', action: 'close' }, '*');
  });
}

for (const link of all('[data-jump]')) {
  link.addEventListener('click', event => {
    if (event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    goTo(link.hash.slice(1));
  });
}

stepSelect.addEventListener('change', () => goTo(stepSelect.value));
window.addEventListener('hashchange', () => {
  const id = location.hash.slice(1);
  if (stepIds.has(id)) showLesson(id, true);
  else if (!id) showLesson(sections[0].id);
});

const initial = location.hash.slice(1);
showLesson(stepIds.has(initial) ? initial : sections[0].id);
document.documentElement.classList.add('js');
if (stepIds.has(initial)) requestAnimationFrame(() => showLesson(initial, true));
