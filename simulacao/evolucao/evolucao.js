'use strict';

// Animação das trajetórias de cenarios.js (fictícias) e reais.js (dados da tese).
// NB, TV, SS, piso, faixas e regime de cada ciclo vêm prontos de leituras.js (GSMLeituras).
// Os textos seguem o idioma da página (GSMText, em ../idioma.js).
const Evolucao = (() => {
  const { t } = GSMText;
  const minimum = 3; // ciclos anteriores que o GSM pede antes de classificar
  const indicators = [
    { id: 'I1', short: t('Equipe', 'Team'), name: GSMText.dimension('I1', 'Eficiência da equipe') },
    { id: 'I2', short: t('Entrega', 'Delivery'), name: GSMText.dimension('I2', 'Qualidade da entrega') },
    { id: 'I3', short: t('Código', 'Code'), name: GSMText.dimension('I3', 'Saúde técnica do código') },
    { id: 'I4', short: t('Operação', 'Operations'), name: GSMText.dimension('I4', 'Risco operacional') }
  ];

  // Nomes dos serviços em cada idioma.
  const english = {
    'Catálogo': 'Catalog', 'Carrinho': 'Cart', 'Checkout': 'Checkout', 'Conta': 'Account',
    'Pedidos': 'Orders', 'Pagamentos': 'Payments', 'Estoque': 'Inventory', 'Frete': 'Shipping',
    'Antifraude': 'Fraud check', 'Notificações': 'Notifications', 'Cupons': 'Coupons',
    'Autorização': 'Authorization', 'Estorno': 'Refunds', 'Busca': 'Search',
    'Avaliações': 'Reviews', 'Recomendações': 'Recommendations'
  };
  const service = name => t(name, english[name] || name);

  const regimeCopy = (regime, delta) => ({
    HIST: t('O GSM guarda este ciclo para montar a régua. Ainda há menos de três ciclos anteriores.',
      'The GSM keeps this cycle to build the yardstick. There are still fewer than three prior cycles.'),
    BE: t('A mudança ficou abaixo do piso de evidência. É pequena demais para receber um rótulo.',
      'The change fell below the evidence floor. It is too small to receive a label.'),
    SM: t('A contagem de serviços não mudou. Há movimento nas métricas, mas não há divisão ou união para avaliar.',
      'The service count did not change. The metrics moved, but there is no split or merge to assess.'),
    DE: t('Mais serviços e escore na faixa alta. Dividir compensou neste ciclo.',
      'More services and a score in the high band. Splitting paid off this cycle.'),
    EG: t('A contagem não mudou, mas o escore ficou na faixa alta. Na reaplicação, isso é estável/ganho: os indicadores melhoraram sem divisão nem união.',
      'The count did not change, but the score landed in the high band. In the reapplication, that is stable/gain: the indicators improved with no split or merge.'),
    EP: t('A contagem não mudou, mas o escore ficou na faixa baixa. Na reaplicação, isso é estável/perda: os indicadores pioraram sem divisão nem união.',
      'The count did not change, but the score landed in the low band. In the reapplication, that is stable/loss: the indicators got worse with no split or merge.'),
    SD: t('Mais serviços e escore na faixa baixa. A divisão piorou o sistema.',
      'More services and a score in the low band. The split made the system worse.'),
    CE: t('Menos serviços e escore na faixa alta. Unir compensou neste ciclo.',
      'Fewer services and a score in the high band. Merging paid off this cycle.'),
    CP: t('Menos serviços e escore na faixa baixa. A união piorou o sistema.',
      'Fewer services and a score in the low band. The merge made the system worse.'),
    SAT: delta < 0
      ? t('Menos serviços sem saldo claro. O escore fica entre as faixas: novas uniões talvez não paguem o custo.',
        'Fewer services without a clear balance. The score sits between the bands: further merges may not pay for themselves.')
      : t('Mais serviços sem saldo claro. O escore fica entre as faixas: novas divisões talvez não paguem o custo.',
        'More services without a clear balance. The score sits between the bands: further splits may not pay for themselves.')
  })[regime];

  // Monta a sequência de ciclos de uma trajetória, com serviços, equipe e leitura do GSM.
  // Trajetórias reais trazem só a contagem (`count`): os serviços viram identificadores sem nome.
  function build({ start, steps }, readings) {
    const cycles = [{ index: 0, ...start }];
    steps.forEach((step, i) => {
      const previous = cycles[i];
      let services = [...previous.services];
      let change = step.change;
      if (step.count !== undefined) {
        services = Array.from({ length: step.count }, (_, n) => `s${n + 1}`);
        const added = services.filter(id => !previous.services.includes(id));
        const removed = previous.services.filter(id => !services.includes(id));
        change = added.length || removed.length ? { from: removed, to: added } : undefined;
      } else if (step.change) {
        const at = services.indexOf(step.change.from[0]);
        services = services.filter(name => !step.change.from.includes(name));
        services.splice(at, 0, ...step.change.to);
      }

      const delta = services.length - previous.services.length;
      cycles.push({ index: i + 1, ...step, change, services, ...readings[i], delta });
    });
    return cycles;
  }

  const sources = { ...Cenarios, ...(typeof CenariosReais === 'undefined' ? {} : CenariosReais) };
  const scenarios = Object.fromEntries(Object.entries(sources).map(([key, scenario]) => [key, { group: 'ficticio', ...scenario, cycles: build(scenario, GSMLeituras[key]) }]));
  const names = Object.fromEntries(Object.entries(GSM.names).map(([id, name]) => [id, GSMText.regime(id, name)]));
  return { scenarios, indicators, regimeCopy, names, service, minimum };
})();

(() => {
  const { t, locale, setLanguageParams } = GSMText;
  const { scenarios, indicators, regimeCopy, names, service, minimum } = Evolucao;
  // Uma trajetória pode usar o nome do regime da sua formulação (T0 segue a aplicação inicial).
  const regimeName = regime => scenarios[key].regimeNames?.[regime] ?? names[regime];
  const $ = selector => document.querySelector(selector);
  // Escalas comuns às trajetórias fictícias, para que a comparação entre elas seja justa.
  // Cada trajetória real tem a sua escala: T1 chega a 116 serviços, e T2 a 18.
  function scalesFor(scenario) {
    const pool = scenario.group === 'real' ? [scenario] : Object.values(scenarios).filter(item => item.group !== 'real');
    const all = pool.flatMap(item => item.cycles);
    const steps = all.filter(cycle => cycle.index > 0);
    return {
      maxServices: Math.max(...all.map(cycle => cycle.services.length)),
      maxRatio: Math.max(...all.map(cycle => cycle.team / cycle.services.length)),
      barLimit: Math.max(...steps.flatMap(cycle => cycle.values.map(Math.abs))) || 1,
      tvLimit: (Math.max(...steps.map(cycle => cycle.TV)) || 1) * 1.15
    };
  }
  let maxServices, maxRatio, barLimit, tvLimit;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const decimal = new Intl.NumberFormat(locale, { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const score = new Intl.NumberFormat(locale, { minimumFractionDigits: 3, maximumFractionDigits: 3 });
  const percent = value => {
    const shown = Math.round(value * 1000) / 10; // arredonda antes do sinal, para não exibir −0,0%
    return `${shown > 0 ? '+' : shown < 0 ? '−' : ''}${decimal.format(Math.abs(shown))}%`;
  };
  const tone = regime => ['DE', 'CE', 'EG'].includes(regime) ? 'favoravel' : ['SD', 'CP', 'EP'].includes(regime) ? 'adverso' : regime === 'SAT' ? 'saturacao' : 'neutro';
  const waiting = [t('Aguardando o primeiro ciclo', 'Waiting for the first cycle'), t('Aperte Reproduzir ou avance um ciclo.', 'Press Play or step forward one cycle.')];

  let key = Object.keys(scenarios)[0];
  let cycles = scenarios[key].cycles;
  let last = cycles.length - 1;
  let current = 0;
  let timer = null;
  let pending = [];
  let timelineButtons = [];
  const later = (fn, ms) => { if (reduceMotion) fn(); else pending.push(setTimeout(fn, ms)); };
  const cancel = () => { pending.forEach(clearTimeout); pending = []; };

  // Seletor de trajetória, em dois grupos: fictícias e dados da tese.
  const groups = [
    ['ficticio', t('Trajetórias fictícias · nove ciclos', 'Fictional trajectories · nine cycles')],
    ['real', t('Dados reais da tese · um ciclo por mês', 'Real thesis data · one cycle per month')]
  ];
  $('#scenario-options').innerHTML = groups.map(([group, title]) => {
    const items = Object.entries(scenarios).filter(([, scenario]) => scenario.group === group);
    return items.length ? `<div class="evo-group"><p class="evo-group-title">${title}</p><div class="evo-options">${items.map(([value, scenario]) => `
      <label><input type="radio" name="trajetoria" value="${value}"><span class="picker-body"><small>${scenario.kind}</small><strong>${scenario.label}</strong></span></label>`).join('')}</div></div>` : '';
  }).join('');
  const choices = [...document.querySelectorAll('input[name="trajetoria"]')];

  // Monta a linha do tempo e os gráficos dos indicadores da trajetória escolhida.
  const unit = () => scenarios[key].unit ?? t('Ciclo', 'Cycle');
  const units = () => scenarios[key].group === 'real' ? t('meses', 'months') : t('ciclos', 'cycles');

  function buildStage() {
    ({ maxServices, maxRatio, barLimit, tvLimit } = scalesFor(scenarios[key]));
    $('#services').classList.toggle('dense', scenarios[key].group === 'real');
    $('#timeline').style.setProperty('--n', cycles.length);
    $('#timeline').innerHTML = cycles.map(cycle => `
      <li><button type="button" data-cycle="${cycle.index}" aria-label="${cycle.label ?? `${unit()} ${cycle.index}`}, ${cycle.services.length} ${t('serviços', 'services')}${cycle.regime ? ', ' + regimeName(cycle.regime) : ''}">
        <span class="tl-bar" style="--h: ${cycle.services.length / maxServices}"><b>${cycle.services.length}</b></span>
        <span class="tl-label">${cycle.tick ?? `C${cycle.index}`}</span>
      </button></li>`).join('');
    timelineButtons = [...document.querySelectorAll('#timeline button')];
    timelineButtons.forEach((button, i) => button.addEventListener('click', () => { setPlaying(false); show(i, i === current + 1); }));

    $('#indicators').innerHTML = indicators.map((indicator, i) => `
      <li>
        <span class="ind-name"><strong>${indicator.short}</strong><small>${indicator.name}</small></span>
        <span class="ind-chart" aria-hidden="true" style="--n: ${last}">${cycles.slice(1).map(cycle => {
          const value = cycle.values[i];
          return `<i class="${value >= 0 ? 'up' : 'down'}" data-cycle="${cycle.index}" style="--v: ${Math.abs(value) / barLimit}"></i>`;
        }).join('')}</span>
        <span class="ind-value" data-indicator="${i}">—</span>
      </li>`).join('');

    $('#services').innerHTML = '';
    $('#people').innerHTML = '';
  }

  function renderServices(cycle, animate) {
    const list = $('#services');
    const before = new Map([...list.children].map(el => [el.dataset.name, el.getBoundingClientRect()]));
    const born = animate && cycle.change ? cycle.change.to.filter(name => !before.has(name) || cycle.change.from.includes(name)) : [];
    const dense = scenarios[key].group === 'real';
    list.innerHTML = cycle.services.map(name => `<li data-name="${name}" class="${born.includes(name) ? 'born' : ''}">${dense ? '' : service(name)}</li>`).join('');
    if (!animate || reduceMotion) return;
    for (const el of list.children) {
      const old = before.get(el.dataset.name);
      if (!old || born.includes(el.dataset.name)) continue;
      const now = el.getBoundingClientRect();
      const dx = old.left - now.left, dy = old.top - now.top;
      if (!dx && !dy) continue;
      el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration: 450, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
  }

  function renderTeam(cycle) {
    const people = $('#people');
    const existing = people.children.length;
    if (existing > cycle.team) {
      while (people.children.length > cycle.team) people.lastElementChild.remove();
    } else {
      for (let i = existing; i < cycle.team; i++) {
        const person = document.createElement('li');
        person.className = existing ? 'born' : '';
        person.innerHTML = `<span class="sr-only">${t('Pessoa', 'Person')}</span>`;
        people.append(person);
      }
    }
    const ratio = cycle.team / cycle.services.length;
    $('#team-count').textContent = cycle.team;
    $('#ratio-value').textContent = decimal.format(ratio);
    $('#ratio-bar').style.setProperty('--w', ratio / maxRatio);
  }

  function renderIndicators(cycle) {
    document.querySelectorAll('.ind-chart i').forEach(bar => {
      const index = Number(bar.dataset.cycle);
      bar.classList.toggle('shown', index <= cycle.index);
      bar.classList.toggle('current', index === cycle.index);
    });
    document.querySelectorAll('.ind-value').forEach(cell => {
      const value = cycle.values?.[cell.dataset.indicator];
      cell.textContent = value === undefined ? '—' : percent(value);
      cell.className = 'ind-value' + (value === undefined ? '' : value >= 0 ? ' up' : ' down');
    });
  }

  function renderSignal(cycle) {
    const ruler = $('#ruler');
    const ready = cycle.q25 !== null && cycle.q25 !== undefined;
    ruler.classList.toggle('ready', ready);
    if (ready) {
      $('#zone-low').style.width = `${cycle.q25 * 100}%`;
      $('#zone-high').style.left = `${cycle.q75 * 100}%`;
      $('#zone-high').style.width = `${(1 - cycle.q75) * 100}%`;
    }
    $('#ghosts').innerHTML = cycles.slice(1, cycle.index).map(past => `<i style="left: ${past.SS * 100}%"></i>`).join('');
    const marker = $('#marker');
    if (cycle.SS === undefined) {
      marker.hidden = true;
      $('#ss-value').textContent = '—';
      $('#ruler-note').textContent = t('O escore compara o saldo dos indicadores com o tamanho da mudança, numa escala de 0 a 1.',
        'The score compares the indicators\' net balance with the size of the change, on a scale from 0 to 1.');
    } else {
      marker.hidden = false;
      marker.style.left = `${cycle.SS * 100}%`;
      marker.dataset.tone = tone(cycle.regime);
      $('#ss-value').textContent = score.format(cycle.SS);
      const done = Math.min(cycle.historyCount, minimum);
      const low = score.format(cycle.q25 ?? 0), high = score.format(cycle.q75 ?? 0);
      $('#ruler-note').innerHTML = ready
        ? t(`Faixa baixa até <b>${low}</b> · faixa alta a partir de <b>${high}</b>. Os pontos cinza são os ${units()} anteriores.`,
          `Low band up to <b>${low}</b> · high band from <b>${high}</b>. The gray dots are the prior ${units()}.`)
        : t(`Montando a régua: <b>${done} de ${minimum}</b> ${units()} anteriores.`, `Building the yardstick: <b>${done} of ${minimum}</b> prior ${units()}.`);
    }

    const tvBar = $('#tv-bar'), tau = $('#tau-mark');
    tvBar.style.setProperty('--w', cycle.TV === undefined ? 0 : cycle.TV / tvLimit);
    tvBar.classList.toggle('below', cycle.tau !== null && cycle.tau !== undefined && cycle.TV < cycle.tau);
    tau.hidden = cycle.tau === null || cycle.tau === undefined;
    if (!tau.hidden) tau.style.left = `${cycle.tau / tvLimit * 100}%`;
    $('#tv-value').textContent = cycle.TV === undefined ? '—' : `${decimal.format(cycle.TV * 100)}%`;
    $('#tv-note').textContent = cycle.TV === undefined
      ? t('A régua também define um piso. Abaixo dele, a mudança é pequena demais.', 'The yardstick also sets a floor. Below it, the change is too small.')
      : tau.hidden
        ? t('O piso de evidência aparece quando a régua estiver pronta.', 'The evidence floor appears once the yardstick is ready.')
        : t(`Piso do histórico (linha vermelha): ${decimal.format(cycle.tau * 100)}%.`, `Historical floor (red line): ${decimal.format(cycle.tau * 100)}%.`);
  }

  function renderRules(cycle) {
    const items = [...document.querySelectorAll('#rules li')];
    items.forEach(item => { item.className = ''; });
    if (!cycle.regime) return;
    const states = [];
    if (cycle.regime === 'HIST') states.push('stop');
    else {
      states.push('ok');
      if (cycle.regime === 'BE') states.push('stop');
      else {
        states.push('ok');
        if (cycle.regime === 'SM') states.push('stop');
        else states.push('ok', 'final');
      }
    }
    items.forEach((item, i) => later(() => { item.className = states[i] || 'skip'; }, 200 + i * 220));
  }

  function renderVerdict(cycle, delay, animate) {
    const verdict = $('#verdict');
    const apply = () => {
      verdict.dataset.tone = cycle.regime ? tone(cycle.regime) : 'neutro';
      $('#verdict-title').textContent = cycle.regime ? regimeName(cycle.regime) : waiting[0];
      $('#verdict-text').textContent = cycle.regime ? regimeCopy(cycle.regime, cycle.delta) : waiting[1];
      verdict.classList.remove('pop');
      if (!animate) return;
      void verdict.offsetWidth;
      verdict.classList.add('pop');
    };
    later(apply, delay);
  }

  function renderTimeline(cycle) {
    timelineButtons.forEach((button, i) => {
      const reached = i <= cycle.index;
      button.dataset.tone = reached && cycles[i].regime ? tone(cycles[i].regime) : reached ? 'inicio' : 'futuro';
      button.toggleAttribute('aria-current', i === cycle.index);
    });
  }

  function storyLabel(cycle, index) {
    const name = cycle.label ?? `${unit()} ${index}`;
    if (index === 0) return `${name} · ${t('Ponto de partida', 'Starting point')}`;
    const kind = cycle.delta > 0 ? t('Divisão', 'Split') : cycle.delta < 0 ? t('União', 'Merge') : t('Sem mudança na contagem', 'No change in count');
    return `${name} · ${kind} · ${cycles[index - 1].services.length} → ${cycle.services.length} ${t('serviços', 'services')}`;
  }

  function syncParams() {
    const first = key === Object.keys(scenarios)[0];
    const params = { cenario: first ? '' : key, ciclo: current ? String(current) : '' };
    setLanguageParams(params);
    const url = new URL(location.href);
    for (const [name, value] of Object.entries(params)) value ? url.searchParams.set(name, value) : url.searchParams.delete(name);
    history.replaceState(null, '', url);
  }

  function show(index, animate = true) {
    cancel();
    const cycle = cycles[index];
    const stepForward = animate && index === current + 1;
    current = index;

    $('#progress').textContent = t(`${unit()} ${index} de ${last}`, `${unit()} ${index} of ${last}`);
    $('#prev').disabled = index === 0;
    $('#next').disabled = index === last;
    $('#story-label').textContent = storyLabel(cycle, index);
    $('#story-title').textContent = cycle.title;
    $('#story-text').textContent = cycle.text;
    $('#service-count').textContent = cycle.services.length;
    renderTimeline(cycle);
    syncParams();

    // Uma divisão ou união primeiro destaca o serviço envolvido, depois reorganiza o mapa.
    if (stepForward && cycle.change && !reduceMotion) {
      document.querySelectorAll('#services li').forEach(el => el.classList.toggle('source', cycle.change.from.includes(el.dataset.name)));
      later(() => renderServices(cycle, true), 550);
    } else {
      renderServices(cycle, stepForward);
    }
    later(() => renderTeam(cycle), stepForward ? 700 : 0);
    later(() => renderIndicators(cycle), stepForward ? 900 : 0);
    later(() => renderSignal(cycle), stepForward ? 1300 : 0);
    later(() => renderRules(cycle), stepForward ? 1500 : 0);
    renderVerdict(cycle, stepForward ? 2500 : 0, stepForward);
  }

  function choose(value, index = 0) {
    cancel();
    key = value;
    cycles = scenarios[key].cycles;
    last = cycles.length - 1;
    current = 0;
    choices.forEach(choice => { choice.checked = choice.value === key; });
    buildStage();
    show(Math.min(Math.max(index, 0), last), false);
  }

  function setPlaying(playing) {
    clearInterval(timer);
    timer = null;
    $('#play').setAttribute('aria-pressed', String(playing));
    $('#play-label').textContent = playing ? t('Pausar', 'Pause') : current === last ? t('Reproduzir de novo', 'Play again') : t('Reproduzir', 'Play');
    if (!playing) return;
    if (current === last) show(0, false);
    const tick = () => {
      if (current >= last) { setPlaying(false); return; }
      show(current + 1);
    };
    later(tick, 400);
    timer = setInterval(tick, reduceMotion ? 3000 : 4600);
  }

  choices.forEach(choice => choice.addEventListener('change', () => {
    setPlaying(false);
    choose(choice.value);
    $('#scenario-status').textContent = `${scenarios[key].kind} · ${scenarios[key].label}. ${cycles[0].title}`;
  }));
  $('#play').addEventListener('click', () => setPlaying(!timer));
  $('#prev').addEventListener('click', () => { setPlaying(false); show(Math.max(0, current - 1), false); });
  $('#next').addEventListener('click', () => { setPlaying(false); show(Math.min(last, current + 1)); });
  document.addEventListener('keydown', event => {
    if (event.target.closest('input, select, textarea')) return;
    if (event.key === 'ArrowRight' && current < last) { setPlaying(false); show(current + 1); }
    if (event.key === 'ArrowLeft' && current > 0) { setPlaying(false); show(current - 1, false); }
  });

  // No webbook, a animação roda num iframe: Esc pede ao webbook para fechar a janela.
  if (document.documentElement.classList.contains('embed')) {
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') window.parent.postMessage({ type: 'granulify-simulacao', action: 'close' }, '*');
    });
  }

  const params = new URLSearchParams(location.search);
  const requested = Number(params.get('ciclo'));
  choose(params.get('cenario') in scenarios ? params.get('cenario') : key, Number.isInteger(requested) ? requested : 0);
  document.documentElement.classList.add('js');
})();
