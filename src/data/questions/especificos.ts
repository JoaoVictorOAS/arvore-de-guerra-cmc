import type { QuestionItem } from '../../types';

export const QUESTOES_ESPECIFICOS: Record<string, QuestionItem[]> = {
  // =========================================================================
  // 1.1 Estado, Governo e Administração Pública
  // =========================================================================
  'l-1-1-1': [
    {
      id: 'esp-1-1-1-q1',
      question:
        'De acordo com a teoria geral do Estado e do Direito Administrativo, são elementos constitutivos clássicos do Estado:',
      options: [
        'População, território e Administração Pública.',
        'Povo, território e governo soberano.',
        'Nação, território e Poder Judiciário.',
        'Povo, cidadania e serviço público.',
      ],
      correctIndex: 1,
      explanation:
        'Os três elementos clássicos indispensáveis à formação do Estado são povo (vínculo jurídico-político), território (base física delimitada) e governo soberano (poder supremo na ordem interna e independente na ordem externa). Não se confunde "povo" com "população" (conceito demográfico/estatístico) nem com "nação" (vínculo histórico-cultural).',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'esp-1-1-1-q2',
      question:
        'Ao analisar o conceito de Administração Pública sob o critério objetivo, material ou funcional, o técnico legislativo refere-se corretamente:',
      options: [
        'Ao conjunto de órgãos, entidades e agentes públicos encarregados de exercer as funções estatais.',
        'À estrutura política transitória que define os rumos soberanos do Estado.',
        'À própria atividade administrativa exercida pelo Estado para atender ao interesse público, como serviços públicos e poder de polícia.',
        'Apenas às pessoas jurídicas de direito público interno integrantes da Administração Direta.',
      ],
      correctIndex: 2,
      explanation:
        'Em sentido objetivo, material ou funcional, a Administração Pública significa a atividade administrativa em si (o que é feito: serviços públicos, poder de polícia, fomento e intervenção). Já o conjunto de órgãos, entidades e agentes corresponde ao sentido subjetivo, formal ou orgânico (quem faz).',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'esp-1-1-1-q3',
      question:
        'Assinale a alternativa que distingue corretamente os conceitos de Governo e Administração Pública:',
      options: [
        'O Governo exerce atividade permanente, neutra e subordinada; a Administração Pública possui caráter transitório e função política.',
        'A Administração Pública detém soberania estatal e atua sem vinculação legal; o Governo executa exclusivamente rotinas técnicas.',
        'Ambos são sinônimos perfeitos no Direito Administrativo brasileiro, pois todo ato administrativo tem natureza política.',
        'O Governo conduz a função política e diretiva, com maior discricionariedade e transitoriedade; a Administração Pública executa tecnicamente as políticas públicas com impessoalidade e continuidade.',
      ],
      correctIndex: 3,
      explanation:
        'O Governo (função política) é responsável pelas decisões estratégicas e pela condução soberana do Estado, sendo transitório e dotado de ampla discricionariedade política. A Administração Pública (função administrativa) é permanente, técnica, neutra e vinculada à lei na execução concreta das políticas públicas.',
      difficulty: 'medio',
      source: 'local',
    },
  ],
  'l-1-1-2': [
    {
      id: 'esp-1-1-2-q1',
      question:
        'Os princípios constitucionais expressos no caput do art. 37 da Constituição Federal de 1988 são legalidade, impessoalidade, moralidade, publicidade e eficiência. A respeito desse rol, é correto afirmar que o princípio da eficiência:',
      options: [
        'Foi inserido no texto constitucional posteriormente, por meio da Emenda Constitucional nº 19/1998.',
        'Constava da redação originária da Constituição de 1988 desde a sua promulgação.',
        'Aplica-se exclusivamente às empresas públicas e sociedades de economia mista.',
        'Autoriza o administrador público a descumprir a lei sempre que obtiver resultado mais rápido.',
      ],
      correctIndex: 0,
      explanation:
        'Na redação original da CF/88 constavam apenas quatro princípios expressos (LIMP). A eficiência foi acrescentada pela Emenda Constitucional nº 19/1998 (Reforma Administrativa), impondo celeridade, economia e rendimento funcional, sempre em harmonia com a legalidade.',
      difficulty: 'facil',
      legalRef: 'CF/88, art. 37, caput (EC nº 19/1998)',
      source: 'local',
    },
    {
      id: 'esp-1-1-2-q2',
      question:
        'Determinado vereador determinou que fossem inseridos seu nome e seu slogan de campanha em folheto institucional custeado pela Câmara Municipal para divulgar obra pública. Essa conduta viola diretamente o princípio da:',
      options: [
        'Continuidade do serviço público.',
        'Impessoalidade.',
        'Autotutela.',
        'Razoabilidade.',
      ],
      correctIndex: 1,
      explanation:
        'O art. 37, § 1º, da CF/88 estabelece que a publicidade dos atos e obras dos órgãos públicos deve ter caráter educativo, informativo ou de orientação social, dela não podendo constar nomes, símbolos ou imagens que caracterizem promoção pessoal de autoridades ou servidores — desdobramento direto do princípio da impessoalidade.',
      difficulty: 'facil',
      legalRef: 'CF/88, art. 37, § 1º',
      source: 'local',
    },
    {
      id: 'esp-1-1-2-q3',
      question:
        'Com base na jurisprudência consolidada do STF (Súmula 473) e nos princípios implícitos da Administração Pública, o poder-dever de a própria Administração anular seus atos ilegais e revogar os inconvenientes ou inoportunos decorre do princípio da:',
      options: [
        'Supremacia do interesse privado.',
        'Especialidade.',
        'Autotutela.',
        'Hierarquia mitigada.',
      ],
      correctIndex: 2,
      explanation:
        'A Súmula 473/STF consagra o princípio da autotutela: a Administração pode anular seus próprios atos quando eivados de vícios que os tornam ilegais (porque deles não se originam direitos) ou revogá-los por motivo de conveniência ou oportunidade, respeitados os direitos adquiridos e ressalvada a apreciação judicial.',
      difficulty: 'medio',
      legalRef: 'Súmulas 346 e 473 do STF',
      source: 'local',
    },
  ],

  // =========================================================================
  // 1.2 Organização Administrativa e Agentes
  // =========================================================================
  'l-1-2-1': [
    {
      id: 'esp-1-2-1-q1',
      question:
        'A distribuição interna de competências entre órgãos integrantes da mesma pessoa jurídica estatal, mantendo-se relação de hierarquia e subordinação, denomina-se:',
      options: [
        'Descentralização por colaboração.',
        'Tutela administrativa.',
        'Descentralização por outorga.',
        'Desconcentração.',
      ],
      correctIndex: 3,
      explanation:
        'A desconcentração ocorre dentro de uma única pessoa jurídica, criando órgãos públicos internos submetidos à hierarquia. Já a descentralização transfere atribuições para outra pessoa jurídica (entidade da Administração Indireta ou particular), sem relação de hierarquia.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'esp-1-2-1-q2',
      question:
        'Sobre as entidades da Administração Pública Indireta previstas no ordenamento jurídico brasileiro, assinale a alternativa correta:',
      options: [
        'A sociedade de economia mista deve ser constituída obrigatoriamente sob a forma de sociedade anônima (S/A) e tem capital majoritariamente público nas ações com direito a voto.',
        'A autarquia tem personalidade jurídica de direito privado e depende de autorização legislativa seguida de registro na Junta Comercial.',
        'A empresa pública pode admitir participação societária majoritária de particulares, desde que autorizada por decreto municipal.',
        'Existe subordinação hierárquica plena entre a Prefeitura Municipal e suas autarquias, permitindo avocação livre de atos.',
      ],
      correctIndex: 0,
      explanation:
        'As sociedades de economia mista têm personalidade de direito privado, forma obrigatória de S/A e maioria do capital votante pertencente ao Poder Público. Autarquias são de direito público e criadas diretamente por lei específica (art. 37, XIX, CF/88). Empresas públicas têm capital 100% público. Entre Administração Direta e Indireta há vinculação/controle finalístico (tutela), não hierarquia.',
      difficulty: 'medio',
      legalRef: 'CF/88, art. 37, XIX; Decreto-Lei 200/1967',
      source: 'local',
    },
    {
      id: 'esp-1-2-1-q3',
      question:
        'Segundo o art. 37, inciso XIX, da Constituição Federal, assinale a entidade cuja criação é feita diretamente por lei específica, e não apenas autorizada por ela:',
      options: [
        'Empresa pública.',
        'Autarquia.',
        'Sociedade de economia mista.',
        'Fundação pública de direito privado.',
      ],
      correctIndex: 1,
      explanation:
        'Conforme o art. 37, XIX, da CF/88, somente por lei específica poderá ser CRIADA autarquia e AUTORIZADA a instituição de empresa pública, de sociedade de economia mista e de fundação (de direito privado, sendo que as fundações de direito público — autarquias fundacionais — seguem o regime das autarquias).',
      difficulty: 'medio',
      legalRef: 'CF/88, art. 37, XIX',
      source: 'local',
    },
  ],
  'l-1-2-2': [
    {
      id: 'esp-1-2-2-q1',
      question:
        'Segundo a Teoria do Órgão (imputação volitiva), amplamente adotada no Direito Administrativo brasileiro, os atos praticados por um servidor da Câmara Municipal no exercício regular de suas atribuições:',
      options: [
        'São imputados pessoalmente ao órgão legislativo, pois a Câmara possui personalidade jurídica própria distinta do Município.',
        'Constituem atos privados do agente até que sejam homologados pelo Poder Judiciário.',
        'São imputados diretamente à pessoa jurídica à qual o órgão pertence (o Município), visto que os órgãos públicos não têm personalidade jurídica própria.',
        'Só produzem efeitos jurídicos quando ratificados por escrito pelo Prefeito Municipal.',
      ],
      correctIndex: 2,
      explanation:
        'Pela Teoria do Órgão (Otto von Gierke), a vontade do agente público é imputada diretamente à pessoa jurídica estatal da qual o órgão é parte integrante. Órgãos públicos não possuem personalidade jurídica própria, ainda que órgãos independentes tenham capacidade processual excepcional na defesa de suas prerrogativas institucionais.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'esp-1-2-2-q2',
      question:
        'Na classificação tradicional de Hely Lopes Meirelles quanto à posição estatal, a Câmara Municipal é classificada como um órgão público:',
      options: [
        'Subalterno.',
        'Superior.',
        'Autônomo.',
        'Independente.',
      ],
      correctIndex: 3,
      explanation:
        'Órgãos independentes são os originários da Constituição e representativos dos Poderes do Estado, sem qualquer subordinação hierárquica ou funcional — como a Câmara Municipal, o Congresso Nacional, a Presidência da República, a Prefeitura e os Tribunais.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'esp-1-2-2-q3',
      question:
        'Em relação às funções de confiança e aos cargos em comissão previstos no art. 37, inciso V, da Constituição Federal, é correto afirmar que:',
      options: [
        'As funções de confiança devem ser exercidas exclusivamente por servidores ocupantes de cargo efetivo, e ambos destinam-se apenas às atribuições de direção, chefia e assessoramento.',
        'Tanto as funções de confiança quanto os cargos em comissão podem ser preenchidos livremente por pessoas estranhas ao serviço público.',
        'Os cargos em comissão são exclusivos de servidores efetivos estáveis, exigindo prévia aprovação em concurso específico.',
        'Ambos se destinam ao desempenho de atividades operacionais e rotineiras, dispensando motivação ou lei para sua criação.',
      ],
      correctIndex: 0,
      explanation:
        'O art. 37, V, da CF/88 determina que as funções de confiança são exercidas EXCLUSIVAMENTE por servidores ocupantes de cargo efetivo, enquanto os cargos em comissão destinam-se a ser preenchidos por servidores de carreira nos casos, condições e percentuais mínimos previstos em lei — ambos voltados apenas a direção, chefia e assessoramento.',
      difficulty: 'medio',
      legalRef: 'CF/88, art. 37, V',
      source: 'local',
    },
  ],

  // =========================================================================
  // 1.3 Noções de Direito Administrativo
  // =========================================================================
  'l-1-3-1': [
    {
      id: 'esp-1-3-1-q1',
      question:
        'Quando a autoridade administrativa pratica um ato fora dos limites de sua competência legal, ocorre uma espécie de abuso de poder denominada:',
      options: [
        'Desvio de poder.',
        'Excesso de poder.',
        'Poder regulamentar autônomo.',
        'Discricionariedade técnica.',
      ],
      correctIndex: 1,
      explanation:
        'O abuso de poder subdivide-se em excesso de poder (vício de competência — o agente atua além do que a lei lhe permite) e desvio de poder ou de finalidade (o agente atua dentro de sua competência, mas com finalidade diversa da prevista em lei ou contrária ao interesse público).',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'esp-1-3-1-q2',
      question:
        'A aplicação de penalidade administrativa de suspensão a um servidor público ou a uma empresa contratada pelo órgão, em razão de infração funcional ou contratual, é manifestação direta do poder:',
      options: [
        'De polícia.',
        'Regulamentar.',
        'Disciplinar.',
        'Constituinte derivado.',
      ],
      correctIndex: 2,
      explanation:
        'O poder disciplinar permite à Administração apurar infrações e aplicar penalidades a servidores públicos e a particulares que mantenham vínculo jurídico específico com ela (como contratados e permissionários). Já o poder de polícia atinge particulares em geral, sem vínculo especial.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'esp-1-3-1-q3',
      question:
        'Os atributos clássicos do poder de polícia administrativa costumam ser reunidos pela doutrina no mnemônico DAC. Acerca desses atributos, assinale a opção correta:',
      options: [
        'Independência, anualidade e coercibilidade.',
        'Discricionariedade, presunção absoluta e sigilo.',
        'Autoexecutoriedade plena para toda e qualquer medida, inclusive cobrança forçada de multas pecuniárias sem intervenção judicial.',
        'Discricionariedade, autoexecutoriedade e coercibilidade — ressaltando-se que a autoexecutoriedade não abrange a cobrança coercitiva de multas.',
      ],
      correctIndex: 3,
      explanation:
        'São atributos do poder de polícia a discricionariedade (em regra), a autoexecutoriedade e a coercibilidade. Entretanto, a autoexecutoriedade não está presente em todos os atos de polícia: caso o particular não pague voluntariamente uma multa, a Administração não pode expropriar bens por conta própria, devendo recorrer ao Judiciário (execução fiscal).',
      difficulty: 'dificil',
      source: 'local',
    },
  ],
  'l-1-3-2': [
    {
      id: 'esp-1-3-2-q1',
      question:
        'Quanto aos requisitos (elementos) do ato administrativo, assinale a alternativa que apresenta apenas elementos que, em regra, são SEMPRE vinculados (isto é, definidos estritamente em lei, sem margem de escolha ao agente):',
      options: [
        'Competência, finalidade e forma.',
        'Motivo, objeto e finalidade.',
        'Competência, motivo e objeto.',
        'Forma, objeto e mérito.',
      ],
      correctIndex: 0,
      explanation:
        'Nos atos discricionários, a margem de conveniência e oportunidade (mérito administrativo) recai apenas sobre o motivo e o objeto. Os elementos competência, finalidade e forma são sempre vinculados (salvo exceções legais pontuais quanto à forma).',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'esp-1-3-2-q2',
      question:
        'A extinção de um ato administrativo válido e discricionário, realizada exclusivamente pela própria Administração por razões de conveniência e oportunidade, com efeitos prospectivos (ex nunc), denomina-se:',
      options: [
        'Anulação.',
        'Revogação.',
        'Cassação.',
        'Caducidade.',
      ],
      correctIndex: 1,
      explanation:
        'A revogação recai sobre ato válido e discricionário, por razões de mérito administrativo, produzindo efeitos ex nunc (não retroativos), e só pode ser feita pela própria Administração (jamais pelo Poder Judiciário no exercício da função jurisdicional). A anulação recai sobre ato ilegal (efeitos ex tunc).',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'esp-1-3-2-q3',
      question:
        'A retirada de uma licença para funcionamento de estabelecimento comercial em virtude de o particular ter descumprido as condições legais necessárias para manter a autorização denomina-se:',
      options: [
        'Anulação por vício de forma.',
        'Revogação por interesse público superveniente.',
        'Cassação.',
        'Contraposição ou derrubada.',
      ],
      correctIndex: 2,
      explanation:
        'Ocorre cassação quando o destinatário de um ato administrativo descumpre condições que deveria manter para continuar gozando da situação jurídica favorável (ex.: cassação de licença de funcionamento ou de carteira de habilitação). Na caducidade, sobrevém nova lei incompatível com o ato anterior.',
      difficulty: 'dificil',
      source: 'local',
    },
  ],

  // =========================================================================
  // 1.4 Controle e Responsabilidade Civil
  // =========================================================================
  'l-1-4-1': [
    {
      id: 'esp-1-4-1-q1',
      question:
        'Sobre o controle judicial dos atos administrativos no sistema jurídico brasileiro, é correto afirmar que o Poder Judiciário:',
      options: [
        'Pode revogar atos administrativos válidos sempre que discordar do critério de oportunidade adotado pelo gestor.',
        'Atua de ofício em todas as licitações municipais para controlar o mérito administrativo.',
        'Exerce controle externo exclusivamente sobre a legalidade/legitimidade dos atos, mediante provocação, sem adentrar o mérito administrativo.',
        'Integra o Tribunal de Contas do Estado como uma de suas câmaras criminais especializadas.',
      ],
      correctIndex: 2,
      explanation:
        'No Brasil vigora o sistema de jurisdição una (art. 5º, XXXV, CF/88). O controle judicial é externo, posterior ou preventivo, depende de provocação e limita-se à legalidade/legitimidade — não cabendo ao Judiciário substituir o administrador na valoração de conveniência e oportunidade (mérito).',
      difficulty: 'facil',
      legalRef: 'CF/88, art. 5º, XXXV',
      source: 'local',
    },
    {
      id: 'esp-1-4-1-q2',
      question:
        'No exercício da fiscalização contábil, financeira, orçamentária, operacional e patrimonial do Município, a Câmara Municipal atua com o auxílio técnico do Tribunal de Contas. Em relação à posição institucional do Tribunal de Contas, é correto afirmar que ele:',
      options: [
        'É órgão subordinado à Secretaria Municipal de Fazenda.',
        'Integra o Poder Judiciário estadual como segunda instância.',
        'Atua apenas na esfera federal, não alcançando municípios.',
        'É órgão técnico auxiliar do Poder Legislativo, dotado de competências constitucionais próprias, não integrando o Poder Judiciário.',
      ],
      correctIndex: 3,
      explanation:
        'Os Tribunais de Contas (TCU e TCEs/TCMs) não integram o Poder Judiciário: são órgãos constitucionais autônomos e independentes que auxiliam o Poder Legislativo no exercício do controle externo sobre as contas públicas (CF/88, arts. 31 e 70-71).',
      difficulty: 'facil',
      legalRef: 'CF/88, arts. 31 e 71',
      source: 'local',
    },
    {
      id: 'esp-1-4-1-q3',
      question:
        'O controle interno que a Câmara Municipal exerce sobre seus próprios servidores e atos administrativos, tanto quanto à legalidade quanto quanto ao mérito, classifica-se como controle:',
      options: [
        'Administrativo.',
        'Jurisdicional.',
        'Popular externo.',
        'Parlamentar repressivo.',
      ],
      correctIndex: 0,
      explanation:
        'O controle administrativo é o poder de fiscalização e correção que a Administração Pública (de qualquer dos Poderes, em sua função administrativa) exerce sobre sua própria atuação, abrangendo tanto aspectos de legalidade quanto de mérito (conveniência e oportunidade).',
      difficulty: 'medio',
      source: 'local',
    },
  ],
  'l-1-4-2': [
    {
      id: 'esp-1-4-2-q1',
      question:
        'Nos termos do art. 37, § 6º, da Constituição Federal, a responsabilidade civil do Estado pelos danos que seus agentes, nessa qualidade, causarem a terceiros é:',
      options: [
        'Subjetiva, exigindo sempre que a vítima prove o dolo específico do agente.',
        'Objetiva, fundada na Teoria do Risco Administrativo, assegurado o direito de regresso contra o responsável nos casos de dolo ou culpa.',
        'Fundada na Teoria do Risco Integral como regra geral, vedando qualquer excludente de nexo causal.',
        'Inexistente quando se tratar de pessoas jurídicas de direito privado prestadoras de serviços públicos.',
      ],
      correctIndex: 1,
      explanation:
        'O art. 37, § 6º, da CF/88 adota a responsabilidade civil objetiva (Teoria do Risco Administrativo) para pessoas jurídicas de direito público e as de direito privado prestadoras de serviços públicos. O Estado responde independentemente de dolo ou culpa, admitindo-se excludentes de nexo causal; já a ação regressiva contra o agente exige prova de dolo ou culpa (subjetiva).',
      difficulty: 'facil',
      legalRef: 'CF/88, art. 37, § 6º',
      source: 'local',
    },
    {
      id: 'esp-1-4-2-q2',
      question:
        'Um motorista particular em altíssima velocidade atravessa o sinal vermelho e colide frontalmente com uma viatura pública que transitava regularmente em sua mão preferencial, ferindo um passageiro. Para afastar totalmente a obrigação indenizatória do ente público nessa hipótese, invoca-se como excludente da responsabilidade objetiva:',
      options: [
        'A ausência de dolo do servidor público condutor da viatura.',
        'A imunidade absoluta de jurisdição do Município.',
        'O fato exclusivo de terceiro ou a culpa exclusiva da vítima, que rompem o nexo de causalidade.',
        'A prescrição intercorrente automática.',
      ],
      correctIndex: 2,
      explanation:
        'Pela Teoria do Risco Administrativo (adotada como regra no Brasil), o Estado pode afastar sua responsabilidade objetiva quando comprovar uma causa excludente do nexo causal, como culpa exclusiva da vítima, fato exclusivo de terceiro, caso fortuito ou força maior.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'esp-1-4-2-q3',
      question:
        'Condenado o Município a indenizar um cidadão por dano causado por servidor no exercício da função, a eventual ação regressiva promovida pelo ente municipal contra o servidor causador do dano:',
      options: [
        'Prescinde de comprovação de culpa ou dolo, bastando a condenação anterior do Município.',
        'É vedada pela Constituição Federal em razão da estabilidade funcional.',
        'Só pode ser proposta contra agentes políticos, nunca contra servidores efetivos.',
        'Tem natureza subjetiva, exigindo a comprovação de que o agente atuou com dolo ou culpa.',
      ],
      correctIndex: 3,
      explanation:
        'Enquanto a responsabilidade do Estado perante o terceiro lesado é objetiva (independe de dolo ou culpa), a responsabilidade do agente público perante o Estado, em ação de regresso, é subjetiva — depende da demonstração de dolo ou culpa (art. 37, § 6º, parte final, da CF/88).',
      difficulty: 'medio',
      legalRef: 'CF/88, art. 37, § 6º',
      source: 'local',
    },
  ],

  // =========================================================================
  // 1.5 Direito Constitucional
  // =========================================================================
  'l-1-5-1': [
    {
      id: 'esp-1-5-1-q1',
      question:
        'Conforme o art. 5º, inciso XI, da Constituição Federal, a casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, SALVO:',
      options: [
        'Em caso de flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.',
        'Por determinação judicial a qualquer hora do dia ou da noite, independentemente de flagrante.',
        'Mediante ordem verbal da autoridade policial, mesmo durante a noite.',
        'Em qualquer hipótese de fiscalização tributária municipal sem ordem judicial.',
      ],
      correctIndex: 0,
      explanation:
        'O art. 5º, XI, da CF/88 autoriza a entrada sem consentimento do morador em qualquer hora apenas em flagrante delito, desastre ou para prestar socorro. Por determinação judicial, o ingresso só é permitido DURANTE O DIA.',
      difficulty: 'facil',
      legalRef: 'CF/88, art. 5º, XI',
      source: 'local',
    },
    {
      id: 'esp-1-5-1-q2',
      question:
        'Assinale o remédio constitucional que tem como legitimado ativo EXCLUSIVO o cidadão (pessoa natural no pleno gozo dos direitos políticos) e visa anular ato lesivo ao patrimônio público, à moralidade administrativa, ao meio ambiente ou ao patrimônio histórico e cultural:',
      options: [
        'Habeas Data.',
        'Ação Popular.',
        'Mandado de Segurança Coletivo.',
        'Mandado de Injunção.',
      ],
      correctIndex: 1,
      explanation:
        'A Ação Popular (art. 5º, LXXIII, CF/88) só pode ser proposta por cidadão — isto é, brasileiro com título de eleitor regular e no gozo dos direitos políticos. Pessoas jurídicas e estrangeiros não possuem legitimidade ativa para ajuizá-la.',
      difficulty: 'facil',
      legalRef: 'CF/88, art. 5º, LXXIII',
      source: 'local',
    },
    {
      id: 'esp-1-5-1-q3',
      question:
        'Para assegurar o conhecimento de informações relativas à pessoa do impetrante constantes de registros ou bancos de dados de entidades governamentais ou de caráter público, bem como para a retificação de dados, o remédio constitucional adequado é o:',
      options: [
        'Habeas Corpus.',
        'Mandado de Segurança.',
        'Habeas Data.',
        'Reclamação Constitucional.',
      ],
      correctIndex: 2,
      explanation:
        'Nos termos do art. 5º, LXXII, da CF/88, concede-se Habeas Data para assegurar o conhecimento de informações relativas à pessoa do impetrante em registros governamentais/públicos ou para a retificação de dados, quando não se prefira fazê-lo por processo sigiloso, judicial ou administrativo.',
      difficulty: 'medio',
      legalRef: 'CF/88, art. 5º, LXXII',
      source: 'local',
    },
  ],
  'l-1-5-2': [
    {
      id: 'esp-1-5-2-q1',
      question:
        'Um concurso público para Técnico Legislativo fixou no edital o prazo de validade de 1 (um) ano. De acordo com o art. 37, inciso III, da Constituição Federal, esse prazo poderá ser prorrogado:',
      options: [
        'Sucessivas vezes, até completar o total de 4 anos.',
        'Uma única vez, por até 2 anos.',
        'Apenas por decisão unânime do Poder Judiciário.',
        'Uma única vez, por igual período (ou seja, mais 1 ano).',
      ],
      correctIndex: 3,
      explanation:
        'O art. 37, III, da CF/88 dispõe que o prazo de validade do concurso público será de até dois anos, prorrogável uma vez, por igual período. Assim, se o edital estabeleceu 1 ano, a única prorrogação possível será de exatamente 1 ano.',
      difficulty: 'medio',
      legalRef: 'CF/88, art. 37, III',
      source: 'local',
    },
    {
      id: 'esp-1-5-2-q2',
      question:
        'A Constituição Federal veda, em regra, a acumulação remunerada de cargos públicos. Havendo compatibilidade de horários e observado o teto remuneratório, é EXCEÇÃO constitucional permitida a acumulação de:',
      options: [
        'Um cargo de professor com outro técnico ou científico.',
        'Dois cargos administrativos de nível médio em órgãos distintos.',
        'Um cargo de Técnico Legislativo com um cargo de motorista efetivo da Prefeitura.',
        'Três cargos privativos de profissionais de saúde em municípios diferentes.',
      ],
      correctIndex: 0,
      explanation:
        'O art. 37, XVI, da CF/88 permite apenas três hipóteses de acumulação remunerada (com compatibilidade de horários): (a) dois cargos de professor; (b) um cargo de professor com outro técnico ou científico; (c) dois cargos ou empregos privativos de profissionais de saúde, com profissões regulamentadas.',
      difficulty: 'facil',
      legalRef: 'CF/88, art. 37, XVI',
      source: 'local',
    },
    {
      id: 'esp-1-5-2-q3',
      question:
        'Conforme o art. 41 da Constituição Federal (após a EC nº 19/1998), são requisitos para que o servidor nomeado para cargo de provimento efetivo em virtude de concurso público adquira estabilidade:',
      options: [
        '2 anos de efetivo exercício, dispensada qualquer avaliação.',
        '3 anos de efetivo exercício e avaliação especial de desempenho por comissão instituída para essa finalidade.',
        '3 anos de serviço, independentemente de aprovação em concurso público.',
        '5 anos de efetivo exercício e diploma de nível superior.',
      ],
      correctIndex: 1,
      explanation:
        'Nos termos do art. 41, caput e § 4º, da CF/88, a estabilidade é alcançada após três anos de efetivo exercício, sendo condição obrigatória a avaliação especial de desempenho por comissão instituída para essa finalidade.',
      difficulty: 'facil',
      legalRef: 'CF/88, art. 41, caput e § 4º',
      source: 'local',
    },
  ],

  // =========================================================================
  // 1.6 Poder Legislativo Municipal
  // =========================================================================
  'l-1-6-1': [
    {
      id: 'esp-1-6-1-q1',
      question:
        'Em relação às funções institucionais da Câmara Municipal no sistema constitucional brasileiro, classificam-se como suas funções TÍPICAS:',
      options: [
        'Administrar o patrimônio municipal e julgar litígios civis entre moradores.',
        'Executar obras públicas e arrecadar tributos municipais.',
        'Legislar e fiscalizar (contabilmente, financeiramente e politicamente o Poder Executivo).',
        'Apenas julgar o Prefeito e realizar licitações.',
      ],
      correctIndex: 2,
      explanation:
        'As funções típicas do Poder Legislativo municipal (Câmara de Vereadores) são legislar (elaborar leis e normas de interesse local) e fiscalizar (art. 31, CF/88). Atipicamente, a Câmara administra (sua gestão interna, pessoal e contratos) e julga (ex.: Prefeito por infrações político-administrativas).',
      difficulty: 'facil',
      legalRef: 'CF/88, art. 31',
      source: 'local',
    },
    {
      id: 'esp-1-6-1-q2',
      question:
        'No âmbito da organização interna da Câmara Municipal, o órgão colegiado máximo e soberano de deliberação, integrado pela totalidade dos vereadores em exercício, denomina-se:',
      options: [
        'Mesa Diretora.',
        'Comissão de Constituição e Justiça.',
        'Secretaria de Apoio Administrativo.',
        'Plenário.',
      ],
      correctIndex: 3,
      explanation:
        'O Plenário é o órgão soberano e deliberativo máximo da Câmara Municipal. À Mesa Diretora cabe a direção dos trabalhos legislativos e dos serviços administrativos; às Comissões compete o estudo técnico, a emissão de pareceres e a investigação parlamentar.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'esp-1-6-1-q3',
      question:
        'Nos termos do art. 31, § 2º, da Constituição Federal, o parecer prévio emitido pelo órgão competente sobre as contas que o Prefeito deve anualmente prestar:',
      options: [
        'Só deixará de prevalecer por decisão de dois terços dos membros da Câmara Municipal.',
        'É meramente opinativo e pode ser rejeitado por maioria simples dos vereadores presentes.',
        'Tem caráter definitivo e irrecorrível, não sendo apreciado pela Câmara Municipal.',
        'Depende de homologação prévia do Ministério Público Estadual para ser votado.',
      ],
      correctIndex: 0,
      explanation:
        'De acordo com o art. 31, § 2º, da CF/88, o parecer prévio emitido pelo Tribunal de Contas sobre as contas anuais do Prefeito só deixará de prevalecer por decisão de 2/3 (dois terços) dos membros da Câmara Municipal.',
      difficulty: 'dificil',
      legalRef: 'CF/88, art. 31, § 2º',
      source: 'local',
    },
  ],
  'l-1-6-2': [
    {
      id: 'esp-1-6-2-q1',
      question:
        'Para a instauração válida de uma Comissão Parlamentar de Inquérito (CPI) no âmbito legislativo, exige-se, por simetria ao art. 58, § 3º, da Constituição Federal:',
      options: [
        'Aprovação da maioria absoluta do Plenário, objeto genérico e prazo indeterminado.',
        'Requerimento de um terço dos membros da Casa, apuração de fato determinado e prazo certo.',
        'Autorização prévia do Poder Executivo e parecer vinculante do Tribunal de Contas.',
        'Requerimento de um quinto dos vereadores e sigilo absoluto sobre os resultados.',
      ],
      correctIndex: 1,
      explanation:
        'São três os requisitos constitucionais para a criação de uma CPI: requerimento de 1/3 (um terço) dos membros da Casa Legislativa, indicação de fato determinado e fixação de prazo certo (embora prorrogável dentro da mesma legislatura).',
      difficulty: 'facil',
      legalRef: 'CF/88, art. 58, § 3º',
      source: 'local',
    },
    {
      id: 'esp-1-6-2-q2',
      question:
        'Com base na jurisprudência do STF acerca dos poderes de investigação próprios das autoridades judiciais atribuídos às CPIs, assinale a medida que NÃO pode ser determinada diretamente por uma CPI (por estar submetida à reserva de jurisdição):',
      options: [
        'Oitiva de testemunhas e convocação de indiciados.',
        'Requisição de documentos públicos e informações.',
        'Interceptação telefônica e busca e apreensão domiciliar.',
        'Aprovação de relatório conclusivo para encaminhamento ao Ministério Público.',
      ],
      correctIndex: 2,
      explanation:
        'Embora detenha poderes de investigação próprios das autoridades judiciais, a CPI não pode decretar medidas sujeitas à cláusula constitucional de reserva de jurisdição, tais como interceptação telefônica, busca e apreensão domiciliar, prisão cautelar (salvo flagrante) e indisponibilidade de bens.',
      difficulty: 'medio',
      legalRef: 'CF/88, arts. 5º, XI e XII, e 58, § 3º',
      source: 'local',
    },
    {
      id: 'esp-1-6-2-q3',
      question:
        'As comissões legislativas que subsistem através das legislaturas, possuem caráter técnico-temático contínuo (como a de Constituição e Justiça e a de Finanças e Orçamento) e emitem pareceres sobre proposições são denominadas:',
      options: [
        'Comissões Especiais de Inquérito.',
        'Comissões de Representação Externa.',
        'Bancadas Partidárias Provisórias.',
        'Comissões Permanentes.',
      ],
      correctIndex: 3,
      explanation:
        'As Comissões Permanentes integram a estrutura fixa da Casa Legislativa e subsistem nas legislaturas, apreciando matérias conforme sua área temática. Já as Temporárias (Especiais, CPIs e de Representação) são constituídas com finalidade específica e extinguem-se ao término da tarefa ou do prazo.',
      difficulty: 'facil',
      source: 'local',
    },
  ],

  // =========================================================================
  // 1.7 Processo e Técnica Legislativa
  // =========================================================================
  'l-1-7-1': [
    {
      id: 'esp-1-7-1-q1',
      question:
        'Conforme determina o art. 29, caput, da Constituição Federal, a Lei Orgânica do Município será votada e emendada pela Câmara Municipal mediante:',
      options: [
        'Dois turnos de votação, com interstício mínimo de dez dias, e aprovação por dois terços dos membros.',
        'Turno único de votação e aprovação por maioria simples dos presentes.',
        'Dois turnos de votação, sem interstício mínimo, e sanção expressa do Prefeito.',
        'Aprovação por maioria absoluta e referendo popular obrigatório em qualquer matéria.',
      ],
      correctIndex: 0,
      explanation:
        'O art. 29, caput, da CF/88 exige que a Lei Orgânica (e suas emendas, por simetria) seja votada em dois turnos, com interstício mínimo de 10 dias, aprovada por dois terços (2/3) dos membros da Câmara Municipal, sendo promulgada pela própria Câmara (sem sanção do Prefeito).',
      difficulty: 'medio',
      legalRef: 'CF/88, art. 29, caput',
      source: 'local',
    },
    {
      id: 'esp-1-7-1-q2',
      question:
        'Entre as espécies normativas elaboradas no processo legislativo municipal, assinale aquelas que NÃO são submetidas à sanção ou ao veto do Prefeito Municipal:',
      options: [
        'Lei Ordinária e Lei Complementar.',
        'Decreto Legislativo e Resolução.',
        'Lei Complementar e Decreto Legislativo.',
        'Lei Ordinária e Resolução.',
      ],
      correctIndex: 1,
      explanation:
        'Atos de competência exclusiva da Câmara Municipal — como Emendas à Lei Orgânica, Decretos Legislativos (efeitos externos) e Resoluções (matéria interna) — não passam pela fase de sanção ou veto do Chefe do Executivo.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'esp-1-7-1-q3',
      question:
        'Aprovado um projeto de lei ordinária pela Câmara Municipal e enviado ao Prefeito, caso este permaneça em silêncio após transcorrido o prazo constitucional de 15 dias úteis, ocorrerá:',
      options: [
        'Veto tácito automático.',
        'Arquivamento definitivo da proposição.',
        'Sanção tácita do projeto de lei.',
        'Conversão automática em lei complementar.',
      ],
      correctIndex: 2,
      explanation:
        'Por simetria ao art. 66, § 3º, da CF/88, decorrido o prazo de 15 dias úteis sem manifestação expressa do Chefe do Executivo (sanção ou veto), o silêncio importará sanção tácita — nunca veto tácito.',
      difficulty: 'facil',
      legalRef: 'CF/88, art. 66, § 3º',
      source: 'local',
    },
  ],
  'l-1-7-2': [
    {
      id: 'esp-1-7-2-q1',
      question:
        'De acordo com a Lei Complementar nº 95/1998 (que dispõe sobre elaboração, redação, alteração e consolidação das leis), a unidade básica de articulação do texto legal e a forma correta de sua numeração são:',
      options: [
        'Parágrafo, numerado por algarismos romanos até o décimo.',
        'Inciso, numerado de forma ordinal até o nono e cardinal a partir do décimo.',
        'Artigo, numerado exclusivamente por algarismos cardinais seguidos de ponto desde o primeiro.',
        'Artigo, com numeração ordinal até o nono ("Art. 1º" a "Art. 9º") e cardinal a partir do décimo ("Art. 10.").',
      ],
      correctIndex: 3,
      explanation:
        'Nos termos do art. 10, inciso I, da LC nº 95/1998, o artigo é a unidade básica de articulação e será indicado pela abreviatura "Art.", seguida de numeração ordinal até o nono ("Art. 9º") e cardinal acompanhada de ponto a partir do décimo ("Art. 10.").',
      difficulty: 'facil',
      legalRef: 'LC nº 95/1998, art. 10, I',
      source: 'local',
    },
    {
      id: 'esp-1-7-2-q2',
      question:
        'Segundo a LC nº 95/1998, a ordem hierárquica correta de desdobramento dos dispositivos de um artigo é:',
      options: [
        'Parágrafos (§), incisos (algarismos romanos), alíneas (letras minúsculas) e itens (algarismos arábicos).',
        'Incisos (letras minúsculas), parágrafos (algarismos romanos), itens e alíneas.',
        'Parágrafos (§), alíneas (algarismos arábicos), incisos (algarismos romanos) e itens.',
        'Alíneas (letras maiúsculas), incisos (algarismos romanos), parágrafos e itens.',
      ],
      correctIndex: 0,
      explanation:
        'Conforme o art. 10, II a V, da LC nº 95/1998: os artigos desdobram-se em parágrafos ou em incisos; os parágrafos em incisos; os incisos (algarismos romanos) em alíneas (letras minúsculas); e as alíneas em itens (algarismos arábicos).',
      difficulty: 'facil',
      legalRef: 'LC nº 95/1998, art. 10, II a V',
      source: 'local',
    },
    {
      id: 'esp-1-7-2-q3',
      question:
        'Quanto à cláusula de revogação na parte final de uma lei, a LC nº 95/1998 determina que:',
      options: [
        'Deve ser utilizada obrigatoriamente a expressão genérica "revogam-se as disposições em contrário".',
        'Deve enumerar expressamente as leis ou disposições legais revogadas.',
        'A revogação só pode constar na ementa, sendo proibida no articulado final.',
        'Não é necessário indicar a vigência nem a revogação, pois ambas decorrem do preâmbulo.',
      ],
      correctIndex: 1,
      explanation:
        'O art. 9º da LC nº 95/1998 (redação dada pela LC nº 107/2001) dispõe que a cláusula de revogação deverá enumerar, expressamente, as leis ou disposições legais revogadas, afastando a antiga prática da cláusula genérica "revogam-se as disposições em contrário".',
      difficulty: 'medio',
      legalRef: 'LC nº 95/1998, art. 9º',
      source: 'local',
    },
  ],

  // =========================================================================
  // 1.8 Redação Oficial
  // =========================================================================
  'l-1-8-1': [
    {
      id: 'esp-1-8-1-q1',
      question:
        'Segundo o Manual de Redação da Presidência da República (3ª edição), os dois fechos oficiais padronizados para comunicações oficiais são:',
      options: [
        '"Cordialmente," (para autoridades superiores) e "Atenciosamente," (para autoridades inferiores).',
        '"Saudações," (para servidores) e "Respeitosamente," (para particulares).',
        '"Respeitosamente," (para autoridades superiores) e "Atenciosamente," (para autoridades de mesma hierarquia ou hierarquia inferior).',
        '"Com estima e consideração," (para todas as autoridades públicas).',
      ],
      correctIndex: 2,
      explanation:
        'O Manual de Redação da Presidência da República adota apenas dois fechos: "Respeitosamente," (seguido de vírgula) para autoridades superiores (inclusive o Presidente da República) e "Atenciosamente," para autoridades de mesma hierarquia ou hierarquia inferior.',
      difficulty: 'facil',
      legalRef: 'Manual de Redação da Presidência da República (3ª ed.)',
      source: 'local',
    },
    {
      id: 'esp-1-8-1-q2',
      question:
        'Em um ofício encaminhado a um Vereador da Câmara Municipal de Cuiabá, qual alternativa apresenta concordância gramatical e uso do pronome de tratamento em conformidade com a Redação Oficial?',
      options: [
        '"Solicito a Vossa Excelência que envieis vosso parecer até sexta-feira."',
        '"Vossa Excelência apresentastes um projeto muito relevante para a população."',
        '"Encaminho-vos, Excelentíssimo Vereador, a pauta que Vossa Excelência solicitastes."',
        '"Solicito a Vossa Excelência que encaminhe seu parecer técnico até sexta-feira."',
      ],
      correctIndex: 3,
      explanation:
        'Embora os pronomes de tratamento como "Vossa Excelência" se refiram à 2ª pessoa (o destinatário), toda a concordância verbal e pronominal (possessivos e oblíquos) deve ser feita obrigatoriamente na 3ª pessoa ("encaminhe", "seu parecer").',
      difficulty: 'medio',
      legalRef: 'Manual de Redação da Presidência da República (3ª ed.)',
      source: 'local',
    },
    {
      id: 'esp-1-8-1-q3',
      question:
        'A 3ª edição do Manual de Redação da Presidência da República promoveu uma importante unificação documental conhecida como "padrão ofício", que passou a abranger os antigos expedientes:',
      options: [
        'Ofício, aviso e memorando.',
        'Ata, parecer e certidão.',
        'Decreto, portaria e resolução.',
        'Requerimento, circular e edital de citação.',
      ],
      correctIndex: 0,
      explanation:
        'A 3ª edição do MRPR aboliu a distinção formal entre aviso, ofício e memorando, reunindo todos eles sob a nomenclatura e diagramação únicas do "padrão ofício".',
      difficulty: 'medio',
      legalRef: 'Manual de Redação da Presidência da República (3ª ed.)',
      source: 'local',
    },
  ],
  'l-1-8-2': [
    {
      id: 'esp-1-8-2-q1',
      question:
        'Durante a lavratura manuscrita da ata de uma sessão ordinária da Câmara, o técnico percebe, no exato instante da escrita, que registrou incorretamente o nome de um vereador. Segundo a técnica de redação oficial de atas, ele deve:',
      options: [
        'Apagar o erro com corretivo líquido e sobrescrever o nome correto.',
        'Não rasurar nem deixar espaços em branco, empregando a palavra corretiva "digo" seguida da informação exata.',
        'Deixar o parágrafo em branco e recomeçar a ata em outra página avulsa.',
        'Riscar o nome com caneta vermelha e rubricar na margem direita.',
      ],
      correctIndex: 1,
      explanation:
        'A ata é documento de valor probatório e deve ser redigida de forma sequencial, sem rasuras, sem emendas e sem espaços em branco (nem parágrafos abertos). Erros percebidos no momento da redação corrigem-se com "digo"; erros notados após a conclusão registram-se ao final com "em tempo".',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'esp-1-8-2-q2',
      question:
        'No expediente legislativo, não se deve confundir "ata" com "pauta". Assinale a distinção correta:',
      options: [
        'A ata é elaborada antes da sessão para organizar a votação; a pauta é assinada após o encerramento para validar presenças.',
        'Ambas são denominações equivalentes de um parecer jurídico conclusivo.',
        'A pauta é a relação prévia dos assuntos a serem tratados na reunião ou sessão; a ata é o registro fiel dos fatos e deliberações ocorridos.',
        'A pauta tem valor de lei ordinária e a ata é exclusiva de audiências judiciais.',
      ],
      correctIndex: 2,
      explanation:
        'A pauta (ou ordem do dia, no âmbito parlamentar) antecede o encontro, elencando os temas previstos para debate e votação. A ata é posterior/simultânea à reunião e documenta o que efetivamente aconteceu e foi decidido.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'esp-1-8-2-q3',
      question:
        'O documento administrativo que apresenta uma síntese resumida, objetiva e ordenada do conteúdo de um processo, projeto de lei ou tramitação, facilitando sua consulta rápida, denomina-se:',
      options: [
        'Apostila.',
        'Alvará.',
        'Ofício-circular.',
        'Sinopse.',
      ],
      correctIndex: 3,
      explanation:
        'Na rotina legislativa e administrativa, a sinopse consiste em um resumo conciso e ordenado de documento, projeto ou tramitação; o relatório é a exposição técnica detalhada; e o requerimento é a petição escrita solicitando providência, informação ou direito.',
      difficulty: 'medio',
      source: 'local',
    },
  ],

  // =========================================================================
  // 1.9 Arquivologia
  // =========================================================================
  'l-1-9-1': [
    {
      id: 'esp-1-9-1-q1',
      question:
        'De acordo com a Teoria das Três Idades dos arquivos (ciclo vital dos documentos), a passagem de documentos do arquivo corrente (1ª idade) para o arquivo intermediário (2ª idade) e a passagem para o arquivo permanente (3ª idade) denominam-se, respectivamente:',
      options: [
        'Transferência e recolhimento.',
        'Recolhimento e transferência.',
        'Autuação e expedição.',
        'Eliminação e tombamento.',
      ],
      correctIndex: 0,
      explanation:
        'Na Arquivologia, transferência é a passagem de documentos do arquivo corrente para o intermediário (aguarda cumprimento de prazos da tabela de temporalidade). Recolhimento é a entrada de documentos no arquivo permanente (sejam vindos do intermediário ou diretamente do corrente).',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'esp-1-9-1-q2',
      question:
        'Em relação aos documentos classificados na 3ª idade (arquivo permanente), dotados de valor secundário (histórico, cultural ou probatório), é correto afirmar que:',
      options: [
        'Podem ser descartados após 5 anos, desde que haja autorização verbal do chefe do setor.',
        'Jamais podem ser eliminados, mesmo após microfilmagem ou digitalização.',
        'Permanecem sempre na mesa do servidor que os produziu, por terem uso diário obrigatório.',
        'São classificados exclusivamente por valor administrativo imediato.',
      ],
      correctIndex: 1,
      explanation:
        'Conforme os princípios arquivísticos e a Lei nº 8.159/1991, os documentos de valor permanente (3ª idade) são inalienáveis, imprescritíveis e NUNCA podem ser eliminados — a digitalização ou microfilmagem serve para preservação e difusão, não autorizando o descarte do original.',
      difficulty: 'facil',
      legalRef: 'Lei nº 8.159/1991, art. 10',
      source: 'local',
    },
    {
      id: 'esp-1-9-1-q3',
      question:
        'No setor de protocolo de uma Câmara Municipal, a atividade específica que consiste em abrir formalmente um processo, reunindo documentos, atribuindo numeração única e colocando capa e etiqueta identificadora, é chamada de:',
      options: [
        'Desarquivamento.',
        'Higienização preventiva.',
        'Autuação.',
        'Expurgo.',
      ],
      correctIndex: 2,
      explanation:
        'As atividades típicas do protocolo incluem recebimento, registro, classificação, autuação (formação formal do processo com capa, numeração e ordenação das peças), expedição/distribuição e controle da tramitação.',
      difficulty: 'medio',
      source: 'local',
    },
  ],
  'l-1-9-2': [
    {
      id: 'esp-1-9-2-q1',
      question:
        'Na Arquivologia, quanto à necessidade ou não de consulta a um índice auxiliar para localizar documentos, os métodos alfabético e numérico classificam-se, respectivamente, como:',
      options: [
        'Ambos diretos.',
        'Indireto e direto.',
        'Ambos indiretos.',
        'Direto e indireto.',
      ],
      correctIndex: 3,
      explanation:
        'Os métodos alfabético e geográfico são diretos porque permitem buscar o documento diretamente na pasta/caixa sem consultar outro instrumento. O método numérico (simples, cronológico ou dígito-terminal) é indireto, pois exige um índice alfabético auxiliar para identificar o número atribuído.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'esp-1-9-2-q2',
      question:
        'Aplicando as regras clássicas de alfabetação para nomes de pessoas físicas, qual é a forma correta de arquivar a pasta nominal de "João da Silva Júnior"?',
      options: [
        'SILVA JÚNIOR, João da.',
        'JÚNIOR, João da Silva.',
        'DA SILVA, João Júnior.',
        'JOÃO DA SILVA JÚNIOR.',
      ],
      correctIndex: 0,
      explanation:
        'Nas regras de alfabetação, os graus de parentesco que acompanham o sobrenome (Filho, Júnior, Neto, Sobrinho) NÃO se separam do último sobrenome. Portanto, arquiva-se como "SILVA JÚNIOR, João da".',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'esp-1-9-2-q3',
      question:
        'A intervenção técnica de caráter curativo realizada em documentos físicos já deteriorados — como rasgos, perda de suporte ou ataque de fungos e insetos — para recuperar sua integridade física denomina-se:',
      options: [
        'Acondicionamento.',
        'Restauração.',
        'Temporalidade.',
        'Notação.',
      ],
      correctIndex: 1,
      explanation:
        'Preservação abrange políticas amplas de proteção do acervo; conservação refere-se a medidas preventivas e controle ambiental (temperatura, umidade, luz UV, ventilação e higienização); restauração é a intervenção curativa para reparar documentos já danificados.',
      difficulty: 'medio',
      source: 'local',
    },
  ],

  // =========================================================================
  // 1.10 Contabilidade Pública e Orçamento
  // =========================================================================
  'l-1-10-1': [
    {
      id: 'esp-1-10-1-q1',
      question:
        'Segundo a Lei nº 4.320/1964, a sequência clássica dos estágios da DESPESA pública orçamentária, após sua fixação na LOA, é:',
      options: [
        'Previsão, lançamento e arrecadação.',
        'Liquidação, empenho e recolhimento.',
        'Empenho, liquidação e pagamento.',
        'Lançamento, liquidação e pagamento.',
      ],
      correctIndex: 2,
      explanation:
        'Na execução da despesa orçamentária (Lei nº 4.320/1964, arts. 58 a 65), após a fixação na LOA ocorrem: Empenho (reserva da dotação), Liquidação (verificação do direito adquirido pelo credor) e Pagamento (entrega do recurso financeiro). PLAR (Previsão, Lançamento, Arrecadação, Recolhimento) refere-se à receita.',
      difficulty: 'facil',
      legalRef: 'Lei nº 4.320/1964, arts. 58 a 65',
      source: 'local',
    },
    {
      id: 'esp-1-10-1-q2',
      question:
        'De acordo com o art. 35 da Lei nº 4.320/1964, pertencem ao exercício financeiro (regime orçamentário misto):',
      options: [
        'As receitas previstas e as despesas efetivamente pagas no exercício.',
        'As receitas lançadas e as despesas liquidadas no exercício.',
        'Tanto receitas quanto despesas pelo regime exclusivo de caixa.',
        'As receitas nele arrecadadas (caixa) e as despesas nele legalmente empenhadas (competência).',
      ],
      correctIndex: 3,
      explanation:
        'O art. 35 da Lei nº 4.320/1964 consagra o regime orçamentário misto: pertencem ao exercício financeiro as receitas nele arrecadadas (critério de caixa) e as despesas nele legalmente empenhadas (critério de competência).',
      difficulty: 'medio',
      legalRef: 'Lei nº 4.320/1964, art. 35',
      source: 'local',
    },
    {
      id: 'esp-1-10-1-q3',
      question:
        'Na classificação da receita orçamentária por categoria econômica (Lei nº 4.320/1964, art. 11), são exemplos típicos de Receita de Capital:',
      options: [
        'Operações de crédito (empréstimos obtidos) e alienação de bens.',
        'Impostos municipais (IPTU e ISS) e receitas de serviços.',
        'Taxas de poder de polícia e contribuições de melhoria.',
        'Transferências correntes destinadas à manutenção de pessoal.',
      ],
      correctIndex: 0,
      explanation:
        'São Receitas de Capital as provenientes de operações de crédito, alienação de bens, amortização de empréstimos concedidos, transferências de capital e outras de capital. Impostos, taxas, contribuições e receitas de serviços classificam-se como Receitas Correntes.',
      difficulty: 'medio',
      legalRef: 'Lei nº 4.320/1964, art. 11',
      source: 'local',
    },
  ],
  'l-1-10-2': [
    {
      id: 'esp-1-10-2-q1',
      question:
        'Entre os instrumentos de planejamento orçamentário previstos no art. 165 da Constituição Federal, aquele que estabelece, de forma regionalizada, as diretrizes, objetivos e metas da Administração Pública para as despesas de capital e para as relativas aos programas de duração continuada, com vigência de 4 anos, é:',
      options: [
        'A Lei de Diretrizes Orçamentárias (LDO).',
        'O Plano Plurianual (PPA).',
        'A Lei Orçamentária Anual (LOA).',
        'O Balanço Orçamentário Consolidado.',
      ],
      correctIndex: 1,
      explanation:
        'O PPA (art. 165, § 1º, CF/88) é o instrumento de médio prazo (4 anos): vigora do 2º ano do mandato do Chefe do Executivo até o fim do 1º ano do mandato subsequente e fixa diretrizes, objetivos e metas (DOM) para despesas de capital e programas de duração continuada.',
      difficulty: 'facil',
      legalRef: 'CF/88, art. 165, § 1º',
      source: 'local',
    },
    {
      id: 'esp-1-10-2-q2',
      question:
        'O princípio orçamentário segundo o qual a Lei Orçamentária Anual não conterá dispositivo estranho à previsão da receita e à fixação da despesa — ressalvadas a autorização para abertura de créditos suplementares e a contratação de operações de crédito — é o princípio da:',
      options: [
        'Anualidade.',
        'Não afetação de impostos.',
        'Exclusividade.',
        'Universalidade.',
      ],
      correctIndex: 2,
      explanation:
        'Previsto no art. 165, § 8º, da CF/88, o princípio da exclusividade (pureza orçamentária) busca impedir as chamadas "caudas orçamentárias", permitindo na LOA apenas previsão de receita, fixação de despesa e as exceções expressas (créditos suplementares e operações de crédito, ainda que por antecipação de receita).',
      difficulty: 'medio',
      legalRef: 'CF/88, art. 165, § 8º',
      source: 'local',
    },
    {
      id: 'esp-1-10-2-q3',
      question:
        'Conforme o art. 165, § 5º, da Constituição Federal, a Lei Orçamentária Anual (LOA) compreende três orçamentos distintos:',
      options: [
        'Orçamento de pessoal, orçamento de custeio e orçamento tributário.',
        'Orçamento ordinário, orçamento extraordinário e orçamento plurianual.',
        'Orçamento corrente, orçamento de capital e orçamento da dívida ativa.',
        'Orçamento fiscal, orçamento de investimento das empresas estatais e orçamento da seguridade social.',
      ],
      correctIndex: 3,
      explanation:
        'A LOA integra, sob o princípio da unidade, três peças orçamentárias: o orçamento fiscal (Poderes, órgãos, fundos e entidades), o orçamento de investimento das empresas em que o ente detenha a maioria do capital social com direito a voto e o orçamento da seguridade social.',
      difficulty: 'medio',
      legalRef: 'CF/88, art. 165, § 5º',
      source: 'local',
    },
  ],

  // =========================================================================
  // 1.11 Rotinas e Segurança do Trabalho
  // =========================================================================
  'l-1-11-1': [
    {
      id: 'esp-1-11-1-q1',
      question:
        'Durante o atendimento presencial na recepção da Câmara Municipal, um cidadão demonstra irritação por não encontrar imediatamente o setor responsável por sua demanda. Qual postura do técnico legislativo reflete corretamente as boas práticas de atendimento e gestão de conflitos?',
      options: [
        'Manter a calma, praticar escuta ativa sem interromper, validar o transtorno e focar na solução ou no encaminhamento adequado.',
        'Elevar o tom de voz para restabelecer autoridade e encerrar o atendimento rapidamente.',
        'Prometer prazo imediato de aprovação do pedido do cidadão, mesmo sem consultar a autoridade competente.',
        'Ignorar o relato do cidadão e atender apenas quem estiver em silêncio na fila.',
      ],
      correctIndex: 0,
      explanation:
        'A gestão eficaz de conflitos no atendimento público baseia-se em autocontrole emocional, escuta ativa, empatia e foco no problema (não na pessoa), evitando promessas de prazos ou resultados sem confirmação técnica.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'esp-1-11-1-q2',
      question:
        'Nos termos da Lei nº 10.048/2000 (atualizada) e do Estatuto da Pessoa Idosa, sobre o atendimento prioritário em repartições públicas, assinale a alternativa correta:',
      options: [
        'A prioridade aplica-se exclusivamente a servidores efetivos em horário de almoço.',
        'Têm direito ao atendimento prioritário pessoas com deficiência, pessoas com transtorno do espectro autista, idosos (com prioridade especial para maiores de 80 anos), gestantes, lactantes, pessoas com crianças de colo, obesos e pessoas com mobilidade reduzida.',
        'A legislação permite cobrar taxa adicional para agilizar o atendimento prioritário.',
        'Gestantes e lactantes não gozam de atendimento prioritário em órgãos do Poder Legislativo.',
      ],
      correctIndex: 1,
      explanation:
        'A Lei nº 10.048/2000 (com redações atualizadas, inclusive pela Lei nº 14.626/2023) garante atendimento prioritário em órgãos públicos às pessoas com deficiência, TEA, idosos (com prioridade especial aos maiores de 80 anos conforme o art. 3º, § 2º, da Lei nº 10.741/2003), gestantes, lactantes, pessoas com criança de colo, obesos, pessoas com mobilidade reduzida e doadores de sangue (conforme regras legais).',
      difficulty: 'medio',
      legalRef: 'Lei nº 10.048/2000; Lei nº 10.741/2003',
      source: 'local',
    },
    {
      id: 'esp-1-11-1-q3',
      question:
        'No processo de comunicação interpessoal durante o atendimento ao público, a postura corporal, o contato visual, as expressões faciais e o tom de voz compõem a chamada comunicação:',
      options: [
        'Redacional oficial.',
        'Estenográfica.',
        'Não verbal (e paraverbal), que influencia diretamente a percepção de acolhimento e clareza pelo cidadão.',
        'Burocrática unilateral.',
      ],
      correctIndex: 2,
      explanation:
        'A comunicação não verbal (gestos, postura, contato visual e expressão facial) e os elementos paraverbais (tom de voz, ritmo, volume) reforçam ou contradizem o discurso falado, sendo essenciais para transmitir profissionalismo, empatia e confiança no atendimento.',
      difficulty: 'facil',
      source: 'local',
    },
  ],
  'l-1-11-2': [
    {
      id: 'esp-1-11-2-q1',
      question:
        'Na classificação dos riscos ocupacionais utilizada em mapas de risco (5 grupos e respectivas cores), assinale a associação CORRETA:',
      options: [
        'Físicos (vermelho) e Químicos (verde).',
        'Biológicos (amarelo) e Ergonômicos (marrom).',
        'De Acidentes/Mecânicos (verde) e Físicos (azul).',
        'Físicos (verde), Químicos (vermelho), Biológicos (marrom), Ergonômicos (amarelo) e de Acidentes/Mecânicos (azul).',
      ],
      correctIndex: 3,
      explanation:
        'As cores padronizadas dos 5 grupos de riscos ocupacionais são: Físicos (verde — ex.: ruído, radiação, frio/calor), Químicos (vermelho — poeiras, gases, vapores), Biológicos (marrom — vírus, bactérias, fungos), Ergonômicos (amarelo — postura, repetitividade) e de Acidentes/Mecânicos (azul — arranjo físico, choque elétrico).',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'esp-1-11-2-q2',
      question:
        'De acordo com a hierarquia das medidas de controle de riscos ocupacionais e as Normas Regulamentadoras (especialmente a NR-6), é correto afirmar que:',
      options: [
        'As medidas de proteção coletiva (EPC) têm prioridade sobre o uso de equipamentos de proteção individual (EPI), e o EPI deve ser fornecido gratuitamente pelo empregador em perfeito estado.',
        'O EPI deve ser preferido em primeiro lugar, antes de qualquer medida de eliminação do risco ou proteção coletiva.',
        'O custo de aquisição e reposição do EPI pode ser descontado integralmente do salário do trabalhador.',
        'O EPI pode ser utilizado sem Certificado de Aprovação (CA) sempre que houver acordo verbal com a equipe.',
      ],
      correctIndex: 0,
      explanation:
        'A hierarquia de controle determina priorizar: (1) eliminação/substituição do risco; (2) medidas de proteção coletiva (EPC); (3) medidas administrativas/organização do trabalho; e (4) EPI. Nos termos da NR-6, o EPI deve possuir Certificado de Aprovação (CA) e ser fornecido gratuitamente pelo empregador.',
      difficulty: 'facil',
      legalRef: 'CLT, art. 166; NR-6',
      source: 'local',
    },
    {
      id: 'esp-1-11-2-q3',
      question:
        'A respeito da Comissão Interna de Prevenção de Acidentes e de Assédio (CIPA), disciplinada pela NR-5, assinale a alternativa correta:',
      options: [
        'É um órgão punitivo encarregado exclusivamente de demitir empregados envolvidos em acidentes.',
        'Tem objetivo preventivo de acidentes e doenças relacionados ao trabalho (além de ações contra o assédio), atuando de modo compatível com a preservação da vida e da saúde do trabalhador.',
        'Substitui inteiramente o atendimento médico hospitalar e dispensa a existência do SESMT.',
        'É composta exclusivamente por diretores nomeados pelo empregador, vedada participação de representantes dos trabalhadores.',
      ],
      correctIndex: 1,
      explanation:
        'A CIPA (NR-5, atualizada pela Lei nº 14.457/2022) tem finalidade eminentemente preventiva: observa e relata condições de risco, propõe medidas de melhoria junto ao SESMT e atua na prevenção e combate ao assédio sexual e demais formas de violência no trabalho. Sua composição envolve representantes do empregador e dos empregados.',
      difficulty: 'medio',
      legalRef: 'NR-5; Lei nº 14.457/2022',
      source: 'local',
    },
  ],
};
