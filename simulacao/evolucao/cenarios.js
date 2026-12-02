'use strict';

// Trajetórias fictícias de uma loja online, nove ciclos cada.
// `values` traz a variação de cada ciclo já resumida por indicador (I1–I4) e orientada: positivo é favorável.
// Os rótulos do GSM não ficam aqui: NB, TV, SS, piso, faixas e regime de cada ciclo vêm prontos de leituras.js.
const Cenarios = (() => {
  const { t } = GSMText;

  return {
    saturacao: {
      kind: t('Divisão', 'Split'),
      label: t('Até saturar', 'Until saturation'),
      start: {
        services: ['Catálogo', 'Carrinho', 'Checkout', 'Conta'],
        team: 12,
        title: t('Quatro serviços e uma equipe de 12 pessoas.', 'Four services and a team of 12 people.'),
        text: t('A equipe vai dividir serviços ciclo após ciclo, quase sem crescer. O GSM precisa de pelo menos três ciclos anteriores para montar a régua do sistema antes de classificar qualquer mudança.',
          'The team will split services cycle after cycle while barely growing. The GSM needs at least three prior cycles to build the system\'s own yardstick before it can classify any change.')
      },
      steps: [
        {
          change: { from: ['Checkout'], to: ['Pedidos', 'Pagamentos'] }, team: 12, values: [.08, .06, -.03, -.02],
          title: t('Checkout vira Pedidos e Pagamentos.', 'Checkout becomes Orders and Payments.'),
          text: t('Equipe e entrega melhoram. Código e operação pioram um pouco. Ainda não há histórico para comparar, então o ciclo entra na régua.',
            'Team and delivery improve. Code and operations get slightly worse. There is no history to compare against yet, so the cycle goes into the yardstick.')
        },
        {
          change: { from: ['Catálogo'], to: ['Catálogo', 'Estoque'] }, team: 13, values: [-.07, .03, -.06, .04],
          title: t('Estoque sai do Catálogo.', 'Inventory splits off from Catalog.'),
          text: t('Desta vez, a equipe e o código pioram. A régua ganha um ciclo desfavorável, o que também é informação.',
            'This time, team and code get worse. The yardstick gains an unfavorable cycle, which is information too.')
        },
        {
          change: { from: ['Pedidos'], to: ['Pedidos', 'Frete'] }, team: 14, values: [.05, -.04, .06, -.03],
          title: t('Frete ganha serviço próprio.', 'Shipping gets its own service.'),
          text: t('Os sinais ficam divididos. Com este ciclo, já há três ciclos anteriores e a régua fica pronta para o próximo.',
            'The signals are split. With this cycle there are three prior cycles, so the yardstick is ready for the next one.')
        },
        {
          change: { from: ['Pagamentos'], to: ['Pagamentos', 'Antifraude'] }, team: 14, values: [.12, .15, .06, .02],
          title: t('Antifraude sai de Pagamentos.', 'Fraud check splits off from Payments.'),
          text: t('Os quatro indicadores melhoram de uma vez. O escore vai ao topo da régua.',
            'All four indicators improve at once. The score goes to the top of the yardstick.')
        },
        {
          change: { from: ['Conta'], to: ['Conta', 'Notificações'] }, team: 15, values: [.10, .09, -.02, .01],
          title: t('Notificações sai de Conta.', 'Notifications splits off from Account.'),
          text: t('Equipe e entrega seguem melhorando. O código piora um pouco, mas o saldo continua alto.',
            'Team and delivery keep improving. Code gets slightly worse, but the balance stays high.')
        },
        {
          change: { from: ['Carrinho'], to: ['Carrinho', 'Cupons'] }, team: 15, values: [.07, .06, -.02, -.06],
          title: t('Cupons sai do Carrinho.', 'Coupons splits off from Cart.'),
          text: t('Ainda há ganhos na equipe e na entrega, mas a operação começa a pesar. O escore fica entre as faixas.',
            'Team and delivery still gain, but operations start to weigh in. The score lands between the bands.')
        },
        {
          change: { from: ['Pagamentos'], to: ['Autorização', 'Estorno'] }, team: 15, values: [-.09, -.12, .02, -.10],
          title: t('Pagamentos vira Autorização e Estorno.', 'Payments becomes Authorization and Refunds.'),
          text: t('São 11 serviços para 15 pessoas. Coordenar as mudanças custa mais, a entrega perde ritmo e a operação piora.',
            'That is 11 services for 15 people. Coordinating changes costs more, delivery slows down, and operations get worse.')
        },
        {
          change: { from: ['Autorização', 'Estorno'], to: ['Pagamentos'] }, team: 15, values: [.10, .07, .03, -.02],
          title: t('A equipe une Autorização e Estorno de volta.', 'The team merges Authorization and Refunds back together.'),
          text: t('Com um serviço a menos, a coordenação diminui e os sinais voltam a melhorar.',
            'With one service fewer, coordination drops and the signals improve again.')
        },
        {
          change: null, team: 15, values: [.01, -.005, .004, .002],
          title: t('Um ciclo sem mudanças na arquitetura.', 'A cycle with no architecture changes.'),
          text: t('A contagem fica em 10 e as métricas quase não se movem. A intensidade não chega ao piso do histórico.',
            'The count stays at 10 and the metrics barely move. The intensity does not reach the historical floor.')
        }
      ]
    },

    crescimento: {
      kind: t('Divisão', 'Split'),
      label: t('Equipe cresce junto', 'Team grows too'),
      start: {
        services: ['Catálogo', 'Carrinho', 'Checkout', 'Conta'],
        team: 12,
        title: t('Os mesmos quatro serviços, mas a equipe vai crescer.', 'The same four services, but the team will grow.'),
        text: t('A cada divisão, chegam três pessoas. A proporção de pessoas por serviço fica estável durante toda a trajetória.',
          'Three people join with every split. The number of people per service stays steady throughout.')
      },
      steps: [
        {
          change: { from: ['Checkout'], to: ['Pedidos', 'Pagamentos'] }, team: 15, values: [.08, .06, -.03, -.02],
          title: t('Checkout vira Pedidos e Pagamentos.', 'Checkout becomes Orders and Payments.'),
          text: t('Equipe e entrega melhoram, código e operação pioram um pouco. O ciclo entra na régua.',
            'Team and delivery improve, code and operations get slightly worse. The cycle goes into the yardstick.')
        },
        {
          change: { from: ['Catálogo'], to: ['Catálogo', 'Estoque'] }, team: 18, values: [-.05, .04, -.06, .03],
          title: t('Estoque sai do Catálogo.', 'Inventory splits off from Catalog.'),
          text: t('As pessoas novas ainda estão se ambientando. Equipe e código pioram neste ciclo.',
            'The new people are still settling in. Team and code get worse this cycle.')
        },
        {
          change: { from: ['Pedidos'], to: ['Pedidos', 'Frete'] }, team: 21, values: [.05, -.04, .06, -.03],
          title: t('Frete ganha serviço próprio.', 'Shipping gets its own service.'),
          text: t('Sinais divididos. Com três ciclos anteriores, a régua fica pronta.',
            'Mixed signals. With three prior cycles, the yardstick is ready.')
        },
        {
          change: { from: ['Pagamentos'], to: ['Pagamentos', 'Antifraude'] }, team: 24, values: [.09, .11, .04, -.01],
          title: t('Antifraude sai de Pagamentos, com um time próprio.', 'Fraud check splits off from Payments, with its own team.'),
          text: t('Quem cuida do serviço novo chegou junto com ele. Equipe, entrega e código melhoram.',
            'The people who run the new service arrived with it. Team, delivery, and code improve.')
        },
        {
          change: { from: ['Conta'], to: ['Conta', 'Notificações'] }, team: 27, values: [.07, .10, .05, .02],
          title: t('Notificações sai de Conta.', 'Notifications splits off from Account.'),
          text: t('Os quatro indicadores melhoram. Cada serviço continua com cerca de três pessoas.',
            'All four indicators improve. Each service still has about three people.')
        },
        {
          change: { from: ['Carrinho'], to: ['Carrinho', 'Cupons'] }, team: 30, values: [.06, .08, .05, -.02],
          title: t('Cupons sai do Carrinho.', 'Coupons splits off from Cart.'),
          text: t('Na trajetória “Até saturar”, este era o ciclo da saturação. Aqui, o saldo segue alto.',
            'In the “Until saturation” trajectory, this was the saturation cycle. Here, the balance stays high.')
        },
        {
          change: { from: ['Catálogo'], to: ['Catálogo', 'Busca'] }, team: 33, values: [.08, .07, .04, .01],
          title: t('Busca sai do Catálogo.', 'Search splits off from Catalog.'),
          text: t('São 11 serviços, mas também 33 pessoas. A coordenação não pesa como antes.',
            'That is 11 services, but also 33 people. Coordination does not weigh as it did before.')
        },
        {
          change: { from: ['Catálogo'], to: ['Catálogo', 'Avaliações'] }, team: 36, values: [.05, .09, .05, -.01],
          title: t('Avaliações sai do Catálogo.', 'Reviews splits off from Catalog.'),
          text: t('Entrega e código continuam melhorando. A operação fica praticamente estável.',
            'Delivery and code keep improving. Operations stay roughly flat.')
        },
        {
          change: { from: ['Busca'], to: ['Busca', 'Recomendações'] }, team: 39, values: [.07, .06, .05, .02],
          title: t('Recomendações sai da Busca.', 'Recommendations splits off from Search.'),
          text: t('Treze serviços, todos com saldo favorável. A granularidade acompanhou o tamanho da equipe.',
            'Thirteen services, all with a favorable balance. Granularity kept pace with the size of the team.')
        }
      ]
    },

    uniao: {
      kind: t('União', 'Merge'),
      label: t('União demais', 'Too much merging'),
      start: {
        services: ['Catálogo', 'Avaliações', 'Busca', 'Carrinho', 'Cupons', 'Pedidos', 'Frete', 'Pagamentos', 'Estorno', 'Antifraude', 'Conta', 'Notificações'],
        team: 12,
        title: t('Doze serviços para 12 pessoas.', 'Twelve services for 12 people.'),
        text: t('Cada pessoa responde por um serviço. A equipe decide unir serviços para reduzir o trabalho de coordenação.',
          'Each person looks after one service. The team decides to merge services to reduce coordination work.')
      },
      steps: [
        {
          change: { from: ['Catálogo', 'Avaliações'], to: ['Catálogo'] }, team: 12, values: [.06, .04, -.03, .02],
          title: t('Avaliações volta para o Catálogo.', 'Reviews moves back into Catalog.'),
          text: t('Equipe e entrega melhoram. Ainda não há histórico, então o ciclo entra na régua.',
            'Team and delivery improve. There is no history yet, so the cycle goes into the yardstick.')
        },
        {
          change: { from: ['Pagamentos', 'Estorno'], to: ['Pagamentos'] }, team: 12, values: [-.05, .03, .04, -.06],
          title: t('Estorno volta para Pagamentos.', 'Refunds moves back into Payments.'),
          text: t('Sinais divididos: a equipe e a operação pioram, entrega e código melhoram.',
            'Mixed signals: team and operations get worse, delivery and code improve.')
        },
        {
          change: { from: ['Carrinho', 'Cupons'], to: ['Carrinho'] }, team: 12, values: [.04, -.05, .03, .06],
          title: t('Cupons volta para o Carrinho.', 'Coupons moves back into Cart.'),
          text: t('Com três ciclos anteriores, a régua fica pronta para o próximo.',
            'With three prior cycles, the yardstick is ready for the next one.')
        },
        {
          change: { from: ['Catálogo', 'Busca'], to: ['Catálogo'] }, team: 12, values: [.10, .08, .05, .03],
          title: t('Busca volta para o Catálogo.', 'Search moves back into Catalog.'),
          text: t('Os quatro indicadores melhoram. Menos fronteiras, menos coordenação.',
            'All four indicators improve. Fewer boundaries, less coordination.')
        },
        {
          change: { from: ['Conta', 'Notificações'], to: ['Conta'] }, team: 12, values: [.08, .06, .04, -.01],
          title: t('Notificações volta para Conta.', 'Notifications moves back into Account.'),
          text: t('A união segue compensando. A operação fica praticamente estável.',
            'Merging still pays off. Operations stay roughly flat.')
        },
        {
          change: { from: ['Pedidos', 'Frete'], to: ['Pedidos'] }, team: 12, values: [.06, .05, -.05, .01],
          title: t('Frete volta para Pedidos.', 'Shipping moves back into Orders.'),
          text: t('A equipe ganha, mas o código de Pedidos fica maior e mais difícil de manter. O escore fica entre as faixas.',
            'The team gains, but the Orders code becomes larger and harder to maintain. The score lands between the bands.')
        },
        {
          change: { from: ['Pagamentos', 'Antifraude'], to: ['Pagamentos'] }, team: 12, values: [-.08, -.10, -.04, .02],
          title: t('Antifraude volta para Pagamentos.', 'Fraud check moves back into Payments.'),
          text: t('Pagamentos passa a concentrar mudanças demais. Cada implantação mexe em partes que não têm relação entre si.',
            'Payments now takes on too many changes. Every deployment touches parts that have nothing to do with each other.')
        },
        {
          change: { from: ['Carrinho', 'Pedidos'], to: ['Checkout'] }, team: 12, values: [-.12, -.09, -.06, -.03],
          title: t('Carrinho e Pedidos viram um Checkout único.', 'Cart and Orders become a single Checkout.'),
          text: t('Quatro serviços para 12 pessoas. Todos os indicadores pioram: as pessoas esbarram umas nas outras no mesmo código.',
            'Four services for 12 people. Every indicator gets worse: people keep stepping on each other in the same code.')
        },
        {
          change: { from: ['Pagamentos'], to: ['Pagamentos', 'Antifraude'] }, team: 12, values: [.07, .09, .03, .02],
          title: t('Antifraude volta a ser um serviço próprio.', 'Fraud check becomes its own service again.'),
          text: t('A equipe desfaz a última união que piorou o sistema. Os sinais voltam a melhorar.',
            'The team undoes the last merge that hurt the system. The signals improve again.')
        }
      ]
    },

    semefeito: {
      kind: t('Divisão', 'Split'),
      label: t('Mudanças sem efeito', 'Changes without effect'),
      start: {
        services: ['Catálogo', 'Carrinho', 'Pedidos', 'Pagamentos', 'Conta', 'Estoque'],
        team: 14,
        title: t('Seis serviços e uma equipe de 14 pessoas.', 'Six services and a team of 14 people.'),
        text: t('A equipe faz várias divisões pequenas. Nem toda mudança na arquitetura move as métricas o bastante para o GSM dizer algo.',
          'The team makes several small splits. Not every architecture change moves the metrics enough for the GSM to say something.')
      },
      steps: [
        {
          change: { from: ['Pedidos'], to: ['Pedidos', 'Frete'] }, team: 14, values: [.07, .05, -.04, -.03],
          title: t('Frete sai de Pedidos.', 'Shipping splits off from Orders.'),
          text: t('Equipe e entrega melhoram, código e operação pioram. O ciclo entra na régua.',
            'Team and delivery improve, code and operations get worse. The cycle goes into the yardstick.')
        },
        {
          change: { from: ['Pagamentos'], to: ['Pagamentos', 'Antifraude'] }, team: 14, values: [-.06, .04, -.05, .05],
          title: t('Antifraude sai de Pagamentos.', 'Fraud check splits off from Payments.'),
          text: t('Sinais divididos, com movimento parecido nas duas direções.',
            'Mixed signals, with similar movement in both directions.')
        },
        {
          change: { from: ['Conta'], to: ['Conta', 'Notificações'] }, team: 14, values: [.05, -.03, .06, -.04],
          title: t('Notificações sai de Conta.', 'Notifications splits off from Account.'),
          text: t('A régua fica pronta. Nestes três ciclos, a intensidade ficou perto de 4,5%.',
            'The yardstick is ready. In these three cycles, the intensity was close to 4.5%.')
        },
        {
          change: { from: ['Carrinho'], to: ['Carrinho', 'Cupons'] }, team: 14, values: [.008, -.004, .006, .002],
          title: t('Cupons sai do Carrinho.', 'Coupons splits off from Cart.'),
          text: t('As métricas mal se mexem, menos de 1%. Pode ser cedo para ver o efeito.',
            'The metrics barely move, less than 1%. It may be too early to see the effect.')
        },
        {
          change: { from: ['Catálogo'], to: ['Catálogo', 'Busca'] }, team: 14, values: [-.005, .007, .003, -.002],
          title: t('Busca sai do Catálogo.', 'Search splits off from Catalog.'),
          text: t('Mais uma divisão quase sem efeito. Repare que o piso começa a cair: o histórico agora tem ciclos parados.',
            'Another split with almost no effect. Notice the floor starting to drop: the history now includes quiet cycles.')
        },
        {
          change: null, team: 14, values: [.09, .12, .03, -.02],
          title: t('A equipe troca o processo de implantação.', 'The team changes its deployment process.'),
          text: t('Nenhum serviço muda, mas entrega e equipe melhoram bastante. O GSM vê movimento, porém não há divisão ou união para avaliar.',
            'No service changes, but delivery and team improve a lot. The GSM sees movement, but there is no split or merge to assess.')
        },
        {
          change: { from: ['Catálogo'], to: ['Catálogo', 'Avaliações'] }, team: 14, values: [.006, .004, -.003, .002],
          title: t('Avaliações sai do Catálogo.', 'Reviews splits off from Catalog.'),
          text: t('De novo, quase nada muda nas métricas. A intensidade fica abaixo do piso.',
            'Again, almost nothing changes in the metrics. The intensity stays below the floor.')
        },
        {
          change: null, team: 14, values: [.003, -.002, .004, -.001],
          title: t('Um ciclo parado.', 'A quiet cycle.'),
          text: t('Nada muda na arquitetura e as métricas também não. Sem movimento, não há leitura.',
            'Nothing changes in the architecture, and the metrics do not move either. Without movement, there is no reading.')
        },
        {
          change: { from: ['Busca'], to: ['Busca', 'Recomendações'] }, team: 14, values: [.08, .10, .03, -.01],
          title: t('Recomendações sai da Busca.', 'Recommendations splits off from Search.'),
          text: t('Desta vez, a divisão move as métricas de forma clara. Agora o GSM tem o que classificar.',
            'This time, the split clearly moves the metrics. Now the GSM has something to classify.')
        }
      ]
    }
  };
})();
