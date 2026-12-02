// Nomes dos indicadores, das métricas e dos rótulos do GSM usados nas páginas.
// As páginas não calculam nada: os resultados vêm prontos dos arquivos gerados.
const GSM = {
  dimensions: [
    { id: 'I1', name: 'Eficiência da equipe', fields: ['DS', 'EV'] },
    { id: 'I2', name: 'Qualidade da entrega', fields: ['CHURN', 'CFR'] },
    { id: 'I3', name: 'Saúde técnica do código', fields: ['TC', 'CS_DENS', 'CC_DENS'] },
    { id: 'I4', name: 'Risco operacional', fields: ['KCOST', 'HRISK'] }
  ],
  metrics: {
    DS: { name: 'Integrantes por serviço', unit: 'pessoas/serviço', polarity: -1 },
    EV: { name: 'Esforço realizado / estimado', unit: 'razão', polarity: -1 },
    CHURN: { name: 'Volume de mudanças', unit: 'eventos/mês', polarity: -1 },
    CFR: { name: 'Falhas de implantação', unit: '%', polarity: -1 },
    TC: { name: 'Cobertura de testes', unit: '%', polarity: 1 },
    CS_DENS: { name: 'Densidade de problemas de código', unit: 'problemas/KLOC', polarity: -1 },
    CC_DENS: { name: 'Densidade de complexidade ciclomática', unit: 'CC/KLOC', polarity: -1 },
    KCOST: { name: 'Custo de infraestrutura', unit: 'mil US$/mês', polarity: -1 },
    HRISK: { name: 'Mudanças de alto risco', unit: '%', polarity: -1 }
  },
  names: { HIST: 'Histórico insuficiente', BE: 'Baixa evidência', SM: 'Sem mudança', EG: 'Estável/ganho', EP: 'Estável/perda', DE: 'Decomposição com SS na faixa alta', SD: 'Sobredecomposição', CE: 'Consolidação com SS na faixa alta', CP: 'Consolidação com SS na faixa baixa', SAT: 'Saturação empírica' }
};
