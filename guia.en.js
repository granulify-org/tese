window.GUIA_TESE = {
  "casos": {
    "T0": {
      "tipo": "Study Team",
      "nome": "Investments and Asset Management",
      "resumo": "Product A team accompanied for 13 months in the initial application of Granulify, during the modernization of a monolithic architecture.",
      "secao": "sub:met-contexto-inicial",
      "casosRelacionados": [
        "Product A"
      ]
    },
    "T1": {
      "tipo": "Study Team",
      "nome": "Enrollment and Participant Registration",
      "resumo": "One of the Product B teams followed for 11 months in the reapplication. In the open-loop arrangement, the team made decisions about service boundaries, and the researchers observed those decisions.",
      "secao": "sub:met-casos",
      "casosRelacionados": [
        "Product B",
        "T2"
      ]
    },
    "T2": {
      "tipo": "Study Team",
      "nome": "Collection and Management of Contributions",
      "resumo": "One of the teams of Product B accompanied for 11 months in the re-application. In closed loop, architects and staff engineers monitored the signals monthly and guided the boundary revisions.",
      "secao": "sub:met-casos",
      "casosRelacionados": [
        "Product B",
        "T1"
      ]
    },
    "Product A": {
      "tipo": "Product of the study",
      "nome": "Fixed Income Products",
      "resumo": "Subdomain of the financial institution in which Granulify was first applied, with the T0 team.",
      "secao": "sub:met-contexto-inicial",
      "casosRelacionados": [
        "T0"
      ]
    },
    "Product B": {
      "tipo": "Product of the study",
      "nome": "Fund and Pension Products",
      "resumo": "Subdomain in which Granulify was re-applied between July 2025 and May 2026. T1 and T2 operated in functional cuts distinct from that same product.",
      "secao": "sub:met-casos",
      "casosRelacionados": [
        "T1",
        "T2"
      ]
    }
  },
  "codigos": {
    "Specific objectives": {
      "secao": "sub:objetivosespecifos",
      "itens": {
        "OE1": [
          "Mapping literature",
          "It identifies criteria, metrics, actions, and granularity instruments. The monitoring gaps over time guide Granulify requirements."
        ],
        "OE2": [
          "Build Granulify",
          "Formalizes the GCS, GSM and the boundary review process with quantitative and contextual evidence."
        ],
        "OE3": [
          "Analyze the initial application",
          "Follow T0 for 13 months to examine the evolution of granularity, indicators and the use of GSM signals in revisions."
        ],
        "OE4": [
          "Evaluate re-application",
          "It examines how the signs support the revision of boundaries in T1 and T2. The perceived utility is investigated in T2."
        ]
      }
    },
    "Mapping issues": {
      "secao": "sub:tr-questoes",
      "itens": {
        "QPM0": [
          "Support for granularity management",
          "How does literature support granularity decisions throughout the life cycle?"
        ],
        "QPM1": [
          "Profile of publications",
          "How are the studies distributed by year, type and publication vehicle?"
        ],
        "QPM2": [
          "Methods and sources of evidence",
          "How do studies research and evaluate their proposals? What evidence do they use?"
        ],
        "QPM3": [
          "Contributions and artifacts",
          "What studies do they deliver? What artifacts do they describe or make available for reuse?"
        ],
        "QPM4": [
          "Decision criteria and metrics",
          "What criteria and measures do studies use to evaluate granularity and how do they combine them?"
        ]
      }
    },
    "Mapping inclusion criteria": {
      "secao": "tab:tr-inclusao",
      "linhas": /^IC\d+$/
    },
    "Exclusion criteria for mapping": {
      "secao": "tab:tr-exclusao",
      "linhas": /^EC\d+$/
    },
    "Studies included in mapping": {
      "secao": "tab:tr-corpus",
      "linhas": /^P\d{2}$/,
      "matrizes": {
        "Study target metrics": "tab:ap-metricas-mapeamento",
        "Study granularity levels": "tab:ap-niveis-mapeamento"
      }
    },
    "Mapping Extraction Dimensions": {
      "secao": "tab:tr-dimensoes",
      "itens": {
        "D1": [
          "Bibliographic metadata",
          "It records authorship, year, vehicle, type of publication and scientific community."
        ],
        "D2": [
          "Method and evidence",
          "It records the research method, the evaluation design, the sources of evidence and the period observed."
        ],
        "D3": [
          "Context, scale and domain",
          "Characterizes where the study was applied, the scale reported and the system domain."
        ],
        "D4": [
          "Contributions and artifacts",
          "It identifies the type of contribution, the artifacts described and how they are made available."
        ],
        "D5": [
          "Granularity actions",
          "It records the granularity actions and the stage of the life cycle in which they apply."
        ],
        "D6": [
          "Families of criteria",
          "It identifies the families of criteria and how they are combined to make granularity decisions."
        ],
        "D7": [
          "Continuous management and saturation",
          "It records continuous management, revision triggers and saturation according to the coding rules.",
          "The type of trigger is filled only when the study meets the C1 criterion of recurrent management."
        ]
      }
    },
    "Target mapping metrics": {
      "secao": "ap:matrizes-mapeamento",
      "itens": {
        "M01": [
          "Evolution of the number of services",
          "Follow the service count in more than a moment. For example, the transition from 18 to 17 services."
        ],
        "M02": [
          "Efficiency of planning and effort",
          "It relates planning and work performed, for example by comparing the estimated effort with the actual one."
        ],
        "M03": [
          "Relationship between team and services",
          "It relates the size of the team to the amount of services, for example in services per developer."
        ],
        "M04": [
          "Number of team members",
          "Count how many people make up the team accompanied."
        ],
        "M05": [
          "Implantation or incident recovery failures",
          "It brings together measures such as the proportion of implants that fail or the recovery time."
        ],
        "M06": [
          "Volume of changes",
          "Measure the amount of changes in a period, such as the number of change events per month."
        ],
        "M07": [
          "Test coverage",
          "Indicates how much of the code is exercised by the tests."
        ],
        "M08": [
          "Complexity and structural measures",
          "It characterizes the structure of the code, for example by its cyclomatic complexity."
        ],
        "M09": [
          "Code size",
          "Measure the extension of the code, for example in lines or thousands of lines."
        ],
        "M10": [
          "Occurrence or density of code smiles",
          "Account indications of maintenance problems or express them in relation to the size of the code."
        ],
        "M11": [
          "Vulnerability or code problems",
          "It groups vulnerability measures or problems identified in the code."
        ],
        "M12": [
          "Cost",
          "It records expenditure, e.g. the monthly infrastructure cost."
        ],
        "M13": [
          "Defects, incidents or reported failures",
          "It groups records of reported problems, such as bugs and incidents."
        ]
      }
    },
    "Granularity Levels (GCS)": {
      "secao": "sub:fund-niveis",
      "itens": {
        "G0": [
          "Monolithic application",
          "A single deployment unit, broad scope, with unexplained internal boundaries."
        ],
        "G1": [
          "Modular monolith",
          "The system is implemented as a unit. Internally, it has modules with explicit interfaces."
        ],
        "G2": [
          "Services-based architecture",
          "There are several implementation units with partial autonomy. Shared data and dependencies may require coordinated changes."
        ],
        "G3": [
          "Microbusiness capacity service",
          "It covers a business capacity, has independent implementation and responds by the data itself."
        ],
        "G4": [
          "Microservices for sub-capacity or sub-domain",
          "It serves a more specific part of the business and maintains its own implementation and data boundaries."
        ],
        "G5": [
          "Microservice focused on a function",
          "Persistent and autonomous service with scope restricted to a specific function."
        ],
        "G6": [
          "Function on demand",
          "Performs a one-time task in response to an event with limited duration in the FaaS model."
        ]
      }
    },
    "Operational criteria for mapping": {
      "secao": "tab:tr-criterios-operacionais",
      "itens": {
        "C1": [
          "Recurrent management",
          "The study proposes cycles, routines or explicit triggers to review granularity."
        ],
        "C2": [
          "Multi-criteria decision",
          "The study explicitly combines more than one quantitative or qualitative structured factor."
        ],
        "C3": [
          "Longitudinal observation",
          "The study presents empirical observations at different times, versions or periods."
        ],
        "C4": [
          "Industrial context",
          "The study presents evidence of application or research in the real industrial environment."
        ],
        "C5": [
          "Reusable instrument",
          "The study describes a method, procedure or tool so that it can be reused."
        ],
        "C6": [
          "Temporal saturation",
          "The study uses an explicit time indicator to investigate granularity saturation."
        ]
      }
    },
    "Dimensions of GSM": {
      "secao": "sec:granulify-indicadores",
      "itens": {
        "I1": [
          "Team efficiency",
          "It follows aspects such as the relationship between team and services and the comparison between planned and realized effort."
        ],
        "I2": [
          "Quality of delivery",
          "It follows the volume of changes and implementation failures to interpret the activity and stability of deliveries."
        ],
        "I3": [
          "Technical health of the code",
          "It follows measures such as test coverage, complexity and code problems."
        ],
        "I4": [
          "Operational risk",
          "Follows costs and signs of exposure or occurrences, such as bugs, as the case studied."
        ]
      }
    },
    "Initial application assumptions": {
      "secao": "sub:questoes_pesquisa",
      "itens": {
        "HB1": [
          "Diagnostic hypothesis",
          "It investigates whether boundary changes without systematic management follow quality, maintenance and operation problems."
        ],
        "HB2": [
          "Intervention hypothesis",
          "It investigates how to use evidence to support divisional and uniting decisions and promote quality and maintenance."
        ]
      }
    },
    "Re-application issues": {
      "secao": "sub:questoes_pesquisa",
      "itens": {
        "QP1": [
          "Trajectories and context",
          "It compares the evolution of granularity in T1 and T2 and considers the differences in scope and maturity."
        ],
        "QP2": [
          "Location of injury",
          "It investigates which dimensions of I1 to I4 deteriorate along with over-decomposition in each trajectory."
        ],
        "QP3": [
          "Perception and indicators",
          "It compares the perception of teams on division and consolidation with the signs of GSM."
        ]
      }
    },
    "Block A and triangulation evidence": {
      "secao": "tab:met-rastreabilidade-triangulacao",
      "trilhas": {
        "T1": "tab:res-triangulacao-itens-t1",
        "T2": "tab:res-triangulacao-itens-t2"
      }
    },
    "Reapplication form blocks": {
      "secao": "tab:met-questionario",
      "itens": {
        "Block A": [
          "Perception of trajectory and symptoms",
          "Eleven statements and three open questions. T1 and T2 answered before the diagnosis was presented in the session."
        ],
        "Block B": [
          "Comparison with diagnosis",
          "Four statements and three open questions. T2 answered after the diagnosis was presented."
        ],
        "Block C": [
          "Usefulness of the signals for the decision",
          "Two statements and three open questions, answered by T2 after the previous blocks."
        ]
      }
    },
    "Block B of the reapplication questionnaire (T2)": {
      "secao": "tab:res-utilidade-t2",
      "escopo": "formulario",
      "itens": {
        "B1": [
          "Correspondence with the memory of the period",
          "T2 considered the history compatible with his memory and recorded 5."
        ],
        "B2": [
          "Pressures revealed by the indicators",
          "The indicators helped to resume forgotten episodes. T2 recorded 4."
        ],
        "B3": [
          "Difficulties not captured by indicators",
          "The consensual evaluation of T2 was neutral, with response 3."
        ],
        "B4": [
          "Decisions that could change with the signs",
          "T2 recorded 4 and cited the cost projection as an example of a decision that could change."
        ]
      }
    },
    "Block C of the reapplication questionnaire (T2)": {
      "secao": "tab:res-utilidade-t2",
      "escopo": "formulario",
      "itens": {
        "C1": [
          "Influence of signs in architectural decisions",
          "The item asks whether the signs influenced or would influence architectural decisions. The consensual response of T2 was 3 (neutral)."
        ],
        "C2": [
          "Confidence in indicators for future boundary decisions",
          "The item asks if the team would rely on the indicators to support future boundary decisions. The consensual response of T2 was 5."
        ]
      }
    },
    "Labels used in the triangulation trails": {
      "secao": "ap:triangulacao-itens",
      "escopo": "triangulacao",
      "itens": {
        "C": [
          "Convergence",
          "The perception is compatible with the evidence selected in the confrontation. The path explains the limits of this comparison."
        ],
        "D": [
          "Difference",
          "The perception and corresponding evidence point in different directions in the published analysis."
        ],
        "P": [
          "Blind spot",
          "An occurrence captured by the evidence was not recognized in the retrospective perception examined."
        ],
        "R": [
          "Noise not measured",
          "One aspect reported is out of the reach of the measures used in the confrontation."
        ],
        "D slight": [
          "Slight divergence",
          "Label published for A1 of T2. The team did not identify clear loss of benefit, while the analysis interpreted empirical saturation."
        ],
        "C+P": [
          "Convergence and blind spot",
          "In the T2 A3–A4 axis, the report combines general compatibility with a point blind point."
        ],
        "C+R": [
          "Convergence and noise not measured",
          "The perception is compatible with the selected measures and the report includes an aspect that they do not represent."
        ]
      }
    },
    "Qualitative layers in associated production": {
      "secao": "tab:intro-producao",
      "escopo": "qualis",
      "itens": {
        "A1": [
          "Reported layer for ICSE-SEIP",
          "Table 2 records A1 for the vehicle submitted to the ICSE 2027 on the SEIP track."
        ],
        "A3": [
          "Reported layer for SBES",
          "Table 2 records A3 for the work vehicle published in SBES 2025."
        ],
        "A4": [
          "Reported form for JSERD",
          "Table 2 records A4 for the Journal of Software Engineering Research and Development."
        ],
        "B3": [
          "Reported SBSI-E layer",
          "Table 2 records B3 for the extended SBSI annals."
        ]
      }
    }
  },
  "siglas": {
    "GCS": {
      "resumo": "Classifies the architectural form of a unit, from monolith to on-demand functions.",
      "exemplo": "A unit aligned to a business capacity can be classified as a G3 level microservice."
    },
    "GSM": {
      "resumo": "It compares metrics of consecutive periods and places the signs in history to guide the review of the boundaries between services.",
      "exemplo": "If the service count goes up and delivery metrics get worse, GSM helps locate the period and components to be investigated.",
      "relacoes": [
        "eq:fund-variacao-bruta",
        "eq:fund-ss"
      ]
    },
    "NB": {
      "resumo": "It shows the typical direction of the changes in the indicators, already oriented for improvements to have a positive signal.",
      "exemplo": "With four variations of −0.4, −0.1, +0.1 and +0.4, the median is zero, even if there are relevant changes.",
      "relacoes": [
        "eq:fund-nb",
        "eq:fund-tv"
      ]
    },
    "TV": {
      "resumo": "It shows the typical size of the changes, considering the magnitude of each indicator.",
      "exemplo": "In values −0.4, −0.1, +0.1 and +0.4, the magnitudes produce 0.25 TV.",
      "relacoes": [
        "eq:fund-tv",
        "eq:fund-ss"
      ]
    },
    "SS": {
      "resumo": "Place the balance between direction and magnitude on the scale from 0 to 1. The center of the scale is 0.5.",
      "exemplo": "With NB of 0.10 and TV of 0.40, the ratio is 0.25 and SS is 0.625.",
      "relacoes": [
        "eq:fund-ss",
        "eq:met-quantis"
      ]
    },
    "CNS": {
      "resumo": "Counting of services present in the inventory of the period. It can increase with additions and decrease with consolidations.",
      "exemplo": "From 18 to 17 services, the countdown falls into one unit.",
      "relacoes": [
        "eq:fund-contagem"
      ]
    },
    "DSR": {
      "resumo": "Research strategy that develops and evaluates artifacts to face a practical problem."
    },
    "ID": {
      "resumo": "Identifier used in the tables. For example, P01 identifies a study of the corpus, IC1 identifies an inclusion criterion and EC1 identifies an exclusion criterion."
    },
    "IA": {
      "nome": "Artificial intelligence"
    },
    "IAG": {
      "nome": "Artificial generative intelligence"
    },
    "MHL": {
      "nome": "Meta-Harness Language",
      "resumo": "Declarative language cited in the technical production of the thesis to orchestrate flows with AI agents."
    },
    "MVP": {
      "nome": "Most Valuable Professional",
      "resumo": "Microsoft recognition mentioned in the technical and dissemination production."
    },
    "CLI": {
      "nome": "Command Line Interface (Command-Line Interface)"
    },
    "ISBN": {
      "nome": "International Standard Book Number"
    },
    "ISSN": {
      "nome": "International Standard Serial Number (International Standard Serial Number)"
    },
    "KLOC": {
      "resumo": "Unit representing a thousand lines of code.",
      "exemplo": "A component with 12,500 lines has 12.5 KLOC."
    },
    "CC": {
      "resumo": "Measure of independent paths that arise from decisions and deviations in the code."
    },
    "CFR": {
      "resumo": "Proportion of implantations that failed in the period considered."
    },
    "DEV_SPD": {
      "resumo": "Divide the service count by the number of developers in the re-application."
    },
    "DS": {
      "resumo": "Divide the number of developers by the number of services in the initial application. The reason used in the reapplication is the reverse."
    },
    "RVI": {
      "resumo": "It indicates how a metric changed from the previous observation.",
      "relacoes": [
        "eq:fund-variacao-bruta"
      ]
    }
  },
  "formulas": {
    "eq:fund-contagem": {
      "titulo": "Counting and variation of services",
      "resumo": "Count the services in the inventory and compare the total with the previous period.",
      "passos": [
        "Count the services in each of the two periods.",
        "Subtract the previous count from the current one and observe the result signal."
      ],
      "simbolos": [
        [
          "𝒮ᵢ",
          "Set of services in the inventory of period i."
        ],
        [
          "Nᵢ",
          "Quantity of elements in Si."
        ],
        [
          "ΔNᵢ",
          "Net change in count."
        ]
      ],
      "exemplo": "If the inventory goes from 18 to 17 services, ΔN = 17 − 18 = −1. The balance is a reduction of one service."
    },
    "eq:fund-variacao-bruta": {
      "titulo": "Relatively oriented change",
      "resumo": "Compare the metric to the previous value and adjust the signal so that the favorable direction is positive.",
      "passos": [
        "It subtracts the previous value from the current value and divides by the magnitude of the previous value.",
        "Multiply by metric polarity. If the previous value is magnitude below the threshold, assign zero to the calculation."
      ],
      "simbolos": [
        [
          "xⱼ,ᵢ",
          "Value of metric j in period i."
        ],
        [
          "pⱼ",
          "+1 if increased is favorable, −1 if decreased is favorable."
        ],
        [
          "τzero",
          "Limit that protects the denominator."
        ],
        [
          "ρⱼ,ᵢ",
          "Oriented variation before extreme limitation."
        ]
      ],
      "exemplo": "If the coverage exceeds 60% to 66%, the relative variation is (66 − 60) ÷ 60 = 0.10. Polarity +1 maintains the positive signal.",
      "nota": "A zero assigned by numerical protection is a calculation convention. Also examine the original data."
    },
    "eq:fund-clip": {
      "titulo": "Limiting extremes",
      "resumo": "Keep each variation within a symmetrical range before adding it.",
      "passos": [
        "Keep the value that is already between the limits.",
        "Change values above or below the range by the corresponding limit."
      ],
      "simbolos": [
        [
          "ρⱼ,ᵢ",
          "Variation before limitation."
        ],
        [
          "cclip",
          "Positive limit of magnitude."
        ],
        [
          "rⱼ,ᵢ",
          "Variation after limitation."
        ]
      ],
      "exemplo": "With limits of −1.5 and +1.5, a variation of +2.4 turns +1.5 and a variation of +0.3 remains +0.3."
    },
    "eq:fund-indicador": {
      "titulo": "Median of the metrics of a dimension",
      "resumo": "Summarize the metrics of a dimension by the central value of its oriented variations.",
      "passos": [
        "Collect only the selected metrics for the dimension.",
        "Order the variations and take the middle one. If there is a pair quantity, do the average of the two plants."
      ],
      "simbolos": [
        [
          "𝓜(d)",
          "Metric set of dimension d."
        ],
        [
          "rⱼ,ᵢ",
          "Oriented and limited variation of metric j."
        ],
        [
          "r_d,ᵢ",
          "Change in dimension d in period i."
        ]
      ],
      "exemplo": "Variations −0.20, +0.10 and +0.60 have a median of +0.10.",
      "nota": "With two metrics, the median coincides with the mean of the two. Consult the components to interpret an end."
    },
    "eq:fund-nb": {
      "titulo": "Net benefit (NB)",
      "resumo": "Use the center of the variations of the four indicators with their signals to summarize the direction in the period.",
      "passos": [
        "Sort the variations of indicators I1 to I4 by keeping the signals.",
        "Do the average of the two central values."
      ],
      "simbolos": [
        [
          "𝒟",
          "Set of four dimensions I1, I2, I3 and I4."
        ],
        [
          "r_d,ᵢ",
          "Change in dimension d in the period."
        ],
        [
          "NBᵢ",
          "Median of the four signed variations."
        ]
      ],
      "exemplo": "With −0.4, −0.1, +0.1 and +0.4, NB = (−0.1 + 0.1) ÷ 2 = 0.",
      "nota": "A near-zero NB can coexist with relevant magnitude changes. See TV and indicators."
    },
    "eq:fund-tv": {
      "titulo": "Total change (TV)",
      "resumo": "Use the center of the magnitudes of the four indicators to measure how much they varied.",
      "passos": [
        "Take the absolute value of each variation.",
        "Sort the magnitudes and average the two power stations."
      ],
      "simbolos": [
        [
          "|r_d,ᵢ|",
          "Magnitude of variation in dimension d."
        ],
        [
          "TVᵢ",
          "Median of the magnitudes of the four indicators."
        ]
      ],
      "exemplo": "Variations −0.4, −0.1, +0.1 and +0.4 give orderly magnitudes 0.1, 0.1, 0.4 and 0.4. TV = (0.1 + 0.4) ÷ 2 = 0.25."
    },
    "eq:fund-indicador-nb-tv": {
      "titulo": "Benefit and magnitude by dimension",
      "resumo": "Separate direction and magnitude within a dimension before building the profile of a window.",
      "passos": [
        "Use the median of the signed changes for the benefit of the dimension.",
        "Use the median of the absolute values of the metrics for magnitude."
      ],
      "simbolos": [
        [
          "NB_d,ᵢ",
          "Benefit of dimension d in period i."
        ],
        [
          "TV_d,ᵢ",
          "Magnitude calculated with the components of this dimension."
        ],
        [
          "𝓜(d)",
          "Set of dimension metrics."
        ]
      ],
      "exemplo": "For −0.20, +0.10 and +0.60, the benefit of the dimension is +0.10 and the magnitude is 0.20."
    },
    "eq:fund-perfil-indicador": {
      "titulo": "Radar indicator profile",
      "resumo": "Summarize each dimension on a scale of 0 to 100 using the medians of benefit and window magnitude.",
      "passos": [
        "Calculate, month by month, the benefit and magnitude of the dimension.",
        "Take the two medians along the window. If the median of magnitude is zero, use 50. Otherwise, divide the medians, add 1 and multiply by 50."
      ],
      "simbolos": [
        [
          "𝒥",
          "Window of months analyzed."
        ],
        [
          "NB̃",
          "Median time of benefit."
        ],
        [
          "TṼ",
          "Median time of magnitude."
        ],
        [
          "P",
          "Value appearing on the radar for the dimension."
        ]
      ],
      "exemplo": "If the window medians are NB̃ = 0.10 and TṼ = 0.40, the profile is 50 × (1 + 0.25) = 62.5.",
      "nota": "The profile uses the ratio between two medians of the window. It has its own interpretation in relation to the monthly SS."
    },
    "eq:fund-ss": {
      "titulo": "Saturation Score (SS)",
      "resumo": "Divide the net direction by magnitude and convert this balance to the scale from 0 to 1.",
      "passos": [
        "If TV is below the protection threshold, use E = 0. Otherwise, calculate NB ÷ TV.",
        "Limit E between −ceff and +ceff. Some 1 and divided by 2 to get SS."
      ],
      "simbolos": [
        [
          "NBᵢ",
          "Net direction of variations."
        ],
        [
          "TVᵢ",
          "Typical magnity of variations."
        ],
        [
          "τtv",
          "Protection to very small magnitude."
        ],
        [
          "ceff",
          "Limit of reason before conversion."
        ],
        [
          "Eᵢ",
          "Protected and limited reason."
        ]
      ],
      "exemplo": "With NB = 0.10 and TV = 0.40, the ratio is 0.25. Applying the conversion, SS = (0.25 + 1) ÷ 2 = 0.625.",
      "nota": "SS = 0.5 can result from balance in the benefit or protection applied. The interpretation of the regime also requires the history and counting of services.",
      "simulador": true
    },
    "eq:met-janela": {
      "titulo": "Lagged Historical Window",
      "resumo": "Use only the variations prior to the period that will be classified.",
      "passos": [
        "Look back up to w periods, excluding the first raw observation.",
        "Stop at the period before the current one. Check that enough observations are available for calibration."
      ],
      "simbolos": [
        [
          "Wᵢ",
          "Indices of periods chosen for calibration i."
        ],
        [
          "i",
          "Current period."
        ],
        [
          "w",
          "Maximum window size."
        ],
        [
          "k",
          "Index of an earlier period."
        ]
      ],
      "exemplo": "For i = 7 and w = 3, the window contains the variations of periods 4, 5 and 6."
    },
    "eq:met-piso": {
      "titulo": "Historical Floor of Evidence",
      "resumo": "Compare the current magnitude with a reference calculated from the lower quarter of the previous magnitudes.",
      "passos": [
        "Separate the TV values from the historical window.",
        "Calculate the 25th percentile of these values. Compare the current period's TV with that floor."
      ],
      "simbolos": [
        [
          "τᵢ",
          "Floor of evidence of the period that will be classified."
        ],
        [
          "Q₂₅",
          "25th percentile."
        ],
        [
          "TVₖ",
          "Magnitude of an earlier period."
        ]
      ],
      "exemplo": "With magnitudes 0.10, 0.20, 0.30 and 0.40, the linear interpolation used in the reanalysis gives a floor of 0.175."
    },
    "eq:met-quantis": {
      "titulo": "Historical SS Bands",
      "resumo": "Use past scores with sufficient magnitude to define the historical bands for the current score.",
      "passos": [
        "In the window, keep the months whose TV reached the floor of the period to be classified.",
        "Calculate the 25th and 75th percentiles of the SS scores for these months."
      ],
      "simbolos": [
        [
          "Vᵢ",
          "Previous scores passed through the magnitude filter."
        ],
        [
          "q₂₅,ᵢ",
          "Lower limit of the intermediate historical range."
        ],
        [
          "q₇₅,ᵢ",
          "Upper limit of the intermediate historical range."
        ]
      ],
      "exemplo": "If the eligible scores are 0.20, 0.40, 0.60 and 0.80, linear interpolation gives limits of 0.35 and 0.65.",
      "nota": "The bands place a score between the previous ones. The value 0.5 continues to be the algebraic reference of the liquid direction."
    },
    "eq:quantil-reanalise": {
      "titulo": "Linear Interpolation of Quantiles",
      "resumo": "Estimate a quantile by interpolating between the two observations next to the desired position.",
      "passos": [
        "Sort the n values and calculate h = (n − 1) × p.",
        "Use the whole part of h to locate the first neighbor and the fractional part to weigh the distance to the next."
      ],
      "simbolos": [
        [
          "p",
          "Quantile probability, such as 0.25 for the 25th percentile."
        ],
        [
          "j",
          "Whole part of h."
        ],
        [
          "γ",
          "Fractional part of h and weight of the following value."
        ],
        [
          "z₍ⱼ₊₁₎",
          "First neighboring value in the list indexed from 1."
        ]
      ],
      "exemplo": "For 10, 20, 30 and 40 with p = 0.25, h = 0.75. The result is 0.25 × 10 + 0.75 × 20 = 17.5.",
      "nota": "This convention appears in the example and in the reanalysis. The interpolation of the original implementation has not been recovered."
    }
  },
  "conceitos": {
    "granularity": {
      "titulo": "Granularity",
      "resumo": "Degree of decomposition of a system, observed in the responsibilities and boundaries of their units.",
      "exemplo": "A service that brings together all payment transactions has broader boundaries than services separated by specific responsibilities."
    },
    "microservices": {
      "titulo": "Microservices",
      "resumo": "Software units that delimit responsibilities and can be implemented independently."
    },
    "saturation": {
      "titulo": "Saturation of granularity",
      "resumo": "Situation in which new divisions no longer produce observable benefits in the accompanying metrics.",
      "nota": "The signal guides research. Examine the metric components and the context of the decisions."
    },
    "polarity": {
      "titulo": "Polarity",
      "resumo": "Convention guiding the sign of a change in accordance with the expected effect.",
      "exemplo": "More coverage can be favorable. More implant failures usually point in the opposite direction.",
      "relacoes": [
        "eq:fund-variacao-bruta"
      ]
    },
    "median": {
      "titulo": "Median",
      "resumo": "Central value of an ordered list. If there are two central values, use their average.",
      "exemplo": "The median of 1, 2 and 30 is 2. The median of 1, 2, 4 and 30 is 3.",
      "relacoes": [
        "eq:fund-indicador"
      ]
    },
    "quantile": {
      "titulo": "Quantities",
      "resumo": "Reference value that places a part of the data in an orderly distribution.",
      "exemplo": "The 25% quantil marks the region near the bottom quarter of the list.",
      "relacoes": [
        "eq:quantil-reanalise"
      ]
    },
    "consolidation": {
      "titulo": "Consolidation",
      "resumo": "Meeting of responsibilities or services with reduction recorded in the count.",
      "relacoes": [
        "eq:fund-contagem"
      ]
    },
    "triangulation": {
      "titulo": "Triangulation",
      "resumo": "Comparison between sources of evidence, such as metrics, team reports and review records."
    },
    "regime": {
      "titulo": "Granularity regime",
      "resumo": "Classification of the period after historical verification, magnitude, count direction and SS range.",
      "relacoes": [
        "eq:fund-contagem",
        "eq:fund-ss",
        "eq:met-piso",
        "eq:met-quantis"
      ]
    },
    "over-decomposition": {
      "titulo": "Over-composition",
      "resumo": "In the reference rule, increase in the SS-associated count in the low historical range, with sufficient history and magnitude.",
      "relacoes": [
        "eq:met-quantis"
      ]
    }
  }
};
