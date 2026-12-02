'use strict';

const language = document.documentElement.lang === 'en' ? 'en' : 'pt-BR';
const translations = window.WEBBOOK_STRINGS || {};
// O contexto separa textos iguais em português que têm traduções diferentes ("contexto|texto").
function translate(message, values = {}, context) {
  const text = (context && translations[`${context}|${message}`]) ?? translations[message] ?? message;
  return text.replace(/\{(\w+)\}/g, (token, key) => values[key] ?? token);
}

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
const normalize = (value) => value.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
const tidy = (value) => value.replace(/\s+/g, ' ').trim();
const dataTableSelector = 'table.tabular, table.longtable';

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function illustrationIndex() {
  const index = { tabelas: {}, figuras: {} };
  const captions = $$('#book-chapters figcaption, #book-chapters caption, #book-chapters table.longtable .multicolumn');
  for (const caption of captions) {
    const match = /^(Tabela|Figura|Table|Figure)\s+(\d+(?:\.\d+)*)\s*[:–—-]\s*(.+)$/.exec(tidy(caption.textContent));
    if (!match) continue;
    const [, kind, number, title] = match;
    const category = kind === 'Tabela' || kind === 'Table' ? 'tabelas' : 'figuras';
    if (index[category][number]) continue;
    const target = caption.closest('figure, table');
    if (!target.id) target.id = `indice-${kind.toLowerCase()}-${number}`;
    index[category][number] = {
      titulo: `${kind} ${number}`,
      nome: title,
      href: '#' + target.id
    };
  }
  return index;
}

function tableForDestination(destination) {
  if (!destination) return;
  const table = destination.closest(dataTableSelector);
  if (table) return table;
  const container = destination.closest('.table, figure') || (destination.matches('a[id]:not([href])')
    ? (destination.closest('p') || destination).nextElementSibling : null);
  return container?.matches(dataTableSelector) ? container : container?.querySelector(dataTableSelector);
}

function guideTable(section) {
  return tableForDestination(document.getElementById(INDICE_TESE.guideSections[section]));
}

function guideTableRows(section, pattern) {
  const rows = new Map();
  for (const row of guideTable(section)?.rows || []) {
    const [code, ...cells] = [...row.cells].map((cell) => tidy(cell.textContent));
    if (pattern.test(code)) rows.set(code, { id: row.id, cells });
  }
  return rows;
}

const codes = Object.fromEntries(Object.entries(GUIA_TESE.codigos).flatMap(([group, { secao, itens, linhas, matrizes, trilhas, escopo }]) => {
  const anchor = INDICE_TESE.guideSections[secao];
  if (trilhas) {
    const pattern = /^A\d+$/;
    const teams = Object.entries(trilhas).map(([team, section]) => [team, guideTableRows(section, pattern), INDICE_TESE.guideSections[section]]);
    return [...guideTableRows(secao, pattern)].map(([code, { cells: [name, comparison] }]) => [code, {
      titulo: code, code, group, nome: name.replace(/\.$/, ''), anchor,
      evidencias: {
        comparison,
        teams: teams.flatMap(([team, rows, tableAnchor]) => {
          const row = rows.get(code);
          if (!row) return [];
          const [, evidence, , limit] = row.cells;
          return [{ team, evidence, limit, anchor: row.id || tableAnchor }];
        })
      }
    }]);
  }
  if (linhas) {
    const references = Object.entries(matrizes || {}).map(([label, section]) => [label, guideTableRows(section, linhas)]);
    return [...guideTableRows(secao, linhas)].map(([code, { id, cells: [nome] }]) => [code, {
      titulo: code, code, group, nome, anchor: id || anchor,
      fontes: references.flatMap(([label, rows]) => {
        const row = rows.get(code);
        return row?.id ? [[label, row.id]] : [];
      })
    }]);
  }
  return Object.entries(itens).map(([code, [nome, resumo, nota]]) => [
    escopo ? `${escopo}:${code}` : code,
    { titulo: code, code, group, nome, resumo, nota, anchor }
  ]);
}));
const codeLabels = new Map();
for (const { code } of Object.values(codes)) codeLabels.set(code.toUpperCase(), (codeLabels.get(code.toUpperCase()) || 0) + 1);
const codeAliases = Object.fromEntries(Object.keys(codes).filter((key) => /^M0[1-9]$/.test(key))
  .map((key) => ['M' + key.at(-1), key]));

const entries = {
  siglas: {
    ...Object.fromEntries([...new Set([...Object.keys(INDICE_TESE.acronyms), ...Object.keys(GUIA_TESE.siglas)])].map((key) => [
      key, { titulo: key, nome: INDICE_TESE.acronyms[key], ...GUIA_TESE.siglas[key] }
    ])),
    ...Object.fromEntries(Object.entries(GUIA_TESE.casos).map(([key, entry]) => [
      key, { titulo: key, ...entry, anchor: INDICE_TESE.caseSections[entry.secao] }
    ])),
    ...codes
  },
  formulas: Object.fromEntries(Object.entries(INDICE_TESE.equations).map(([key, data]) => [
    key, { ...data, ...GUIA_TESE.formulas[key] }
  ])),
  conceitos: GUIA_TESE.conceitos,
  ...illustrationIndex()
};
const formulaByAnchor = new Map(Object.entries(entries.formulas).map(([key, value]) => [value.anchor, key]));
const formulaBySymbol = {
  'Nᵢ': 'eq:fund-contagem', Ni: 'eq:fund-contagem', 'ΔNi': 'eq:fund-contagem',
  'τzero': 'eq:fund-variacao-bruta', cclip: 'eq:fund-clip',
  NBi: 'eq:fund-nb', TVi: 'eq:fund-tv', SSi: 'eq:fund-ss',
  'τtv': 'eq:fund-ss', ceff: 'eq:fund-ss', Wi: 'eq:met-janela', '|Wi|': 'eq:met-janela',
  W10: 'eq:met-janela', '|W10|': 'eq:met-janela',
  'PI2,J': 'eq:fund-perfil-indicador', 'PI3,J': 'eq:fund-perfil-indicador',
  'NB~I2,J': 'eq:fund-perfil-indicador', 'TV~I2,J': 'eq:fund-perfil-indicador', 'TV~I3,J': 'eq:fund-perfil-indicador',
  'NBI3,jun': 'eq:fund-indicador-nb-tv', 'NBI3,jul': 'eq:fund-indicador-nb-tv',
  'TVI3,jun': 'eq:fund-indicador-nb-tv', 'TVI3,jul': 'eq:fund-indicador-nb-tv',
  nmin: 'eq:met-janela', 'τi': 'eq:met-piso',
  Q25: 'eq:met-piso', Q75: 'eq:met-quantis',
  q25: 'eq:met-quantis', q75: 'eq:met-quantis', 'q25,i': 'eq:met-quantis', 'q75,i': 'eq:met-quantis'
};
const qualisTable = guideTable('tab:intro-producao');
const triangulationTables = new Set(['tab:res-triangulacao-itens-t1', 'tab:res-triangulacao-itens-t2'].map(guideTable));
const workspace = $('.workspace');
const languageLink = $('#switch-language');
const alternateEdition = languageLink?.getAttribute('href');
const reader = $('#leitura');
const skipLink = $('.skip-link');
const readingProgress = $('.reading-progress');
const bookChapters = $('#book-chapters');
const chapters = $$('#book-chapters > .chapter');
const chaptersById = new Map(chapters.map((article) => [article.id, article]));
const lineNumbers = $('#line-numbers');
const lineAnnotations = $('#line-comments');
const lineToggle = $('#toggle-lines');
const readingMarker = $('#reading-marker');
const readingMarkStatus = $('#reading-mark-status');
const resumeReading = $('#resume-reading');
const lineBlockSelector = 'p, li, h2, h3, h4, h5, .thebibliography dd';
const storagePrefix = language === 'en' ? 'granulify-webbook:en:' : 'granulify-webbook:';
const readingMarkKey = storagePrefix + 'reading-mark';
const annotationKeyPrefix = storagePrefix + 'annotation:';
const annotationHashPrefix = 'trecho:';
const annotationExportVersion = 1;
const highlightColors = ['yellow', 'green', 'blue', 'pink'];
const reviewPage = $('#anotacoes');
const reviewLink = $('#open-review');
const reviewCopy = $('#copy-review');
const reviewDownload = $('#download-review');
const reviewImport = $('#import-review');
const reviewFile = $('#import-review-file');
const reviewCount = $('#review-count');
const reviewList = $('#review-list');
const reviewEmpty = $('#review-empty');
const reviewFeedback = $('#review-feedback');
const reviewFallback = $('#review-fallback');
const quotePopup = $('#quote-popup');
const quoteTitle = $('#quote-title');
const quoteContext = $('#quote-context');
const quotePreview = $('#quote-preview');
const quoteCopy = $('#copy-quote');
const quoteFeedback = $('#quote-feedback');
const quoteFallback = $('#quote-fallback');
const quoteHighlight = $('#toggle-highlight');
const quoteHighlightColors = $('#quote-highlight-colors');
const quoteColorButtons = $$('button[data-highlight-color]', quoteHighlightColors);
const quoteCommentToggle = $('#open-quote-comment');
const quoteCommentForm = $('#quote-comment-form');
const quoteComment = $('#quote-comment');
const quoteCommentRemove = $('#remove-quote-comment');
const quoteAnnotationPicker = $('#quote-comment-picker');
const quoteAnnotations = $('#quote-comments');
const links = $$('#navigation .chapter-link');
const panels = { contents: $('#contents'), guide: $('#guide') };
const drawerButtons = { contents: $('#open-contents'), guide: $('#open-guide') };
const detail = $('#guide-detail');
const entryPopup = $('#entry-popup');
const filter = $('#guide-filter');
const searchDialog = $('#search-dialog');
const searchButton = $('#open-search');
const searchInput = $('#search-input');
const themeDialog = $('#theme-dialog');
const figurePreview = $('#figure-preview');
const figurePreviewStage = $('#figure-preview-stage');
const figurePreviewControls = $('#figure-preview-playback');
const figurePreviewSource = $('#figure-preview-source');
const tutorialButton = $('#open-tutorial');
const tutorialDialog = $('#tutorial-dialog');
const tutorialSteps = $$('.tutorial-step', tutorialDialog);
const tutorialProgress = $('#tutorial-progress');
const tutorialBack = $('#tutorial-back');
const tutorialNext = $('#tutorial-next');
const tutorialSeenKey = storagePrefix + 'tutorial-seen';
const guideList = $('#guide-list');
const guideTabs = $$('.guide-tabs button');
const narrowContents = window.matchMedia('(max-width: 760px)');
const glossaryPriority = ['GSM', 'GCS', 'NB', 'TV', 'SS', 'CNS'];
const culture = new Intl.NumberFormat(language, { maximumFractionDigits: 3 });
let chapter;
let category = 'siglas';
let contentsCollapsed = false;
let linesVisible = !lineNumbers.hidden;
let lineNumbersFrame = 0;
let numberedLines = [];
let readingMark = loadReadingMark();
const annotations = loadAnnotations() || [];
const sessionAnnotationKeys = new Set();
let annotationRanges = new Map();
let reviewText = '';
let reviewAnnotations = [];
let annotationButtons = new Map();
let activeQuote;
let entryAnchor;
let quoteTimer = 0;
let selectingWithMouse = false;
let openDrawer;
let focusBeforeDrawer;
let searchIndex;
let scrollQueued = false;
let tutorialStep = 0;
let figurePreviewOpener;
let pauseFigurePreview;

const searchEntries = Object.entries(entries).flatMap(([type, values]) =>
  Object.entries(values).map(([key, entry]) => ({
    type, key, entry,
    text: normalize([entry.titulo, entry.nome, entry.resumo, entry.group, entry.evidencias?.comparison,
      ...(entry.evidencias?.teams.flatMap(({ team, evidence }) => [team, evidence]) || []),
      ...(entry.simbolos?.flatMap(([symbol]) => [symbol, symbol.normalize('NFKC')]) || []),
      ...(type === 'formulas' ? Object.keys(formulaBySymbol).filter((symbol) => formulaBySymbol[symbol] === key) : []),
      entry.number ? `${translate('equação')} ${entry.number} ${translate('fórmula')} ${entry.number}` : ''].filter(Boolean).join(' '))
  }))
);

function updateContentsLayout() {
  const collapsed = !narrowContents.matches && contentsCollapsed;
  const expanded = narrowContents.matches ? openDrawer === 'contents' : !collapsed;
  workspace.classList.toggle('contents-collapsed', collapsed);
  drawerButtons.contents.setAttribute('aria-expanded', String(expanded));
  drawerButtons.contents.title = expanded ? translate('Recolher sumário') : translate('Mostrar sumário');
}

function setDrawer(name, { restore = true, focus = true } = {}) {
  if (openDrawer === name) return;
  if (name) {
    closeQuote();
    closeEntryPopup({ restore: false });
  }
  if (!openDrawer && name) focusBeforeDrawer = document.activeElement;
  const previous = openDrawer;
  openDrawer = name;
  for (const [key, panel] of Object.entries(panels)) {
    panel.classList.toggle('drawer-open', key === name);
  }
  drawerButtons.guide.setAttribute('aria-expanded', String(name === 'guide'));
  updateContentsLayout();
  $('#drawer-backdrop').hidden = !name;
  document.body.classList.toggle('drawer-visible', Boolean(name));
  if (name && focus) $('[data-close]', panels[name]).focus();
  if (!name && previous && restore && focusBeforeDrawer?.getClientRects().length) {
    focusBeforeDrawer.focus({ preventScroll: true });
  }
}

function relatedButton(key, label, type = 'formulas') {
  const button = element('button', 'related-link', label);
  button.type = 'button';
  button.dataset.category = type;
  button.dataset.entry = key;
  return button;
}

function guideIcon(type) {
  const icon = element('span', 'guide-icon');
  icon.dataset.icon = type;
  icon.setAttribute('aria-hidden', 'true');
  return icon;
}

function guideItem({ type, key, entry }) {
  const item = element(entry.href ? 'a' : 'button', 'guide-item');
  if (entry.href) {
    item.href = entry.href;
    item.classList.add('guide-index-link');
    if (type === 'tabelas') markTablePreview(item);
  } else {
    item.type = 'button';
    item.dataset.category = type;
    item.dataset.entry = key;
  }
  if (type === 'conceitos') {
    item.append(guideIcon(type));
  } else {
    const identifier = entry.href ? entry.titulo : (entry.number ?? entry.code ?? key);
    item.append(element('span', 'entry-icon', String(identifier)));
  }
  const text = element('span', 'entry-label');
  if (entry.nome) text.append(element('span', 'entry-definition', entry.nome));
  else text.append(element('strong', '', entry.titulo));
  if (entry.code && codeLabels.get(entry.code.toUpperCase()) > 1) {
    text.append(element('span', 'entry-context', entry.group));
  }
  item.append(text);
  return item;
}

function guideGroup(title, type, items) {
  const group = element('details', 'guide-group');
  const summary = element('summary');
  summary.append(guideIcon(type), title);
  group.append(summary, ...items);
  return group;
}

function showList() {
  const query = normalize(tidy(filter.value));
  const code = codeAliases[query.toUpperCase()] || query.toUpperCase();
  const exactCode = category === 'siglas' && codeLabels.has(code);
  const terms = query.split(' ');
  const choices = searchEntries.filter((item) =>
    item.type === category && (exactCode ? item.entry.code?.toUpperCase() === code : terms.every((term) => item.text.includes(term))));
  guideList.replaceChildren();
  if (query) {
    const title = `${choices.length} ${choices.length === 1 ? translate('resultado') : translate('resultados')}`;
    guideList.append(element('h3', 'list-heading', title), ...choices.map(guideItem));
    if (!choices.length) guideList.append(element('p', 'empty', translate('Nenhuma entrada encontrada.')));
    return;
  }
  if (category !== 'siglas') {
    const title = {
      formulas: translate('Equações numeradas'), conceitos: translate('Conceitos da pesquisa'),
      tabelas: translate('Tabelas da tese'), figuras: translate('Figuras da tese')
    }[category];
    guideList.append(guideGroup(translate(title), category, choices.map(guideItem)));
    return;
  }
  const cases = choices.filter(({ entry }) => entry.secao);
  const researchCodes = Object.keys(GUIA_TESE.codigos).flatMap((group) => {
    const items = choices.filter(({ entry }) => entry.group === group);
    return items.length ? [element('h3', 'list-heading', group), ...items.map(guideItem)] : [];
  });
  const priority = (key) => glossaryPriority.indexOf(key) + 1 || 99;
  const acronyms = choices.filter(({ entry }) => !entry.secao && !entry.group)
    .sort((a, b) => priority(a.key) - priority(b.key) || a.key.localeCompare(b.key, language));
  guideList.append(
    guideGroup(translate('Casos e produtos'), 'casos', cases.map(guideItem)),
    guideGroup(translate('Códigos da pesquisa'), 'codigos', researchCodes),
    guideGroup(translate('Siglas da tese'), 'siglas', acronyms.map(guideItem))
  );
}

function chooseCategory(type) {
  category = type;
  filter.value = '';
  filter.placeholder = translate({
    siglas: translate('Filtrar siglas, casos e códigos…'),
    formulas: translate('Filtrar fórmulas…'),
    conceitos: translate('Filtrar conceitos…'),
    tabelas: translate('Filtrar tabelas…'),
    figuras: translate('Filtrar figuras…')
  }[category]);
  guideTabs.forEach((button) =>
    button.setAttribute('aria-pressed', String(button.dataset.category === category)));
  detail.hidden = true;
  guideList.hidden = false;
  showList();
}

function addSimulator(card) {
  const form = element('form', 'simulator');
  form.innerHTML = `
    <h4>${translate('Experimente o cálculo')}</h4>
    <p>${translate('Parâmetros da tese. Proteção de 0,001 e limite de 0,99.')}</p>
    <div class="sim-fields">
      <label>NB <input name="nb" type="number" step="0.001" value="0.10" inputmode="decimal"></label>
      <label>TV <input name="tv" type="number" min="0" step="0.001" value="0.40" inputmode="decimal"></label>
    </div>
    <output class="sim-output" aria-live="polite"></output>`;
  const output = $('output', form);
  const update = () => {
    const nb = form.elements.nb.valueAsNumber;
    const tv = form.elements.tv.valueAsNumber;
    if (!Number.isFinite(nb) || !Number.isFinite(tv) || tv < 0 || Math.abs(nb) > tv) {
      output.textContent = translate('Informe TV ≥ 0 e NB entre −TV e +TV.');
      return;
    }
    const protectedValue = tv < 0.001;
    const ratio = protectedValue ? 0 : Math.max(-0.99, Math.min(0.99, nb / tv));
    const score = (ratio + 1) / 2;
    output.textContent = `SS = ${culture.format(score)}${protectedValue ? translate(' · proteção numérica') : ''}`;
  };
  form.addEventListener('input', update);
  form.addEventListener('submit', (event) => event.preventDefault());
  update();
  card.append(form);
}

function closeEntryPopup({ restore = true } = {}) {
  if (!entryAnchor) return;
  const anchor = entryAnchor;
  entryAnchor = undefined;
  entryPopup.hidden = true;
  if (anchor.hasAttribute('aria-expanded')) anchor.setAttribute('aria-expanded', 'false');
  if (restore && anchor.getClientRects().length) anchor.focus({ preventScroll: true });
}

function positionEntryPopup() {
  if (!entryAnchor) return;
  const margin = 12;
  const gap = 8;
  const { clientWidth: width, clientHeight: height } = document.documentElement;
  const toolbarBottom = $('.masthead').getBoundingClientRect().bottom;
  const topEdge = toolbarBottom + margin;
  const bottomEdge = height - margin;
  const rect = entryAnchor.getBoundingClientRect();
  if (!rect.width || (entryAnchor !== searchButton && rect.bottom <= toolbarBottom) || rect.top >= height) {
    closeEntryPopup({ restore: false });
    return;
  }

  entryPopup.style.maxHeight = `${Math.max(0, bottomEdge - topEdge)}px`;
  const naturalHeight = entryPopup.offsetHeight;
  const above = rect.top - gap - topEdge;
  const below = bottomEdge - rect.bottom - gap;
  const placeAbove = above >= naturalHeight || above >= below;
  const available = placeAbove ? above : below;
  if (available >= 160 && available < naturalHeight) entryPopup.style.maxHeight = `${available}px`;

  const popupHeight = entryPopup.offsetHeight;
  const popupWidth = entryPopup.offsetWidth;
  const top = placeAbove ? rect.top - gap - popupHeight : rect.bottom + gap;
  const left = rect.left + (rect.width - popupWidth) / 2;
  entryPopup.style.top = `${Math.max(topEdge, Math.min(top, bottomEdge - popupHeight))}px`;
  entryPopup.style.left = `${Math.max(margin, Math.min(left, width - popupWidth - margin))}px`;
}

function definitionLink(label, anchor) {
  const link = element('a', 'definition-source', label);
  link.href = '#' + anchor;
  if (markTablePreview(link)) return link;
  link.addEventListener('click', (event) => {
    event.preventDefault();
    closeEntryPopup({ restore: false });
    setDrawer(undefined, { restore: false });
    goTo(anchor);
  });
  return link;
}

function showEntry(type, key, anchor) {
  const entry = entries[type]?.[key];
  if (!entry) return;
  if (!anchor && category !== type) chooseCategory(type);
  const card = element('section', 'definition-card');
  const labels = { formulas: translate('Equação {number}', { number: entry.number }), siglas: translate('Sigla'), conceitos: translate('Conceito') };
  const label = entry.tipo || entry.group || labels[type];
  const cardTop = element('div', 'definition-top');
  const close = element('button', 'definition-close', '×');
  close.type = 'button';
  close.setAttribute('aria-label', anchor ? translate('Fechar explicação') : translate('Voltar à lista do guia'));
  close.addEventListener('click', () => {
    if (anchor) {
      closeEntryPopup();
      return;
    }
    detail.hidden = true;
    guideList.hidden = false;
    filter.focus({ preventScroll: true });
  });
  cardTop.append(element('p', 'definition-kicker', label), close);
  const title = element('h3', '', entry.titulo);
  if (anchor) title.id = 'entry-popup-title';
  card.append(cardTop, title);
  if (entry.nome) card.append(element('p', 'definition-name', entry.nome));
  if (entry.resumo) card.append(element('p', 'definition-summary', entry.resumo));
  if (entry.evidencias) {
    const { comparison, teams } = entry.evidencias;
    card.append(element('h4', '', translate('Evidências da triangulação')), element('p', 'definition-summary', comparison));
    for (const { team, evidence, limit, anchor } of teams) {
      const trail = element('section', 'definition-trail');
      trail.append(element('h4', '', team), element('p', 'definition-summary', evidence),
        element('p', 'definition-note', limit), definitionLink(translate('Ver item na trilha de {team}', { team }), anchor));
      card.append(trail);
    }
  }
  if (entry.passos) {
    const list = element('ol', 'formula-steps');
    for (const step of entry.passos) list.append(element('li', '', step));
    card.append(element('h4', '', translate('Passo a passo')), list);
  }
  if (entry.exemplo) {
    const example = element('div', 'worked-example');
    example.append(element('h4', '', translate('Exemplo simples')), element('p', '', entry.exemplo));
    card.append(example);
  }
  if (entry.simulador) addSimulator(card);
  if (entry.simbolos) {
    const symbols = element('details', 'symbols');
    symbols.append(element('summary', '', translate('O que significam os símbolos')));
    const list = element('dl');
    for (const [symbol, meaning] of entry.simbolos) {
      list.append(element('dt', '', symbol), element('dd', '', meaning));
    }
    symbols.append(list);
    card.append(symbols);
  }
  if (entry.nota) card.append(element('p', 'definition-note', entry.nota));
  const relatedKeys = entry.casosRelacionados || entry.relacoes;
  const relatedType = entry.casosRelacionados ? 'siglas' : 'formulas';
  if (relatedKeys) {
    const related = element('div', 'related');
    related.append(element('h4', '', relatedType === 'siglas' ? translate('Equipes e produtos relacionados') : translate('Fórmulas relacionadas')));
    for (const id of relatedKeys) {
      const item = entries[relatedType][id];
      if (item) related.append(relatedButton(id, item.titulo, relatedType));
    }
    card.append(related);
  }
  if (entry.fontes?.length) {
    const sources = element('div', 'definition-references');
    for (const [label, anchor] of entry.fontes) sources.append(definitionLink(label, anchor));
    card.append(sources);
  }
  if (entry.anchor) card.append(definitionLink(translate('Localizar no texto'), entry.anchor));
  if (anchor) {
    closeEntryPopup({ restore: false });
    closeQuote();
    entryAnchor = anchor;
    if (anchor.hasAttribute('aria-expanded')) anchor.setAttribute('aria-expanded', 'true');
    entryPopup.replaceChildren(card);
    entryPopup.hidden = false;
    entryPopup.scrollTop = 0;
    positionEntryPopup();
    if (!entryPopup.hidden) close.focus({ preventScroll: true });
    return;
  }
  detail.replaceChildren(card);
  detail.hidden = false;
  guideList.hidden = true;
  panels.guide.scrollTop = 0;
  close.focus({ preventScroll: true });
}

function escapePattern(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

const termPatterns = [
  ['siglas', [...new Set(Object.entries(entries.siglas).map(([key, entry]) => entry.code ?? key)), ...Object.keys(codeAliases)], 'gu'],
  ['conceitos', Object.keys(entries.conceitos).filter((key) => key !== 'regime'), 'giu']
].map(([type, keys, flags]) => [type, new RegExp(
  '(^|[^\\p{L}\\p{N}_])(' + keys.sort((a, b) => b.length - a.length)
    .map((key) => escapePattern(key).replaceAll(' ', '\\s+')).join('|') +
    ')(?![\\p{L}\\p{N}_])', flags
)]);

const blockAChapters = new Set(['capitulo-6', 'capitulo-7', 'capitulo-8', 'capitulo-9', 'apendice-d']);

function termEntryKey(article, node, type, label) {
  if (type === 'conceitos') return label.toLocaleLowerCase(language);
  const code = codeAliases[label] || label;
  const classificationKey = `triangulacao:${code}`;
  if (Object.hasOwn(codes, classificationKey)) {
    if (article.id !== 'apendice-d') return null;
    const cell = node.parentElement.closest('td');
    if (cell?.cellIndex !== 3 || !triangulationTables.has(cell.closest('table'))) return null;
    const rowLabel = tidy(cell.textContent).split(' (', 1)[0];
    const rowKey = `triangulacao:${rowLabel}`;
    return Object.hasOwn(codes, rowKey) ? rowKey : classificationKey;
  }
  const qualisKey = `qualis:${code}`;
  if (Object.hasOwn(codes, qualisKey) && node.parentElement.closest('table') === qualisTable) return qualisKey;
  if (codes[code]?.evidencias && !blockAChapters.has(article.id)) return null;
  const formKey = `formulario:${code}`;
  if (!Object.hasOwn(codes, formKey)) return code;
  const block = node.parentElement.closest('p, td, th, li');
  const context = normalize(tidy(block?.textContent || ''));
  if (article.id === 'capitulo-7' || context.includes(`${code.toLowerCase()} do questionario`) ||
      (language === 'en' && context.includes('questionnaire'))) return formKey;
  if (Object.hasOwn(codes, code) &&
      (article.id === 'capitulo-3' || context.includes('criterios') || context.includes('mapeamento') || context.includes('criteria') || context.includes('mapping'))) return code;
  return null;
}

function markText(root, type, pattern) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement.closest('a, button, math, pre, .chapter-badge, .formula-actions')
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }
  });
  const textNodes = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    pattern.lastIndex = 0;
    if (pattern.test(node.data)) textNodes.push(node);
  }
  for (const node of textNodes) {
    const fragment = document.createDocumentFragment();
    let offset = 0;
    for (const match of node.data.matchAll(new RegExp(pattern.source, pattern.flags))) {
      const [, prefix, term] = match;
      const label = tidy(term);
      const key = termEntryKey(root, node, type, label);
      if (!key) continue;
      const start = match.index + prefix.length;
      fragment.append(node.data.slice(offset, start));
      const button = element('button', 'term term-' + type, term);
      button.type = 'button';
      button.dataset.category = type;
      button.dataset.entry = key;
      const context = codeLabels.get(label.toUpperCase()) > 1 ? ' — ' + entries[type][key].group : '';
      button.setAttribute('aria-label', translate('Consultar {label}{context} no guia', { label, context }));
      fragment.append(button);
      offset = start + term.length;
    }
    if (!offset) continue;
    fragment.append(node.data.slice(offset));
    node.replaceWith(fragment);
  }
}

function formatTable(table) {
  let figure = table.closest('figure');
  let caption = table.caption || figure?.querySelector('figcaption');
  const titleRow = table.matches('.longtable') ? table.rows[0] : null;
  const title = titleRow && $('.multicolumn', titleRow);
  if (title && /^(?:Tabela|Table)\s+\d+/.test(tidy(title.textContent))) {
    const container = table.parentElement;
    const source = container.nextElementSibling;
    figure = element('figure');
    caption = element('figcaption', 'caption', tidy(title.textContent));
    container.before(figure);
    figure.append(caption, container);
    titleRow.hidden = true;
    if (source && /^(?:Fonte|Source):\s/.test(tidy(source.textContent))) source.classList.add('table-source');
  }
  figure?.classList.add('table-figure');

  for (const row of table.rows) {
    // TeX4ht materializa os filetes e os espaços de paginação como linhas vazias.
    if (!tidy(row.textContent) && !row.querySelector('img, svg, math, input, [href]')) row.hidden = true;
  }
  const [firstRow, secondRow] = [...table.rows].filter((row) => !row.hidden);
  const firstCells = firstRow ? [...firstRow.cells] : [];
  const columns = firstCells.reduce((total, cell) => total + cell.colSpan, 0);
  if (!table.tHead && firstRow) {
    const header = table.createTHead();
    const headerRows = secondRow && firstCells.some((cell) => cell.colSpan > 1)
      ? [firstRow, secondRow] : [firstRow];
    for (const row of headerRows) {
      for (const cell of [...row.cells]) {
        const heading = element('th');
        for (const { name, value } of cell.attributes) heading.setAttribute(name, value);
        if (cell.colSpan === 1) heading.scope = 'col';
        heading.append(...cell.childNodes);
        cell.replaceWith(heading);
      }
      header.append(row);
    }
  }

  const scroll = element('div', 'table-scroll');
  scroll.dataset.columns = String(columns);
  scroll.tabIndex = -1;
  scroll.setAttribute('role', 'region');
  if (caption) {
    caption.id ||= `${table.id}-caption`;
    table.setAttribute('aria-labelledby', caption.id);
    scroll.setAttribute('aria-labelledby', caption.id);
  } else {
    scroll.setAttribute('aria-label', translate('Tabela com rolagem horizontal'));
  }
  const hint = element('p', 'table-scroll-hint', translate('Role na horizontal para ver todas as colunas.'));
  hint.hidden = true;
  table.before(hint, scroll);
  scroll.append(table);
}

function updateTableOverflow() {
  const previewScroll = $('.table-scroll', figurePreviewStage);
  if (previewScroll) previewScroll.previousElementSibling.hidden = previewScroll.scrollWidth <= previewScroll.clientWidth + 1;
  if (!chapter) return;
  for (const scroll of $$('.table-scroll', chapter)) {
    const overflowing = scroll.scrollWidth > scroll.clientWidth + 1;
    scroll.previousElementSibling.hidden = !overflowing;
    scroll.tabIndex = overflowing ? 0 : -1;
  }
}

function linkedDestination(link) {
  const href = link.getAttribute('href');
  if (!href?.startsWith('#')) return;
  try { return document.getElementById(decodeURIComponent(href.slice(1))); } catch { return; }
}

function linkedFigure(link) {
  if (link.classList.contains('figure-image')) return link.closest('figure');
  const figure = linkedDestination(link)?.closest('figure');
  if (figure?.querySelector('img')) return figure;
}

function markTablePreview(link) {
  if (!tableForDestination(linkedDestination(link))) return false;
  link.setAttribute('aria-haspopup', 'dialog');
  link.setAttribute('aria-controls', figurePreview.id);
  return true;
}

function equationForDestination(destination) {
  const key = destination && formulaByAnchor.get(destination.id);
  const math = key && destination.closest('math[display="block"]');
  if (!math) return;
  return { key, block: math.closest('table.equation, table.equation-star') || math };
}

function markEquationPreview(link) {
  if (!equationForDestination(linkedDestination(link))) return false;
  link.setAttribute('aria-haspopup', 'dialog');
  link.setAttribute('aria-controls', figurePreview.id);
  return true;
}

function preparePreview(title, caption, target, mode) {
  closeQuote();
  window.WEBBOOK_FIGURE_PLAYBACK?.pause();
  pauseFigurePreview = undefined;
  figurePreview.classList.toggle('table-preview', mode === 'table');
  figurePreview.classList.toggle('equation-preview', mode === 'equation');
  figurePreview.classList.toggle('simulation-preview', mode === 'simulation');
  $('#figure-preview-title').textContent = title;
  $('#figure-preview-caption').textContent = caption;
  figurePreviewSource.hash = target;
  figurePreviewControls.replaceChildren();
}

function showPreview(opener) {
  if (figurePreview.open) {
    $('#close-figure-preview').focus({ preventScroll: true });
  } else {
    figurePreviewOpener = opener;
    figurePreview.showModal();
  }
  figurePreview.scrollTop = 0;
}

function openFigurePreview(figure, opener) {
  const original = $('img', figure);
  const caption = $('figcaption', figure);
  const captionText = tidy(caption?.textContent || '');
  const captionNumber = tidy($('.id', caption || figure)?.textContent || '');
  const title = captionNumber.replace(/[:–—-]$/, '') || translate('Prévia da figura');
  const target = $('a[id]', figure)?.id || figure.id;

  closeEntryPopup({ restore: false });
  preparePreview(title, captionText.slice(captionNumber.length).trim(), target, 'figure');

  const artwork = element('div', 'figure-preview-artwork');
  const image = element('img');
  image.alt = captionText || title;
  const fitArtwork = ({ naturalWidth, naturalHeight }) => {
    if (naturalWidth && naturalHeight) artwork.style.setProperty('--figure-ratio', naturalWidth / naturalHeight);
  };
  fitArtwork(original);
  image.addEventListener('load', () => fitArtwork(image), { once: true });
  image.addEventListener('error', () => {
    if (!figurePreviewStage.contains(artwork)) return;
    pauseFigurePreview?.();
    figurePreviewControls.replaceChildren();
    const message = element('p', 'figure-preview-message', translate('Não foi possível carregar a figura.'));
    message.setAttribute('role', 'status');
    figurePreviewStage.replaceChildren(message);
  }, { once: true });
  image.src = original.currentSrc || original.src;
  artwork.append(image);
  figurePreviewStage.replaceChildren(artwork);
  pauseFigurePreview = window.WEBBOOK_FIGURE_PLAYBACK?.attach(artwork, image, {
    language, translate, element, controls: figurePreviewControls
  });
  showPreview(opener);
}

// A prévia é uma cópia: os ids recebem prefixo para não duplicar os do capítulo.
function clonePreview(node) {
  const copy = node.cloneNode(true);
  const ids = new Map();
  for (const node of [copy, ...$$('[id]', copy)]) {
    if (!node.id) continue;
    const cloneId = `preview-${node.id}`;
    ids.set(node.id, cloneId);
    node.id = cloneId;
  }
  for (const attr of ['headers', 'aria-labelledby', 'aria-describedby']) {
    for (const node of $$(`[${attr}]`, copy)) {
      const tokens = node.getAttribute(attr).trim().split(/\s+/);
      node.setAttribute(attr, tokens.map((id) => ids.get(id) || id).join(' '));
    }
  }
  for (const button of $$('button.term', copy)) button.replaceWith(...button.childNodes);
  return copy;
}

function clonePreviewTable(table) {
  const copy = clonePreview(table);
  copy.caption?.remove();
  copy.setAttribute('aria-labelledby', 'figure-preview-title');
  return copy;
}

function openTablePreview(table, destination, opener) {
  const originalCaption = table.caption || $('figcaption', table.closest('figure') || table);
  const caption = tidy(originalCaption?.textContent || '');
  const [, title, description] = /^((?:Tabela|Table)\s+\d+(?:\.\d+)*)\s*[:–—-]\s*(.*)$/.exec(caption) || [];
  const row = destination.closest('tr');
  const isRow = row?.closest('table') === table && !row.hidden;
  preparePreview(title || translate('Prévia da tabela'), description || caption, isRow && row.id ? row.id : table.id, 'table');

  const scroll = element('div', 'table-scroll');
  scroll.dataset.columns = table.parentElement.dataset.columns || '';
  scroll.toggleAttribute('data-matrix', table.closest('.chapter')?.id === 'apendice-a' && Number(scroll.dataset.columns) >= 8);
  scroll.tabIndex = 0;
  scroll.setAttribute('role', 'region');
  scroll.setAttribute('aria-labelledby', 'figure-preview-title');
  const hint = element('p', 'table-preview-hint', translate('Role na horizontal para ver todas as colunas.'));
  hint.hidden = true;
  const copy = clonePreviewTable(table);
  const selected = isRow ? copy.rows[row.rowIndex] : null;
  if (selected) {
    selected.classList.add('table-preview-row');
    selected.setAttribute('aria-current', 'true');
  }
  scroll.append(copy);
  figurePreviewStage.replaceChildren(hint, scroll);
  showPreview(opener);
  updateTableOverflow();
  if (selected) {
    const headerHeight = copy.tHead?.getBoundingClientRect().height || 0;
    scroll.scrollTop = selected.getBoundingClientRect().top - scroll.getBoundingClientRect().top - headerHeight - 8;
  }
}

function openEquationPreview({ key, block }, opener) {
  const formula = entries.formulas[key];
  closeEntryPopup({ restore: false });
  preparePreview(translate('Equação {number}', { number: formula.number }), formula.titulo, formula.anchor, 'equation');

  const panel = element('div', 'equation-preview-panel');
  const frame = element('div', 'formula-frame');
  const scroll = element('div', 'math-scroll');
  scroll.append(clonePreview(block));
  frame.append(scroll);
  panel.append(frame);
  if (formula.resumo) panel.append(element('p', 'equation-preview-summary', formula.resumo));
  const explain = element('button', 'related-link', translate('Entender equação {number}', { number: formula.number }));
  explain.type = 'button';
  explain.addEventListener('click', () => {
    // A ficha do guia abre junto à referência que abriu a prévia, quando ela está no texto.
    figurePreviewOpener = undefined;
    figurePreview.close();
    showEntry('formulas', key, bookChapters.contains(opener) ? opener : undefined);
  });
  panel.append(explain);
  figurePreviewStage.replaceChildren(panel);
  showPreview(opener);
}

// A animação do GSM (simulacao/evolucao) abre no Apêndice C no primeiro ciclo de T0, a equipe do exemplo.
const simulationPage = language === 'en' ? 'simulacao/en/evolution/index.html' : 'simulacao/evolucao/index.html';
const simulationStart = 'cenario=t0';
const simulationEntryStyles = `
  :host { display: block; margin: .55rem 0 1rem; color: var(--ink); font: .86rem/1.45 var(--ui); }
  .callout { display: flex; flex-wrap: wrap; align-items: center; gap: .55rem 1rem; padding: .7rem .85rem;
    border: 1px solid var(--rule); background: var(--subtle); }
  .callout p { flex: 1 1 18rem; margin: 0; color: var(--muted); }
  .callout strong { color: var(--ink); }
  button { display: inline-flex; align-items: center; gap: .45rem; min-height: 2.4rem; padding: .35rem .8rem;
    border: 1px solid var(--ink); background: var(--ink); color: var(--paper); font: 650 .82rem/1.3 var(--ui); cursor: pointer; }
  button::before { content: ''; width: .55rem; height: .62rem; background: currentColor; clip-path: polygon(0 0, 100% 50%, 0 100%); }
  button:hover { background: var(--muted); }
  button:focus-visible { outline: 2px solid var(--ink); outline-offset: 3px; }
`;

function openSimulationPreview(target, opener) {
  closeEntryPopup({ restore: false });
  preparePreview(translate('O GSM ao longo do tempo'), translate(
    'Material complementar à tese. A animação aplica o GSM mês a mês em T0, T1 e T2 e em quatro trajetórias fictícias. Ela começa no início da série de T0, a aplicação inicial.'),
  target, 'simulation');
  const frame = element('iframe', 'simulation-frame');
  frame.title = translate('Animação do GSM ao longo do tempo');
  // O tema vai junto para a animação seguir a aparência escolhida no webbook.
  frame.src = `${simulationPage}?embed&tema=${document.documentElement.dataset.theme || 'light'}&${simulationStart}`;
  figurePreviewStage.replaceChildren(frame);
  showPreview(opener);
}

// O controle fica num shadow root para não entrar no texto do capítulo, que ancora as anotações.
function simulationEntry(target, description) {
  const host = element('div', 'simulation-entry');
  const shadow = host.attachShadow({ mode: 'open' });
  const callout = element('div', 'callout');
  const text = element('p');
  text.append(element('strong', '', translate('Animação interativa.')), ' ', description);
  const button = element('button', '', translate('Abrir a animação'));
  button.type = 'button';
  button.setAttribute('aria-haspopup', 'dialog');
  button.addEventListener('click', () => openSimulationPreview(target, button));
  callout.append(text, button);
  shadow.append(element('style', '', simulationEntryStyles), callout);
  return host;
}

// A animação aparece abaixo da Seção 5.4, que descreve o processamento temporal, e no início do Apêndice C.
function addSimulationEntries(article) {
  if (article.id === 'capitulo-5') {
    const section = $$('h3.sectionHead', article).find((heading) => tidy($('.titlemark', heading)?.textContent || '') === '5.4');
    section?.after(simulationEntry($('a[id]', section)?.id || article.id, translate(
      'Veja este processamento aplicado mês a mês. A animação começa na série de T0, a aplicação inicial, e também traz T1, T2 e quatro trajetórias fictícias.')));
  }
  if (article.id === 'apendice-c') {
    $('h2', article)?.after(simulationEntry(article.id, translate(
      'Veja este cálculo aplicado mês a mês. A animação percorre a série de T0 desde setembro de 2023, passando por junho de 2024, o mês deste exemplo, e também traz T1, T2 e quatro trajetórias fictícias.')));
  }
}

function figureZoomIcon() {
  const icon = element('span', 'figure-zoom');
  icon.setAttribute('aria-hidden', 'true');
  icon.innerHTML = '<svg viewBox="0 0 24 24" focusable="false"><path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7"/></svg>';
  return icon;
}

function enhanceChapter(article) {
  if (article.dataset.ready) return;
  article.dataset.ready = 'true';
  for (const [type, pattern] of termPatterns) markText(article, type, pattern);
  for (const math of $$('math[display="inline"]', article)) {
    const symbol = math.textContent.replace(/[\s\u2061]/g, '');
    const key = formulaBySymbol[symbol] || formulaBySymbol[symbol.split(/[=≈<>≤≥]/, 1)[0]];
    if (!key || math.closest('a, button')) continue;
    const formula = entries.formulas[key];
    const button = element('button', 'term inline-math');
    button.type = 'button';
    button.dataset.category = 'formulas';
    button.dataset.entry = key;
    button.setAttribute('aria-label', translate('Entender {symbol} em {formula}', { symbol, formula: formula.titulo }));
    math.before(button);
    button.append(math);
  }
  for (const figure of $$('figure', article)) {
    const description = tidy($('figcaption', figure)?.textContent || '');
    for (const img of $$('img', figure)) {
      img.alt = description || translate('Ilustração da tese');
      img.loading = 'lazy';
      img.removeAttribute('width');
      img.removeAttribute('height');
      const link = element('a', 'figure-image');
      link.href = img.src;
      link.target = '_blank';
      link.rel = 'noopener';
      link.title = translate('Ampliar figura');
      img.before(link);
      link.append(img);
      window.WEBBOOK_FIGURE_PLAYBACK?.attach(link, img, { language, translate, element });
      // O ícone se alinha à borda direita da imagem; figuras com reprodução já têm uma moldura posicionada.
      let frame = img.parentElement;
      if (!frame.classList.contains('figure-playback-frame')) {
        frame = element('span', 'figure-image-frame');
        img.before(frame);
        frame.append(img);
      }
      frame.append(figureZoomIcon());
    }
  }
  const blocks = new Set($$('math[display="block"]', article).map((math) =>
    math.closest('table.equation, table.equation-star') || math));
  for (const block of blocks) {
    const frame = element('div', 'formula-frame');
    block.before(frame);
    const scroll = element('div', 'math-scroll');
    frame.append(scroll);
    scroll.append(block);
    const numbers = $$('[id]', block).map((label) => formulaByAnchor.get(label.id)).filter(Boolean);
    if (numbers.length) {
      const actions = element('div', 'formula-actions');
      for (const key of new Set(numbers)) {
        const formula = entries.formulas[key];
        actions.append(relatedButton(key, numbers.length > 1
          ? translate('Explicar {formula} ({number})', { formula: formula.titulo, number: formula.number })
          : translate('Entender equação {number}', { number: formula.number })));
      }
      frame.append(actions);
    }
  }
  for (const trigger of $$('[data-entry]', article)) {
    trigger.setAttribute('aria-haspopup', 'dialog');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.setAttribute('aria-controls', 'entry-popup');
  }
  for (const link of $$('a[href^="#"], a.figure-image', article)) {
    if (markTablePreview(link) || markEquationPreview(link)) continue;
    if (!linkedFigure(link)) continue;
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-controls', 'figure-preview');
  }
  addSimulationEntries(article);
}

function setChapter(active) {
  if (active === chapter) return;
  window.WEBBOOK_FIGURE_PLAYBACK?.pause();
  closeQuote();
  chapter = active;
  numberedLines = [];
  lineNumbers.replaceChildren();
  readingMarker.hidden = true;
  for (const article of chapters) article.hidden = article !== chapter;
  $('#inicio').hidden = chapter.id !== 'capitulo-1';
  enhanceChapter(chapter);
  updateAnnotations();
  updateTableOverflow();
  const index = chapters.indexOf(chapter);
  for (const [i, link] of links.entries()) {
    link.nextElementSibling?.classList.contains('chapter-subnav') && link.nextElementSibling.remove();
    if (i === index) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  const headings = $$('h3.sectionHead', chapter).map((heading) => ({
    id: $('[id]', heading)?.id, label: tidy(heading.textContent)
  })).filter((heading) => heading.id);
  if (headings.length) {
    const subnav = element('div', 'chapter-subnav');
    for (const heading of headings) {
      const link = element('a', '', heading.label);
      link.href = '#' + heading.id;
      subnav.append(link);
    }
    links[index].after(subnav);
  }
  $('#pagination').replaceChildren();
  for (const [neighbor, label] of [[chapters[index - 1], translate('Anterior')], [chapters[index + 1], translate('Próximo')]]) {
    if (!neighbor) continue;
    const link = element('a', 'pagination-link');
    link.href = '#' + neighbor.id;
    link.append(element('span', '', translate(label)), element('strong', '', neighbor.dataset.title));
    $('#pagination').append(link);
  }
  if (index === chapters.length - 1) {
    const review = element('a', 'pagination-link');
    review.href = '#anotacoes';
    review.append(element('strong', '', translate('Revisar anotações')));
    $('#pagination').append(review);
  }
  document.title = chapter.dataset.title + ' · Granulify Webbook';
  queueLineNumbers();
}

function chapterLineLayout() {
  if (!chapter) return null;
  const style = getComputedStyle(chapter);
  if (style.columnCount !== '2') return null;
  const { left, width } = chapter.getBoundingClientRect();
  const breaks = [...chapter.children]
    .filter((child) => getComputedStyle(child).columnSpan === 'all')
    .map((child) => child.getBoundingClientRect())
    .filter(({ height }) => height > 0)
    .flatMap(({ top, bottom }) => [top, bottom]);
  return { split: left + width / 2, secondOffset: (width + parseFloat(style.columnGap)) / 2, breaks };
}

function linePlacement(rect, layout) {
  const center = rect.top + rect.height / 2;
  if (!layout) return { center, columnOffset: 0, flow: 0 };
  const nextBreak = layout.breaks.findIndex((edge) => center < edge);
  const flow = nextBreak < 0 ? layout.breaks.length : nextBreak;
  const columnOffset = flow % 2 === 0 && rect.left >= layout.split ? layout.secondOffset : 0;
  return { center, columnOffset, flow };
}

function textRects(range) {
  return [...range.getClientRects()].filter(({ width, height }) => width > 0 && height > 0);
}

function compareLines(a, b) {
  // Leia toda a coluna antes da próxima e reinicie a ordem a cada elemento de largura inteira.
  return a.flow - b.flow || a.columnOffset - b.columnOffset || a.center - b.center;
}

function measureChapterLines(selectionRange, layout = chapterLineLayout()) {
  const fragmentsByBlock = new Map();
  const range = document.createRange();
  const walker = document.createTreeWalker(chapter, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const parent = node.parentElement;
    if (!node.data.trim() || parent.closest('figure, table, math, pre, sup, sub, .formula-frame, .chapter-badge')) continue;
    const block = parent.closest(lineBlockSelector);
    if (!block) continue;
    if (!fragmentsByBlock.has(block)) fragmentsByBlock.set(block, []);
    const fragments = fragmentsByBlock.get(block);
    range.selectNodeContents(node);
    const placements = textRects(range).map((rect) => linePlacement(rect, layout));
    let selectedPlacements = [];
    if (placements.length && selectionRange?.intersectsNode(node)) {
      const start = selectionRange.startContainer === node ? selectionRange.startOffset : 0;
      const end = selectionRange.endContainer === node ? selectionRange.endOffset : node.length;
      if (start === 0 && end === node.length) {
        selectedPlacements = placements;
      } else if (start < end) {
        range.setStart(node, start);
        range.setEnd(node, end);
        selectedPlacements = textRects(range).map((rect) => linePlacement(rect, layout));
      }
    }
    for (const placement of placements) {
      fragments.push({ block, node, ...placement, selected: selectedPlacements.some((other) =>
        other.columnOffset === placement.columnOffset && Math.abs(other.center - placement.center) < 1) });
    }
  }

  const lines = [];
  for (const [block, fragments] of fragmentsByBlock) {
    // Uma linha pode ter vários fragmentos, por exemplo em siglas clicáveis ou itálicos.
    const style = getComputedStyle(block);
    const height = parseFloat(style.lineHeight);
    const halfLine = (style.lineHeight.endsWith('px') ? height : parseFloat(style.fontSize) * (height || 1.2)) / 2;
    let line;
    for (const fragment of fragments.sort(compareLines)) {
      if (!line || fragment.flow !== line.flow || fragment.columnOffset !== line.columnOffset || fragment.center - line.center > halfLine) {
        line = fragment;
        lines.push(line);
      } else if (fragment.selected) {
        line.selected = true;
      }
    }
  }
  return lines.sort(compareLines);
}

function loadReadingMark() {
  try {
    const mark = JSON.parse(localStorage.getItem(readingMarkKey));
    if (mark && chapters.some((article) => article.id === mark.chapter) &&
        Number.isSafeInteger(mark.block) && mark.block >= 0 &&
        Number.isSafeInteger(mark.offset) && mark.offset >= 0 && typeof mark.prefix === 'string') return mark;
  } catch { /* O armazenamento pode estar bloqueado em arquivos locais. */ }
  return null;
}

function readingPoint(layout = chapterLineLayout()) {
  if (!readingMark || readingMark.chapter !== chapter?.id) return null;
  const blocks = $$(lineBlockSelector, chapter);
  const matches = (block) => tidy(block.textContent).slice(0, 100) === readingMark.prefix;
  const candidate = blocks[readingMark.block];
  const block = candidate && matches(candidate) ? candidate : blocks.find(matches);
  if (!block) return null;
  let offset = readingMark.offset;
  const walker = document.createTreeWalker(block, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (offset >= node.length) {
      offset -= node.length;
      continue;
    }
    const range = document.createRange();
    range.setStart(node, offset);
    range.setEnd(node, offset + 1);
    // Na letra que abre a linha depois de uma quebra hifenizada, o primeiro retângulo é o hífen da linha anterior.
    let rect = textRects(range).at(-1);
    if (!rect) {
      range.setEnd(block, block.childNodes.length);
      [rect] = textRects(range);
    }
    return rect ? { block, ...linePlacement(rect, layout) } : null;
  }
  return null;
}

function paintReadingMark(point = readingPoint()) {
  resumeReading.hidden = !readingMark;
  readingMarker.hidden = !point;
  if (point) {
    readingMarker.style.top = `${point.center - bookChapters.getBoundingClientRect().top}px`;
    readingMarker.style.setProperty('--line-column-offset', `${point.columnOffset}px`);
  }
  const previous = $('[aria-pressed="true"]', lineNumbers);
  previous?.setAttribute('aria-pressed', 'false');
  let index = -1;
  let distance = Infinity;
  if (point) {
    const center = point.center - lineNumbers.getBoundingClientRect().top;
    for (const [i, line] of numberedLines.entries()) {
      const difference = Math.abs(line.center - center);
      if (line.block !== point.block || line.columnOffset !== point.columnOffset || difference >= distance) continue;
      index = i;
      distance = difference;
    }
  }
  const button = lineNumbers.children[index];
  button?.setAttribute('aria-pressed', 'true');
  return button;
}

function markReadingLine(button) {
  const line = numberedLines[Number(button.dataset.line) - 1];
  if (!line) return;
  const remove = button.getAttribute('aria-pressed') === 'true';
  if (remove) {
    readingMark = null;
  } else {
    const layout = chapterLineLayout();
    const range = document.createRange();
    range.selectNodeContents(line.node);
    const center = line.center + lineNumbers.getBoundingClientRect().top;
    let first = 1;
    let last = line.node.length;
    // Encontra o primeiro caractere do fragmento que aparece na linha clicada.
    while (first < last) {
      const middle = Math.floor((first + last) / 2);
      range.setEnd(line.node, middle);
      const reachesLine = textRects(range).some((rect) => {
        const placement = linePlacement(rect, layout);
        return placement.columnOffset === line.columnOffset && Math.abs(placement.center - center) < 1;
      });
      if (reachesLine) last = middle;
      else first = middle + 1;
    }
    range.selectNodeContents(line.block);
    range.setEnd(line.node, first - 1);
    readingMark = {
      chapter: chapter.id,
      block: $$(lineBlockSelector, chapter).indexOf(line.block),
      offset: range.toString().length,
      prefix: tidy(line.block.textContent).slice(0, 100)
    };
  }
  try {
    if (readingMark) localStorage.setItem(readingMarkKey, JSON.stringify(readingMark));
    else localStorage.removeItem(readingMarkKey);
    readingMarkStatus.textContent = remove ? translate('Marcação removida.') : translate('Ponto de leitura salvo na linha {line}.', { line: button.dataset.line });
  } catch {
    readingMarkStatus.textContent = translate('Alteração disponível apenas nesta sessão.');
  }
  paintReadingMark();
}

function restoreReadingMark() {
  const mark = readingMark;
  if (!mark) return;
  const target = document.getElementById(mark.chapter);
  closeQuote();
  setDrawer(undefined, { restore: false });
  showReader(target);
  history.replaceState(history.state, '', '#' + target.id);
  updateLanguageLink();
  requestAnimationFrame(() => {
    if (chapter !== target || readingMark !== mark) return;
    const point = readingPoint();
    paintReadingMark(point);
    if (point) {
      const top = $('.masthead').getBoundingClientRect().bottom + 32;
      window.scrollTo(0, window.scrollY + point.center - top);
      readingMarkStatus.textContent = translate('Ponto de leitura recuperado.');
    } else {
      window.scrollTo(0, 0);
      readingMarkStatus.textContent = translate('Use Linhas para atualizar a marcação neste capítulo.');
    }
    updateProgress();
  });
}

function setLineTabStop(button) {
  $('[tabindex="0"]', lineNumbers)?.setAttribute('tabindex', '-1');
  if (button) button.tabIndex = 0;
}

function renderLineNumbers(layout) {
  const focusedLine = lineNumbers.contains(document.activeElement) ? Number(document.activeElement.dataset.line) : 0;
  const gutter = document.createDocumentFragment();
  const top = lineNumbers.getBoundingClientRect().top;
  numberedLines = measureChapterLines(undefined, layout).map((line) => ({ ...line, center: line.center - top }));
  for (const [index, { center, columnOffset }] of numberedLines.entries()) {
    const number = element('button', 'line-number', String(index + 1));
    number.type = 'button';
    number.tabIndex = -1;
    number.dataset.line = String(index + 1);
    number.title = translate('Marcar ponto de leitura');
    number.setAttribute('aria-label', translate('Marcar linha {line} como ponto de leitura', { line: index + 1 }));
    number.setAttribute('aria-pressed', 'false');
    number.style.top = `${center}px`;
    number.style.setProperty('--line-column-offset', `${columnOffset}px`);
    gutter.append(number);
  }
  lineNumbers.replaceChildren(gutter);
  const marked = paintReadingMark(readingPoint(layout));
  const focused = lineNumbers.children[focusedLine - 1];
  setLineTabStop(focused || marked || lineNumbers.firstElementChild);
  focused?.focus({ preventScroll: true });
}

function queueLineNumbers() {
  if (lineNumbersFrame) return;
  lineNumbersFrame = requestAnimationFrame(() => {
    lineNumbersFrame = 0;
    if (!reviewPage.hidden) return;
    const layout = chapterLineLayout();
    if (linesVisible && chapter) renderLineNumbers(layout);
    else paintReadingMark(readingPoint(layout));
    renderLineAnnotations(layout);
  });
}

function isAnnotation(item) {
  return item && typeof item.chapter === 'string' && Number.isSafeInteger(item.start) && item.start >= 0 &&
    typeof item.text === 'string' && Boolean(item.text.trim()) && typeof item.highlighted === 'boolean' &&
    typeof item.comment === 'string' && (item.highlighted || Boolean(item.comment));
}

function loadAnnotations() {
  try {
    const saved = [];
    for (const key of Object.keys(localStorage)) {
      if (!key.startsWith(annotationKeyPrefix)) continue;
      let item;
      try { item = JSON.parse(localStorage.getItem(key)); } catch { continue; }
      if (isAnnotation(item)) saved.push(item);
    }
    return saved;
  } catch { /* O armazenamento pode estar bloqueado em arquivos locais. */ }
  return null;
}

function annotationId(item) {
  return `${item.chapter}:${item.start}:${item.text.length}`;
}

function annotationKey(item) {
  return annotationKeyPrefix + annotationId(item);
}

function syncStoredAnnotations() {
  const saved = loadAnnotations();
  if (!saved) return;
  const sessionItems = annotations.filter((item) => sessionAnnotationKeys.has(annotationKey(item)));
  annotations.splice(0, annotations.length,
    ...saved.filter((item) => !sessionAnnotationKeys.has(annotationKey(item))), ...sessionItems);
}

function changeAnnotation(item, changes) {
  Object.assign(item, changes);
  if (!item.highlighted) delete item.color;
  const retained = Boolean(item.highlighted || item.comment);
  const index = annotations.indexOf(item);
  if (retained && index === -1) annotations.push(item);
  if (!retained && index !== -1) annotations.splice(index, 1);

  const key = annotationKey(item);
  try {
    if (retained) localStorage.setItem(key, JSON.stringify(item));
    else localStorage.removeItem(key);
    sessionAnnotationKeys.delete(key);
    return { retained, stored: true };
  } catch {
    sessionAnnotationKeys.add(key);
    return { retained, stored: false };
  }
}

function annotationFeedback(message, stored) {
  return stored ? message : message + ' ' + translate('Alteração disponível apenas nesta sessão.');
}

function resolveAnnotation(item, text, nodes) {
  let { start } = item;
  if (!text.startsWith(item.text, start)) {
    start = text.indexOf(item.text);
    if (start === -1 || text.indexOf(item.text, start + 1) !== -1) return null;
  }
  const end = start + item.text.length;
  const range = document.createRange();
  let offset = 0;
  for (const node of nodes) {
    const next = offset + node.length;
    if (start >= offset && start < next) range.setStart(node, start - offset);
    if (end <= next) {
      range.setEnd(node, end - offset);
      return { start, range };
    }
    offset = next;
  }
  return null;
}

function resolveChapterAnnotations(article, items) {
  const anchors = new Map();
  if (!items.length) return anchors;
  const text = article.textContent;
  const walker = document.createTreeWalker(article, NodeFilter.SHOW_TEXT);
  const nodes = [];
  for (let node = walker.nextNode(); node; node = walker.nextNode()) nodes.push(node);
  for (const item of items) {
    const anchor = resolveAnnotation(item, text, nodes);
    if (anchor) anchors.set(item, anchor);
  }
  return anchors;
}

function highlightColor(color) {
  return highlightColors.includes(color) ? color : 'yellow';
}

function updateAnnotations() {
  const saved = annotations.filter((item) => item.chapter === chapter.id);
  annotationRanges = resolveChapterAnnotations(chapter, saved);
  const highlights = Object.fromEntries(highlightColors.map((color) => [color, []]));
  const comments = [];
  for (const [item, { range }] of annotationRanges) {
    if (item.highlighted) highlights[highlightColor(item.color)].push(range);
    if (item.comment) comments.push(range);
  }
  if (CSS.highlights && typeof Highlight === 'function') {
    for (const [color, ranges] of Object.entries(highlights)) {
      const name = color === 'yellow' ? 'quote-highlight' : `quote-highlight-${color}`;
      CSS.highlights.set(name, new Highlight(...ranges));
    }
    CSS.highlights.set('quote-comment', new Highlight(...comments));
  }
  bookChapters.classList.toggle('with-annotations', annotationRanges.size > 0);
  queueLineNumbers();
}

function renderLineAnnotations(layout) {
  const saved = [...annotationRanges]
    .sort(([a, first], [b, second]) => first.start - second.start || a.text.length - b.text.length);
  const focused = [...annotationButtons].find(([, button]) => button === document.activeElement)?.[0];
  annotationButtons = new Map();
  lineAnnotations.hidden = !saved.length;
  if (!saved.length) {
    lineAnnotations.replaceChildren();
    return;
  }
  const top = bookChapters.getBoundingClientRect().top;
  const lines = linesVisible ? numberedLines : measureChapterLines(undefined, layout)
    .map((line) => ({ ...line, center: line.center - top }));
  const groups = new Map();
  for (const [item, { range }] of saved) {
    const [rect] = textRects(range);
    if (!rect) continue;
    const placement = linePlacement(rect, layout);
    const { columnOffset } = placement;
    const center = placement.center - top;
    let index = -1;
    let distance = rect.height / 2;
    for (const [i, line] of lines.entries()) {
      const difference = Math.abs(line.center - center);
      if (line.columnOffset !== columnOffset || line.flow !== placement.flow || difference > distance) continue;
      index = i;
      distance = difference;
    }
    const key = index >= 0 ? index : `${columnOffset}:${Math.round(center)}`;
    if (!groups.has(key)) groups.set(key, { index, columnOffset, center: lines[index]?.center ?? center, items: [] });
    groups.get(key).items.push(item);
  }
  const gutter = document.createDocumentFragment();
  for (const { index, columnOffset, center, items } of groups.values()) {
    const firstComment = items.find((item) => item.comment);
    const button = element('button', firstComment ? 'line-comment' : 'line-highlight');
    if (!firstComment) button.dataset.highlightColor = highlightColor(items[0].color);
    button.type = 'button';
    button.style.top = `${center}px`;
    button.style.setProperty('--line-column-offset', `${columnOffset}px`);
    const label = annotationButtonLabel(items, firstComment);
    button.title = index >= 0 && linesVisible ? translate('{label} da linha {line}', { label, line: index + 1 }) : label;
    button.setAttribute('aria-label', button.title);
    button.setAttribute('aria-haspopup', 'dialog');
    button.setAttribute('aria-controls', 'quote-popup');
    button.addEventListener('click', () => openSavedAnnotation(firstComment || items[0], items));
    for (const item of items) annotationButtons.set(item, button);
    gutter.append(button);
  }
  lineAnnotations.replaceChildren(gutter);
  annotationButtons.get(focused)?.focus({ preventScroll: true });
}

function annotationButtonLabel(items, firstComment) {
  const count = items.length;
  if (!firstComment) return count === 1 ? translate('Abrir destaque') : translate('Abrir {count} destaques', { count });
  if (count === 1) return translate('Abrir comentário');
  if (items.every((item) => item.comment)) return translate('Abrir {count} comentários', { count });
  return translate('Abrir {count} anotações', { count });
}

function sectionAt(article, range, start) {
  const point = range.cloneRange();
  point.collapse(start);
  const boundary = document.createRange();
  const path = [];
  for (const heading of $$('h3.sectionHead, h4.subsectionHead, h5.subsubsectionHead', article)) {
    boundary.selectNode(heading);
    boundary.collapse(true);
    const order = point.compareBoundaryPoints(Range.START_TO_START, boundary);
    if (order < 0 || (!start && order === 0)) break;
    if (!start && heading.contains(point.endContainer)) {
      const leading = document.createRange();
      leading.setStart(heading, 0);
      leading.setEnd(point.endContainer, point.endOffset);
      if (!leading.toString().trim()) break;
    }
    const level = Number(heading.tagName[1]) - 3;
    path.length = level;
    path.push(tidy(heading.textContent));
  }
  return path.length ? translate('Seção {section}', { section: path.filter(Boolean).join(' › ') }) : translate('Abertura');
}

function chapterTitle(article) {
  return [article.dataset.badge, article.dataset.title].filter(Boolean).join(' — ');
}

function quoteSection(article, range) {
  const start = sectionAt(article, range, true);
  const end = sectionAt(article, range, false);
  return start === end ? start : translate('{start} até {end}', { start, end });
}

function quoteReference(range) {
  const numbers = measureChapterLines(range).flatMap((line, index) => line.selected ? [index + 1] : []);
  let lines = translate('Trecho fora da numeração de linhas do webbook');
  if (numbers.length === 1) lines = translate('Linha {line} do webbook', { line: numbers[0] });
  if (numbers.length > 1) lines = translate('Linhas {first}–{last} do webbook', { first: numbers[0], last: numbers.at(-1) });
  return [chapterTitle(chapter), quoteSection(chapter, range), lines].join('\n');
}

function closeQuote({ restore = false } = {}) {
  clearTimeout(quoteTimer);
  const opener = activeQuote?.returnTo;
  activeQuote = undefined;
  quotePopup.hidden = true;
  if (restore && opener) (annotationButtons.get(opener) || reader).focus({ preventScroll: true });
}

function positionQuote() {
  if (!activeQuote) return;
  const margin = 12;
  const { clientWidth: width, clientHeight: height } = document.documentElement;
  const topEdge = Math.max(margin, $('.masthead').getBoundingClientRect().bottom + margin);
  const rect = [...activeQuote.range.getClientRects()].findLast((box) =>
    box.width > 0 && box.height > 0 && box.bottom > topEdge && box.top < height);
  const editing = document.activeElement === quoteComment && !quotePopup.hidden;
  quotePopup.hidden = !rect && !editing;
  if (quotePopup.hidden) return;
  quotePopup.style.maxHeight = `${height - topEdge - margin}px`;
  const { offsetWidth, offsetHeight } = quotePopup;
  const below = rect ? rect.bottom + margin : height;
  const above = rect ? rect.top - offsetHeight - margin : topEdge;
  const top = below + offsetHeight <= height - margin ? below : Math.max(topEdge, above);
  const left = Math.max(margin, Math.min(rect?.left ?? quotePopup.offsetLeft, width - offsetWidth - margin));
  quotePopup.style.top = `${top}px`;
  quotePopup.style.left = `${left}px`;
}

function updateQuote() {
  if (!chapter || !reviewPage.hidden || selectingWithMouse || entryAnchor || openDrawer || searchDialog.open || themeDialog.open || tutorialDialog.open || figurePreview.open ||
      (activeQuote && quotePopup.contains(document.activeElement))) return;
  const selection = window.getSelection();
  const range = selection?.rangeCount ? selection.getRangeAt(0) : null;
  const text = selection?.toString();
  if (!range || !text?.trim() || !chapter.contains(range.startContainer) || !chapter.contains(range.endContainer)) {
    if (!quotePopup.contains(document.activeElement)) closeQuote();
    return;
  }
  if (activeQuote && range.compareBoundaryPoints(Range.START_TO_START, activeQuote.range) === 0 &&
      range.compareBoundaryPoints(Range.END_TO_END, activeQuote.range) === 0) return;
  const prefix = document.createRange();
  prefix.setStart(chapter, 0);
  prefix.setEnd(range.startContainer, range.startOffset);
  const start = prefix.toString().length;
  const selected = range.toString();
  const annotation = [...annotationRanges].find(([item, anchor]) => anchor.start === start && item.text === selected)?.[0];
  showQuote({ range: range.cloneRange(), text, start, annotation });
}

function showQuote(quote) {
  activeQuote = quote;
  quoteContext.textContent = quoteReference(quote.range);
  quotePreview.textContent = quote.text;
  quoteFeedback.textContent = '';
  quoteFallback.hidden = true;
  updateQuoteActions();
  quoteComment.value = quote.annotation?.comment || '';
  showCommentEditor(Boolean(quote.group && quote.annotation?.comment));
  quotePopup.scrollTop = 0;
}

function updateQuotePicker(quote) {
  const group = quote.group || [];
  quoteAnnotationPicker.hidden = group.length < 2;
  quoteAnnotations.replaceChildren(...group.map((item, index) => {
    const option = element('option', '', `${annotationType(item)} · ${tidy(item.text).slice(0, 55)}`);
    option.value = index;
    option.selected = item === quote.annotation;
    return option;
  }));
}

function openSavedAnnotation(item, group, focus = true) {
  const anchor = annotationRanges.get(item);
  if (!anchor) return;
  showQuote({ ...anchor, text: item.text, annotation: item, group, returnTo: item });
  if (!focus || quotePopup.hidden) return;
  if (item.comment) quoteComment.focus();
  else quoteCopy.focus({ preventScroll: true });
}

function updateQuoteActions() {
  const { annotation, group } = activeQuote;
  const savedTitle = annotation?.comment ? 'Comentário no trecho' : 'Trecho destacado';
  quoteTitle.textContent = translate(group ? savedTitle : 'Trecho selecionado');
  updateQuotePicker(activeQuote);
  const highlighted = Boolean(annotation?.highlighted);
  const color = highlightColor(annotation?.color);
  quoteHighlight.setAttribute('aria-pressed', String(highlighted));
  quoteHighlight.textContent = highlighted ? translate('Remover destaque') : translate('Destacar');
  quoteHighlight.dataset.highlightColor = color;
  for (const swatch of quoteColorButtons) swatch.setAttribute('aria-pressed', String(highlighted && swatch.dataset.highlightColor === color));
  quoteCommentToggle.textContent = annotation?.comment ? translate('Editar comentário') : translate('Comentar');
  quoteCommentRemove.hidden = !annotation?.comment;
}

function showCommentEditor(open) {
  quoteCommentForm.hidden = !open;
  quoteCommentToggle.setAttribute('aria-expanded', String(open));
  positionQuote();
}

function saveAnnotation(changes, message) {
  const quote = activeQuote;
  if (!quote) return;
  const item = quote.annotation || {
    chapter: chapter.id, start: quote.start, text: quote.range.toString(), highlighted: false, comment: ''
  };
  const { retained, stored } = changeAnnotation(item, { ...changes, section: quoteSection(chapter, quote.range) });
  quote.annotation = retained ? item : undefined;
  if (!retained && quote.group) {
    quote.returnTo = quote.group.find((other) => other !== item) || item;
    quote.group = undefined;
  }
  updateAnnotations();
  updateQuoteActions();
  window.getSelection()?.removeAllRanges();
  quoteFeedback.textContent = annotationFeedback(message, stored);
  positionQuote();
}

function queueQuote() {
  clearTimeout(quoteTimer);
  quoteTimer = setTimeout(updateQuote, 120);
}

async function copyWithFallback(payload, fallback, button, isActive) {
  let copied = false;
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(payload);
      copied = true;
    }
  } catch { /* A cópia pode estar indisponível na abertura local do HTML. */ }
  if (!isActive()) return null;
  if (!copied) {
    fallback.value = payload;
    fallback.hidden = false;
    fallback.focus({ preventScroll: true });
    fallback.select();
    try { copied = document.execCommand('copy'); } catch { /* A seleção permite cópia manual. */ }
  }
  if (copied) {
    if (document.activeElement === fallback) button.focus({ preventScroll: true });
    fallback.hidden = true;
  }
  return copied;
}

async function copyQuote() {
  const quote = activeQuote;
  if (!quote) return;
  quoteCopy.focus({ preventScroll: true });
  quoteContext.textContent = quoteReference(quote.range);
  const payload = `${quoteContext.textContent}\n\n${quote.text}`;
  const copied = await copyWithFallback(payload, quoteFallback, quoteCopy, () => activeQuote === quote);
  if (copied === null) return;
  quoteFeedback.textContent = copied ? translate('Trecho copiado.') : translate('Use Ctrl+C ou ⌘C para copiar.');
  positionQuote();
}

function annotationType(item) {
  if (!item.comment) return translate('Destaque');
  return translate(item.highlighted ? 'Comentário e destaque' : 'Comentário');
}

function removeReviewAnnotation(item, changes, message, button) {
  const position = $$('.review-item', reviewList).indexOf(button.closest('.review-item'));
  const id = annotationId(item);
  syncStoredAnnotations();
  const current = annotations.find((annotation) => annotationId(annotation) === id);
  const result = current && changeAnnotation(current, changes);
  renderReview();
  const rows = $$('.review-item', reviewList);
  const row = rows[Math.min(position, rows.length - 1)];
  const target = row?.querySelector('a, button') || reviewPage;
  target.focus({ preventScroll: true });
  if (result) reviewFeedback.textContent = annotationFeedback(message, result.stored);
}

function reviewRemovalButton(item, label, changes, message) {
  const button = element('button', '', translate(label));
  button.type = 'button';
  button.addEventListener('click', () => removeReviewAnnotation(item, changes, translate(message), button));
  return button;
}

// Uma anotação cujo trecho mudou ainda leva à seção onde estava. A busca usa o título guardado
// na anotação, depois só o número da seção, e sobe pelo caminho até encontrar um título atual.
function sectionAnchor(article, section) {
  const prefix = translate('Seção {section}', { section: '' });
  const separator = translate('{start} até {end}', { start: '', end: '' });
  if (!article || typeof section !== 'string' || !section.startsWith(prefix)) return null;
  // Num intervalo ("Seção A até Seção B"), vale o início. O corte inclui o prefixo da segunda parte,
  // porque títulos em inglês podem conter " to ".
  const path = section.split(separator + prefix)[0].slice(prefix.length).split(' › ');
  const headings = $$('h3.sectionHead, h4.subsectionHead, h5.subsubsectionHead', article)
    .map((heading) => ({ heading, label: tidy(heading.textContent) }));
  const number = (label) => label.split(' ', 1)[0];
  for (const part of path.reverse()) {
    const match = headings.find(({ label }) => label === part) || headings.find(({ label }) => number(label) === number(part));
    const id = match && $('a[id]', match.heading)?.id;
    if (id) return id;
  }
  return null;
}

// Toda anotação mostra se o trecho continua no texto. Um comentário cujo trecho mudou provavelmente
// já foi atendido; um destaque não pede resolução, então só registra a mudança.
function reviewStatusLabel(changed, comment) {
  if (!changed) return 'Trecho inalterado';
  return comment ? 'Provavelmente resolvida' : 'Trecho alterado';
}

// Ícones dos status: marcador (o trecho continua no lugar), visto (provável resolução) e lápis (trecho editado).
const reviewStatusIcons = {
  unchanged: '<path d="M12 21s-6-5.6-6-11a6 6 0 0 1 12 0c0 5.4-6 11-6 11z"/><circle cx="12" cy="10" r="2.2"/>',
  resolved: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8 5.7-5.8"/>',
  changed: '<path d="M4 20h4L19 9l-4-4L4 16v4z"/><path d="m13.5 6.5 4 4"/>'
};

function reviewStatus(changed, comment) {
  const kind = !changed ? 'unchanged' : comment ? 'resolved' : 'changed';
  const status = element('span', `review-status review-status-${kind}`);
  status.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${reviewStatusIcons[kind]}</svg>`;
  status.append(translate(reviewStatusLabel(changed, comment)));
  status.title = translate(!changed ? 'O trecho anotado continua igual nesta versão do texto.'
    : comment ? 'O trecho anotado mudou nesta versão do texto. O comentário provavelmente já foi atendido.'
      : 'O trecho destacado mudou nesta versão do texto.');
  return status;
}

function renderReview() {
  const byChapter = new Map(chapters.map((article) => [article.id, []]));
  let comments = 0;
  let highlights = 0;
  let resolved = 0;
  for (const item of annotations) {
    if (!byChapter.has(item.chapter)) byChapter.set(item.chapter, []);
    byChapter.get(item.chapter).push(item);
    if (item.comment) comments += 1;
    if (item.highlighted) highlights += 1;
  }
  const fragment = document.createDocumentFragment();
  const report = [translate('Granulify · Anotações da revisão')];
  const exportItems = [];
  let number = 0;
  for (const [id, items] of byChapter) {
    if (!items.length) continue;
    const article = chaptersById.get(id);
    if (article) enhanceChapter(article);
    const anchors = article ? resolveChapterAnnotations(article, items) : new Map();
    const title = article ? chapterTitle(article) : id;
    const section = element('section', 'review-section');
    const list = element('ul', 'review-items');
    const reportItems = [];
    section.append(element('h2', '', title), list);
    items.sort((a, b) => (anchors.get(a)?.start ?? a.start) - (anchors.get(b)?.start ?? b.start) || a.text.length - b.text.length);
    for (const item of items) {
      const anchor = anchors.get(item);
      const savedSection = typeof item.section === 'string' ? item.section : null;
      const sectionName = anchor ? quoteSection(article, anchor.range) : savedSection;
      const changed = !anchor;
      // Num comentário, o motivo do status fica visível; num destaque, o selo "Trecho alterado" já o diz.
      const context = changed && item.comment
        ? [sectionName, translate('Trecho alterado nesta versão')].filter(Boolean).join(' · ')
        : sectionName || '';
      const type = annotationType(item);
      if (changed && item.comment) resolved += 1;
      const excerpt = item.text.trim();
      const row = element('li', 'review-item');
      row.toggleAttribute('data-highlighted', item.highlighted);
      const color = highlightColor(item.color);
      if (item.highlighted) row.dataset.highlightColor = color;
      const label = element('div', 'review-context');
      label.append(reviewStatus(changed, Boolean(item.comment)));
      label.append(element('strong', 'review-type', type), context ? ` · ${context}` : '');
      row.append(label, element('blockquote', 'review-quote', excerpt));
      if (item.comment) row.append(element('p', 'review-comment', item.comment));
      const actions = element('div', 'review-item-actions');
      if (anchor) {
        const link = element('a', 'review-source', translate('Ir para o texto', {}, 'anotação'));
        link.href = '#' + annotationHashPrefix + annotationId(item);
        actions.append(link);
      } else if (article) {
        const target = sectionAnchor(article, savedSection);
        const link = element('a', 'review-source', translate(target ? 'Ir para a seção' : 'Ir para o capítulo'));
        link.href = '#' + (target || article.id);
        actions.append(link);
      }
      // A remoção parcial só faz sentido quando o trecho tem destaque e comentário.
      if (item.highlighted && item.comment) {
        actions.append(reviewRemovalButton(item, 'Remover destaque', { highlighted: false }, 'Destaque removido.'),
          reviewRemovalButton(item, 'Excluir comentário', { comment: '' }, 'Comentário excluído.'));
      }
      actions.append(reviewRemovalButton(item, 'Excluir anotação', { highlighted: false, comment: '' }, 'Anotação excluída.'));
      row.append(actions);
      list.append(row);
      const status = translate(reviewStatusLabel(changed, Boolean(item.comment)));
      const entry = [`${++number}. ${type} (${status})${context ? ` — ${context}` : ''}`, `“${excerpt}”`];
      if (item.comment) entry.push(`${translate('Comentário')}\n${item.comment}`);
      reportItems.push(entry.join('\n'));
      exportItems.push({
        chapter: id, chapterTitle: title, section: sectionName, start: item.start,
        text: item.text, highlighted: item.highlighted, comment: item.comment,
        ...(item.highlighted ? { color } : {})
      });
    }
    fragment.append(section);
    report.push(`${title}\n\n${reportItems.join('\n\n')}`);
  }
  reviewList.replaceChildren(fragment);
  const empty = !annotations.length;
  reviewText = empty ? '' : report.join('\n\n');
  reviewAnnotations = exportItems;
  reviewCopy.disabled = empty;
  reviewDownload.disabled = empty;
  reviewEmpty.hidden = !empty;
  reviewCount.hidden = empty;
  reviewCount.textContent = `${comments} ${comments === 1 ? translate('comentário') : translate('comentários')} · ${highlights} ${highlights === 1 ? translate('destaque') : translate('destaques')}` +
    (resolved ? ` · ${resolved} ${resolved === 1 ? translate('provavelmente resolvida') : translate('provavelmente resolvidas')}` : '');
  reviewFeedback.textContent = '';
  reviewFallback.hidden = true;
}

async function copyReview() {
  const payload = reviewText;
  if (!payload || reviewPage.hidden) return;
  const copied = await copyWithFallback(payload, reviewFallback, reviewCopy,
    () => !reviewPage.hidden && reviewText === payload);
  if (copied === null) return;
  reviewFeedback.textContent = copied ? translate('Anotações copiadas. Agora você pode colá-las em uma mensagem.')
    : translate('Texto selecionado. Use Ctrl+C ou ⌘C para copiar.');
}

function downloadReview() {
  if (reviewPage.hidden || !reviewAnnotations.length) return;
  const payload = { version: annotationExportVersion, language, annotations: reviewAnnotations };
  const file = new Blob([JSON.stringify(payload, null, 2) + '\n'], { type: 'application/json' });
  const url = URL.createObjectURL(file);
  const link = element('a');
  link.href = url;
  link.download = `granulify-annotations-${language.toLowerCase()}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  reviewFeedback.textContent = translate('Download iniciado.');
}

function saveImportedAnnotations(items) {
  syncStoredAnnotations();
  const existing = new Set(annotations.map(annotationKey));
  let imported = 0;
  let skipped = 0;
  let failed = 0;
  for (const { chapter, start, text, highlighted, comment, section, color } of items) {
    const item = { chapter, start, text, highlighted, comment, section: typeof section === 'string' ? section : null };
    if (highlighted) item.color = highlightColor(color);
    const key = annotationKey(item);
    try {
      if (existing.has(key) || localStorage.getItem(key) !== null) {
        skipped += 1;
        continue;
      }
      localStorage.setItem(key, JSON.stringify(item));
    } catch {
      failed += 1;
      continue;
    }
    annotations.push(item);
    existing.add(key);
    imported += 1;
  }
  return { imported, skipped, failed };
}

async function importReview(file) {
  let payload;
  try {
    payload = JSON.parse(await file.text());
  } catch {
    return translate('Não foi possível ler o arquivo JSON.');
  }
  if (payload?.version !== annotationExportVersion || !['pt-BR', 'en'].includes(payload.language) ||
      !Array.isArray(payload.annotations) || !payload.annotations.every(isAnnotation)) {
    return translate('Selecione um JSON de anotações exportado pelo webbook.');
  }
  if (payload.language !== language) {
    return translate('Este arquivo é da edição em outro idioma. Abra essa edição para importá-lo.');
  }
  if (!payload.annotations.length) return translate('O arquivo não contém anotações.');

  const { imported, skipped, failed } = saveImportedAnnotations(payload.annotations);
  if (!reviewPage.hidden) renderReview();
  else if (chapter) updateAnnotations();

  const summary = [translate(imported === 1 ? '1 anotação importada.' : '{count} anotações importadas.', { count: imported })];
  if (skipped) summary.push(translate(skipped === 1 ? '1 anotação já existente.' : '{count} anotações já existentes.', { count: skipped }));
  if (failed) summary.push(translate('Não foi possível salvar {count} no navegador.', { count: failed }));
  return summary.join(' ');
}

function updateProgress() {
  const available = document.documentElement.scrollHeight - window.innerHeight;
  const pct = available > 0 ? Math.min(1, Math.max(0, window.scrollY / available)) : 0;
  $('#progress').style.transform = `scaleX(${pct})`;
  positionEntryPopup();
  positionQuote();
  scrollQueued = false;
}

function setReviewVisible(visible) {
  if (visible) window.WEBBOOK_FIGURE_PLAYBACK?.pause();
  reviewPage.hidden = !visible;
  reader.hidden = visible;
  readingProgress.hidden = visible;
  lineToggle.hidden = visible;
  skipLink.href = visible ? '#anotacoes' : '#leitura';
  skipLink.textContent = visible ? translate('Ir para as anotações') : translate('Ir para o texto');
  if (visible) reviewLink.setAttribute('aria-current', 'page');
  else reviewLink.removeAttribute('aria-current');
}

function showReader(active) {
  const returning = !reviewPage.hidden;
  if (returning) setReviewVisible(false);
  if (returning && active === chapter) {
    links[chapters.indexOf(chapter)].setAttribute('aria-current', 'page');
    document.title = chapter.dataset.title + ' · Granulify Webbook';
    updateAnnotations();
    updateTableOverflow();
  }
  setChapter(active);
}

function updateLanguageLink() {
  if (!languageLink) return;
  const hash = location.hash.startsWith('#' + annotationHashPrefix) ? '#' + chapter.id : location.hash;
  languageLink.href = alternateEdition + hash;
}

function route() {
  if (figurePreview.open) {
    figurePreviewOpener = undefined;
    figurePreview.close();
  }
  closeEntryPopup({ restore: false });
  let id = location.hash.slice(1);
  try { id = decodeURIComponent(id); } catch { id = ''; }
  if (id === reviewPage.id) {
    closeQuote();
    setDrawer(undefined, { restore: false });
    setReviewVisible(true);
    $('#navigation [aria-current]')?.removeAttribute('aria-current');
    document.title = translate('Anotações · Granulify Webbook');
    syncStoredAnnotations();
    renderReview();
    updateLanguageLink();
    reviewPage.focus({ preventScroll: true });
    window.scrollTo(0, 0);
    return;
  }
  const noteId = id.startsWith(annotationHashPrefix) ? id.slice(annotationHashPrefix.length) : '';
  const note = noteId ? annotations.find((item) => annotationId(item) === noteId) : undefined;
  const noteChapter = noteId ? chaptersById.get(noteId.split(':', 1)[0]) : undefined;
  const destination = document.getElementById(id);
  const active = noteChapter || destination?.closest('.chapter') ||
    (id === 'leitura' && chapter) || $('#capitulo-1');
  const fromReview = !reviewPage.hidden;
  showReader(active);
  updateLanguageLink();
  requestAnimationFrame(() => {
    if (!reviewPage.hidden || chapter !== active) return;
    if (fromReview) reader.focus({ preventScroll: true });
    if (noteChapter) {
      const anchor = annotationRanges.get(note);
      const rect = anchor && [...anchor.range.getClientRects()].find(({ width, height }) => width > 0 && height > 0);
      const offset = $('.masthead').getBoundingClientRect().bottom + 24;
      window.scrollTo(0, rect ? window.scrollY + rect.top - offset : 0);
    } else if (!id || id === 'inicio' || destination === active) {
      window.scrollTo(0, 0);
    } else if (destination?.matches('tr')) {
      destination.scrollIntoView({ block: 'start' });
    } else if (destination) {
      const visible = destination.closest('.table-figure') ||
        destination.closest('.formula-frame, h2, h3, h4, aside.footnote-text, figure, .table-scroll') || destination;
      visible.scrollIntoView({ block: 'start' });
    }
    updateProgress();
  });
}

function goTo(id) {
  if (location.hash === '#' + id) route();
  else location.hash = id;
}

function getSearchIndex() {
  if (searchIndex) return searchIndex;
  searchIndex = chapters.flatMap((article) => {
    let count = 0;
    return $$('h2,h3,h4,h5,p,figcaption,caption,.thebibliography dd', article).flatMap((node) => {
      const text = tidy(node.textContent);
      if (text.length < 12 || node.closest('.chapter-badge')) return [];
      const heading = /^H[2-5]$/.test(node.tagName);
      const id = node.id || (heading && $('[id]', node)?.id) || (node.id = article.id + '-passagem-' + ++count);
      return [{ id, text, normalized: normalize(text), context: article.dataset.title, heading }];
    });
  });
  return searchIndex;
}

function searchResults() {
  const query = normalize(tidy(searchInput.value));
  const results = $('#search-results');
  results.replaceChildren();
  const code = codeAliases[query.toUpperCase()] || query.toUpperCase();
  const exactCode = codeLabels.has(code);
  if (query.length < 2 && !exactCode) {
    results.append(element('p', 'empty', translate('Digite pelo menos dois caracteres para buscar.')));
    return;
  }
  const tokens = query.split(' ');
  const matches = (text) => tokens.every((token) => text.includes(token));
  const matchPriority = ({ entry }) => entry.titulo === code ? 2 : Number(normalize(entry.titulo).includes(query));
  const guide = searchEntries.filter(({ entry, text }) => exactCode ? entry.code?.toUpperCase() === code : matches(text))
    .sort((a, b) => matchPriority(b) - matchPriority(a))
    .slice(0, 5);
  const passages = (query.length >= 2 ? getSearchIndex() : []).filter(({ normalized }) => matches(normalized))
    .sort((a, b) => Number(b.heading) - Number(a.heading)).slice(0, 10);
  if (guide.length) {
    results.append(element('h3', 'list-heading', translate('No guia')), ...guide.map(guideItem));
  }
  if (passages.length) {
    results.append(element('h3', 'list-heading', translate('No texto')));
    for (const passage of passages) {
      const link = element('a', 'search-result');
      const match = passage.normalized.indexOf(tokens[0]);
      const start = Math.max(0, match - 40);
      const end = Math.min(passage.text.length, start + 155);
      const excerpt = (start ? '…' : '') + passage.text.slice(start, end) + (end < passage.text.length ? '…' : '');
      link.href = '#' + passage.id;
      markTablePreview(link);
      link.append(element('strong', '', passage.context), element('span', '', excerpt));
      results.append(link);
    }
  }
  if (!guide.length && !passages.length) results.append(element('p', 'empty', translate('Nenhum resultado para esta busca.')));
}

function openSearch() {
  if (searchDialog.open) return;
  closeQuote();
  closeEntryPopup({ restore: false });
  setDrawer(undefined, { restore: false });
  searchDialog.showModal();
  searchInput.select();
  searchResults();
}

function hasSeenTutorial() {
  for (const storage of ['localStorage', 'sessionStorage']) {
    try {
      if (window[storage].getItem(tutorialSeenKey) === '1') return true;
    } catch { /* O armazenamento pode estar bloqueado em arquivos locais. */ }
  }
  return false;
}

function showTutorialStep(index) {
  tutorialStep = index;
  for (const [i, step] of tutorialSteps.entries()) step.hidden = i !== index;
  tutorialProgress.textContent = translate('Etapa {step} de {total}', { step: index + 1, total: tutorialSteps.length });
  tutorialBack.disabled = index === 0;
  tutorialNext.textContent = index === tutorialSteps.length - 1 ? translate('Concluir') : translate('Avançar');
  tutorialDialog.scrollTop = 0;
  $('h3', tutorialSteps[index]).focus({ preventScroll: true });
}

function openTutorial() {
  if (tutorialDialog.open || searchDialog.open) return;
  closeQuote();
  closeEntryPopup({ restore: false });
  setDrawer(undefined, { restore: false });
  tutorialDialog.showModal();
  showTutorialStep(0);
  for (const storage of ['localStorage', 'sessionStorage']) {
    try {
      window[storage].setItem(tutorialSeenKey, '1');
      break;
    } catch { /* Tenta o armazenamento da sessão se necessário. */ }
  }
}

function isPlainClick(event) {
  return event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

bookChapters.addEventListener('click', (event) => {
  if (event.defaultPrevented || !isPlainClick(event)) return;
  const link = event.target.closest('a[href]');
  const figure = link && linkedFigure(link);
  if (!figure) return;
  event.preventDefault();
  openFigurePreview(figure, link);
});

document.addEventListener('click', (event) => {
  if (event.defaultPrevented) return;
  const link = event.target.closest('a[href^="#"]');
  if (link && isPlainClick(event)) {
    const destination = linkedDestination(link);
    const table = tableForDestination(destination);
    if (table) {
      event.preventDefault();
      openTablePreview(table, destination, link);
      return;
    }
    const equation = equationForDestination(destination);
    if (equation) {
      event.preventDefault();
      openEquationPreview(equation, link);
      return;
    }
    if (destination && figurePreview.open && figurePreview.contains(link)) {
      event.preventDefault();
      goFromPreview(destination.id);
      return;
    }
  }
  if (figurePreview.contains(event.target)) return;
  const trigger = event.target.closest('[data-entry]');
  if (trigger) {
    const { category, entry } = trigger.dataset;
    if (searchDialog.open) {
      searchDialog.close();
      showEntry(category, entry, searchButton);
    } else if (entryPopup.contains(trigger)) {
      showEntry(category, entry, entryAnchor);
    } else if (entryAnchor === trigger) {
      closeEntryPopup();
    } else {
      showEntry(category, entry, bookChapters.contains(trigger) ? trigger : undefined);
    }
    return;
  }
  if (!entryPopup.contains(event.target)) closeEntryPopup({ restore: false });
  if (link) {
    if (searchDialog.open) searchDialog.close();
    if (openDrawer === 'contents' || (openDrawer === 'guide' && link.classList.contains('guide-index-link'))) {
      setDrawer(undefined, { restore: false });
    }
    if (link.hash === location.hash) route();
  }
});

$('.guide-tabs').addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (button) chooseCategory(button.dataset.category);
});
filter.addEventListener('input', () => {
  detail.hidden = true;
  guideList.hidden = false;
  showList();
});
drawerButtons.contents.addEventListener('click', () => {
  if (narrowContents.matches) {
    setDrawer(openDrawer === 'contents' ? undefined : 'contents');
    return;
  }
  contentsCollapsed = !contentsCollapsed;
  updateContentsLayout();
  updateTableOverflow();
  queueLineNumbers();
  updateProgress();
});
lineToggle.addEventListener('click', () => {
  linesVisible = !linesVisible;
  lineToggle.setAttribute('aria-pressed', String(linesVisible));
  lineToggle.title = linesVisible ? translate('Ocultar números de linha') : translate('Mostrar números de linha');
  bookChapters.classList.toggle('with-line-numbers', linesVisible);
  lineNumbers.hidden = !linesVisible;
  if (!linesVisible) {
    numberedLines = [];
    lineNumbers.replaceChildren();
  }
  queueLineNumbers();
  updateProgress();
});
lineNumbers.addEventListener('click', (event) => {
  const button = event.target.closest('.line-number');
  if (!button) return;
  setLineTabStop(button);
  markReadingLine(button);
});
lineNumbers.addEventListener('keydown', (event) => {
  const button = event.target.closest('.line-number');
  if (!button) return;
  const next = {
    ArrowUp: button.previousElementSibling,
    ArrowDown: button.nextElementSibling,
    Home: lineNumbers.firstElementChild,
    End: lineNumbers.lastElementChild
  }[event.key];
  if (!next) return;
  event.preventDefault();
  setLineTabStop(next);
  next.focus();
});
resumeReading.addEventListener('click', () => {
  restoreReadingMark();
  $('#leitura').focus({ preventScroll: true });
});
reviewCopy.addEventListener('click', copyReview);
reviewDownload.addEventListener('click', downloadReview);
reviewImport.addEventListener('click', () => reviewFile.click());
reviewFile.addEventListener('change', async () => {
  const file = reviewFile.files[0];
  reviewFile.value = '';
  if (!file || reviewImport.disabled || reviewPage.hidden) return;
  reviewImport.disabled = true;
  try {
    reviewFeedback.textContent = await importReview(file);
  } finally {
    reviewImport.disabled = false;
    if (!reviewPage.hidden && document.activeElement === document.body) reviewImport.focus({ preventScroll: true });
  }
});
drawerButtons.guide.addEventListener('click', () => setDrawer(openDrawer === 'guide' ? undefined : 'guide'));
$$('[data-close]').forEach((button) => button.addEventListener('click', () => setDrawer(undefined)));
$('#drawer-backdrop').addEventListener('click', () => setDrawer(undefined));
searchButton.addEventListener('click', openSearch);
entryPopup.addEventListener('toggle', positionEntryPopup, true);
$('[data-close-dialog]').addEventListener('click', () => searchDialog.close());
$('#search-form').addEventListener('submit', (event) => event.preventDefault());
searchInput.addEventListener('input', searchResults);
searchDialog.addEventListener('click', (event) => { if (event.target === searchDialog) searchDialog.close(); });
$('#close-figure-preview').addEventListener('click', () => figurePreview.close());
function goFromPreview(id) {
  figurePreviewOpener = undefined;
  figurePreview.close();
  if (searchDialog.open) searchDialog.close();
  closeEntryPopup({ restore: false });
  setDrawer(undefined, { restore: false });
  reader.focus({ preventScroll: true });
  goTo(id);
}
figurePreviewSource.addEventListener('click', (event) => {
  if (!isPlainClick(event)) return;
  event.preventDefault();
  goFromPreview(figurePreviewSource.hash.slice(1));
});
// A simulação pede para fechar a janela quando o leitor tecla Esc dentro do iframe.
window.addEventListener('message', (event) => {
  const frame = $('.simulation-frame', figurePreviewStage);
  if (frame && event.source === frame.contentWindow && event.data?.type === 'granulify-simulacao' &&
      event.data.action === 'close') figurePreview.close();
});
figurePreview.addEventListener('close', () => {
  if (figurePreview.open) return;
  pauseFigurePreview?.();
  pauseFigurePreview = undefined;
  figurePreviewStage.replaceChildren();
  figurePreviewControls.replaceChildren();
  figurePreview.classList.remove('table-preview', 'equation-preview', 'simulation-preview');
  figurePreviewOpener?.focus({ preventScroll: true });
  figurePreviewOpener = undefined;
});
tutorialButton.addEventListener('click', openTutorial);
$('#close-tutorial').addEventListener('click', () => tutorialDialog.close());
$('#skip-tutorial').addEventListener('click', () => tutorialDialog.close());
tutorialBack.addEventListener('click', () => showTutorialStep(tutorialStep - 1));
tutorialNext.addEventListener('click', () => {
  if (tutorialStep === tutorialSteps.length - 1) tutorialDialog.close();
  else showTutorialStep(tutorialStep + 1);
});

document.addEventListener('selectionchange', queueQuote);
document.addEventListener('pointerdown', (event) => {
  if (quotePopup.contains(event.target)) return;
  closeQuote();
  selectingWithMouse = event.pointerType === 'mouse' && Boolean(chapter?.contains(event.target));
});
for (const type of ['pointerup', 'pointercancel']) {
  window.addEventListener(type, () => {
    if (!selectingWithMouse) return;
    selectingWithMouse = false;
    queueQuote();
  });
}
$('#close-quote').addEventListener('click', () => closeQuote({ restore: true }));
quoteCopy.addEventListener('click', copyQuote);
quoteHighlight.addEventListener('click', () => {
  const highlighted = !activeQuote?.annotation?.highlighted;
  quoteHighlight.focus({ preventScroll: true });
  saveAnnotation({ highlighted }, highlighted ? translate('Trecho destacado.') : translate('Destaque removido.'));
});
quoteHighlightColors.addEventListener('click', (event) => {
  const swatch = event.target.closest('button[data-highlight-color]');
  if (!swatch || !activeQuote || swatch.getAttribute('aria-pressed') === 'true') return;
  const message = activeQuote.annotation?.highlighted ? 'Cor do destaque alterada.' : 'Trecho destacado.';
  swatch.focus({ preventScroll: true });
  saveAnnotation({ highlighted: true, color: swatch.dataset.highlightColor }, translate(message));
});
quoteCommentToggle.addEventListener('click', () => {
  const open = quoteCommentForm.hidden;
  showCommentEditor(open);
  if (open) quoteComment.focus();
});
quoteCommentForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const comment = quoteComment.value.trim();
  if (!comment) {
    quoteFeedback.textContent = translate('Escreva um comentário para salvar.');
    quoteComment.focus();
    return;
  }
  event.submitter?.focus({ preventScroll: true });
  quoteComment.value = comment;
  saveAnnotation({ comment }, translate('Comentário salvo.'));
});
quoteCommentRemove.addEventListener('click', () => {
  if (!activeQuote?.annotation?.comment) return;
  quoteComment.value = '';
  quoteCommentToggle.focus({ preventScroll: true });
  showCommentEditor(false);
  saveAnnotation({ comment: '' }, translate('Comentário excluído.'));
});
quoteAnnotations.addEventListener('change', () => {
  const group = activeQuote?.group;
  const item = group?.[Number(quoteAnnotations.value)];
  if (item) openSavedAnnotation(item, group, false);
});

document.addEventListener('keydown', (event) => {
  if (themeDialog.open || tutorialDialog.open || figurePreview.open) return;
  if (event.key === 'Escape' && entryAnchor) closeEntryPopup();
  if (event.key === 'Escape' && activeQuote) closeQuote({ restore: true });
  if (event.key === 'Tab' && !event.shiftKey && !quotePopup.hidden &&
      (event.target === document.body || chapter?.contains(event.target))) {
    event.preventDefault();
    quoteCopy.focus({ preventScroll: true });
  }
  if (event.key === 'Escape' && openDrawer) setDrawer(undefined);
  if (event.key === '/' && !event.target.closest('input, textarea, [contenteditable]')) {
    event.preventDefault();
    openSearch();
  }
  if (event.key === 'Tab' && openDrawer) {
    const controls = $$('button, a[href], input, summary', panels[openDrawer])
      .filter((control) => !control.disabled && control.getClientRects().length);
    if (event.shiftKey && document.activeElement === controls[0]) {
      event.preventDefault();
      controls.at(-1)?.focus();
    } else if (!event.shiftKey && document.activeElement === controls.at(-1)) {
      event.preventDefault();
      controls[0]?.focus();
    }
  }
});

narrowContents.addEventListener('change', () => {
  if (!narrowContents.matches && openDrawer === 'contents') setDrawer(undefined);
  updateContentsLayout();
});
window.addEventListener('hashchange', route);
window.addEventListener('storage', (event) => {
  if (reviewPage.hidden || (event.key !== null && !event.key.startsWith(annotationKeyPrefix))) return;
  syncStoredAnnotations();
  renderReview();
});
window.addEventListener('scroll', () => {
  if (!scrollQueued) {
    scrollQueued = true;
    requestAnimationFrame(updateProgress);
  }
}, { passive: true });
function refreshChapterLayout() {
  queueLineNumbers();
  updateTableOverflow();
  if (activeQuote) quoteContext.textContent = quoteReference(activeQuote.range);
  updateProgress();
}

window.addEventListener('resize', refreshChapterLayout);
window.addEventListener('reading-layout-change', refreshChapterLayout);
if ('ResizeObserver' in window) {
  new ResizeObserver(refreshChapterLayout).observe(bookChapters);
}
updateContentsLayout();
for (const wrapper of $$('.rotatebox', bookChapters)) {
  if ($('table.tabular, table.longtable', wrapper)) wrapper.replaceWith(...wrapper.childNodes);
}
for (const table of $$('table.tabular, table.longtable', bookChapters)) formatTable(table);
for (const tab of guideTabs) tab.prepend(guideIcon(tab.dataset.category));
showList();
paintReadingMark();
const initialHash = location.hash;
const reloaded = performance.getEntriesByType?.('navigation')[0]?.type === 'reload';
const reviewDestination = initialHash === '#anotacoes' || initialHash.startsWith('#' + annotationHashPrefix);
if (!reviewDestination && readingMark &&
    (reloaded || !initialHash || initialHash === '#inicio' || initialHash === '#' + readingMark.chapter)) {
  history.scrollRestoration = 'manual';
  restoreReadingMark();
} else {
  route();
}
window.addEventListener('load', () => {
  if (!hasSeenTutorial()) openTutorial();
}, { once: true });
