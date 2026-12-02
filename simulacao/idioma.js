// Text and locale selection for the shared interactive views.
const GSMText = (() => {
  const english = document.documentElement.lang === 'en';
  const locale = english ? 'en-US' : 'pt-BR';
  const t = (pt, en) => english ? en : pt;
  const dimensions = { I1: 'Team Efficiency', I2: 'Delivery Quality', I3: 'Code Technical Health', I4: 'Operational Risk' };
  const regimes = {
    HIST: 'Insufficient Calibration History', BE: 'Low Evidence', SM: 'No Change', EG: 'Stable/Gain', EP: 'Stable/Loss',
    DE: 'Decomposition with SS in the High Band', SD: 'Over-Decomposition', CE: 'Consolidation with SS in the High Band',
    CP: 'Consolidation with SS in the Low Band', SAT: 'Empirical Saturation'
  };
  const bands = { 'Faixa alta': 'High band', 'Faixa intermediária': 'Middle band', 'Faixa baixa': 'Low band' };
  const studyMetrics = {
    DS: ['Team members per service', 'people/service'],
    EV: ['Actual effort / estimated effort', 'ratio'],
    CHURN: ['Volume of changes', 'events/month'],
    CFR: ['Deployment failure rate', '%'],
    TC: ['Test coverage', '%'],
    CS_DENS: ['Code smell density', 'issues/KLOC'],
    CC_DENS: ['Cyclomatic complexity density', 'CC/KLOC'],
    KCOST: ['Infrastructure cost', 'thousand US$/month'],
    HRISK: ['High-risk changes', '%']
  };
  const checkoutMetrics = {
    tarefa: ['Time to complete a task', 'h'],
    coordenacao: ['Coordination hours', 'h'],
    falhas: ['Deployment failure rate', '%'],
    implantacao: ['Time to deploy a change', 'h'],
    cobertura: ['Test coverage', '%'],
    problemas: ['Code issues', 'per thousand lines'],
    complexidade: ['Code complexity', 'points per thousand lines'],
    custo: ['Infrastructure cost', 'thousand BRL'],
    ocorrencias: ['Operational incidents', 'incidents']
  };
  const checkoutCopy = {
    favoravel: {
      label: 'Split · Favorable signals',
      title: 'Delivery picked up.',
      story: 'Orders and payments can now be deployed separately. Delivery improves, but running two services takes more work.',
      question: 'What improved in delivery, and what needs to change in operations before the next split?'
    },
    adverso: {
      label: 'Split · Unfavorable signals',
      title: 'The split created friction.',
      story: 'The payments code becomes easier to maintain, but delivery slows down and coordinating two services takes more work.',
      question: 'Did the new boundary create dependencies worth investigating before splitting another service?'
    },
    misto: {
      label: 'Split · Mixed results',
      title: 'The signals point in different directions.',
      story: 'The team gains autonomy and delivers more effectively. At the same time, code issues and operational effort increase.',
      question: 'Which gains should we preserve, and which losses should we understand before attempting another split?'
    },
    pequeno: {
      label: 'Split · Little change',
      title: 'The team split the service. The metrics barely moved.',
      story: 'The indicators move slightly in a favorable direction. The change is still too small by historical standards to classify the adjustment.',
      question: 'When do we expect to see effects, and which measures should we keep tracking?'
    },
    consolidacao: {
      label: 'Merge · Favorable signals',
      title: 'This time the team merged services.',
      story: 'The team takes a different approach and merges two existing services. The metrics show the same signals as the first scenario, but the service count falls.',
      question: 'What coordination work did the merge simplify, and which operational risks still need attention?'
    }
  };

  function translateCases(cases) {
    if (!english) return cases;

    return Object.fromEntries(Object.entries(cases).map(([key, scenario]) => {
      const changes = Object.fromEntries(Object.entries(scenario.changes).map(([id, metric]) => {
        const [name, unit] = checkoutMetrics[id];
        return [id, { ...metric, name, unit }];
      }));
      const localizedDimensions = scenario.dimensions.map(dimension => ({
        ...dimension, name: dimensions[dimension.id], components: dimension.components.map(metric => changes[metric.id])
      }));
      return [key, { ...scenario, ...checkoutCopy[key], changes, dimensions: localizedDimensions, band: bands[scenario.band] }];
    }));
  }

  function translateStudyMetrics(metrics) {
    if (!english) return metrics;

    return Object.fromEntries(Object.entries(metrics).map(([id, metric]) => {
      const [name, unit] = studyMetrics[id];
      return [id, { ...metric, name, unit }];
    }));
  }

  const languageLink = document.querySelector('[data-language]');
  const languagePath = languageLink.getAttribute('href');
  let languageParams = {};
  function syncLanguage() {
    const target = new URL(languagePath, location.href);
    for (const [key, value] of Object.entries(languageParams)) {
      if (value) target.searchParams.set(key, value);
    }
    target.hash = location.hash;
    languageLink.href = target.href;
  }

  window.addEventListener('hashchange', syncLanguage);
  syncLanguage();

  return {
    t, locale, translateCases, translateStudyMetrics,
    dimension: (id, name) => t(name, dimensions[id]),
    regime: (id, name) => t(name, regimes[id]),
    setLanguageParams(params) {
      languageParams = params;
      syncLanguage();
    }
  };
})();
