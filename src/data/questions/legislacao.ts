import type { QuestionItem } from '../../types';

export const QUESTOES_LEGISLACAO: Record<string, QuestionItem[]> = {
  // ===========================================================================
  // 2.1.1 — Lei Orgânica de Cuiabá — Disposições Gerais, Autonomia e Competências
  // ===========================================================================
  'l-2-1-1': [
    {
      id: 'leg-2-1-1-1',
      question:
        'De acordo com os preceitos constitucionais aplicáveis à Lei Orgânica do Município de Cuiabá, a votação e aprovação da Lei Orgânica — bem como de suas emendas — ocorrem:',
      options: [
        'Em turno único, por maioria absoluta dos membros da Câmara Municipal, sujeita à sanção do Prefeito.',
        'Em dois turnos, com interstício mínimo de dez dias, aprovada por dois terços dos membros da Câmara Municipal, sendo promulgada pela própria Câmara.',
        'Em dois turnos, com interstício mínimo de cinco dias, aprovada por maioria simples dos vereadores presentes, com veto facultado ao Chefe do Executivo.',
        'Em turno único, por quórum de três quintos dos membros da Câmara Municipal, promulgada pelo Tribunal de Justiça do Estado.',
      ],
      correctIndex: 1,
      explanation:
        'Nos termos do art. 29 da Constituição Federal, que rege a Lei Orgânica Municipal, sua aprovação (e a de suas emendas) exige dois turnos de votação, interstício mínimo de 10 dias e quórum qualificado de 2/3 dos membros da Câmara Municipal, sendo promulgada pela própria Câmara — sem sanção ou veto do Prefeito.',
      difficulty: 'facil',
      legalRef: 'LOM Cuiabá / Art. 29 CF',
      source: 'local',
    },
    {
      id: 'leg-2-1-1-2',
      question:
        'Sobre as competências legislativas e administrativas atribuídas ao Município pela Constituição Federal e reproduzidas na Lei Orgânica de Cuiabá, é CORRETO afirmar que compete privativamente ao Município:',
      options: [
        'Legislar sobre direito civil, comercial, penal e processual no território municipal.',
        'Emitir moeda e regulamentar o sistema financeiro e creditício local.',
        'Instituir e manter serviço de segurança pública estadual e polícia judiciária própria.',
        'Legislar sobre assuntos de interesse local e suplementar a legislação federal e estadual no que couber.',
      ],
      correctIndex: 3,
      explanation:
        'O art. 30, I e II, da CF/88 estabelece a competência municipal para legislar sobre assuntos de interesse local e suplementar a legislação federal e estadual no que couber. Direito civil/penal/processual e moeda são competências privativas da União (art. 22 CF), e polícia judiciária cabe à União e aos Estados.',
      difficulty: 'medio',
      legalRef: 'LOM Cuiabá / Art. 30 CF',
      source: 'local',
    },
    {
      id: 'leg-2-1-1-3',
      question:
        'Assinale a alternativa que apresenta um exemplo de competência material COMUM do Município de Cuiabá em conjunto com a União, os Estados e o Distrito Federal:',
      options: [
        'Proteger o meio ambiente, combater a poluição e preservar as florestas, a fauna e a flora.',
        'Instituir e arrecadar o Imposto sobre a Propriedade Predial e Territorial Urbana (IPTU).',
        'Organizar e manter o transporte coletivo urbano municipal, por concessão ou permissão.',
        'Elaborar o Plano Diretor e promover o adequado ordenamento territorial urbano.',
      ],
      correctIndex: 0,
      explanation:
        'A proteção do meio ambiente, o combate à poluição e a preservação das florestas, da fauna e da flora integram a competência administrativa comum (art. 23, VI e VII, da CF/88). Já o IPTU, o transporte coletivo local e o ordenamento territorial são competências próprias/privativas do Município (art. 30 CF).',
      difficulty: 'medio',
      legalRef: 'LOM Cuiabá / Art. 23 CF',
      source: 'local',
    },
    {
      id: 'leg-2-1-1-4',
      question:
        'A respeito da natureza jurídica e da autonomia do Município de Cuiabá na Federação brasileira, assinale a alternativa CORRETA:',
      options: [
        'O Município possui soberania plena, podendo elaborar sua Lei Orgânica independentemente das Constituições Federal e Estadual.',
        'A autonomia municipal compreende os Poderes Executivo, Legislativo e Judiciário próprios em âmbito local.',
        'O Município é ente federativo dotado de autonomia política, administrativa, financeira e de auto-organização, mas não detém soberania nem Poder Judiciário próprio.',
        'O Município está hierarquicamente subordinado ao Estado de Mato Grosso no exercício de suas competências de interesse local.',
      ],
      correctIndex: 2,
      explanation:
        'Na República Federativa do Brasil, apenas a União (Estado brasileiro) detém soberania. Os Municípios são entes federativos dotados de autonomia (política, administrativa, financeira e de auto-organização), sem subordinação hierárquica ao Estado, devendo sua Lei Orgânica observar os princípios da CF/88 e da Constituição Estadual. Municípios não têm Poder Judiciário próprio.',
      difficulty: 'dificil',
      legalRef: 'LOM Cuiabá / Arts. 18 e 29 CF',
      source: 'local',
    },
    {
      id: 'leg-2-1-1-5',
      question:
        'Aprovada uma proposta de Emenda à Lei Orgânica do Município de Cuiabá pelo Plenário da Câmara Municipal, observados os dois turnos e o quórum constitucional, qual deve ser o encaminhamento subsequente?',
      options: [
        'Remessa ao Prefeito para sanção expressa ou veto no prazo de quinze dias úteis.',
        'Promulgação pela própria Mesa Diretora da Câmara Municipal, sem participação do Prefeito.',
        'Submissão obrigatória à homologação prévia pela Assembleia Legislativa de Mato Grosso.',
        'Publicação provisória seguida de referendo popular obrigatório em todos os casos.',
      ],
      correctIndex: 1,
      explanation:
        'Propostas de Emenda à Lei Orgânica não são submetidas à sanção nem ao veto do Chefe do Poder Executivo. Assim como ocorre com a Emenda Constitucional em âmbito federal, a promulgação cabe à própria Mesa Diretora da Câmara Municipal.',
      difficulty: 'facil',
      legalRef: 'LOM Cuiabá / Art. 29 CF',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 2.1.2 — Poder Legislativo na Lei Orgânica de Cuiabá
  // ===========================================================================
  'l-2-1-2': [
    {
      id: 'leg-2-1-2-1',
      question:
        'Considerando a organização temporal do Poder Legislativo Municipal prevista no ordenamento constitucional e na Lei Orgânica de Cuiabá, cada legislatura tem duração de:',
      options: [
        'Dois anos, dividida em duas sessões legislativas anuais.',
        'Quatro anos, dividida em duas sessões legislativas bienais.',
        'Quatro anos, compreendendo quatro sessões legislativas anuais.',
        'Cinco anos, correspondendo a uma sessão legislativa contínua.',
      ],
      correctIndex: 2,
      explanation:
        'Cada legislatura municipal acompanha o mandato eletivo dos vereadores, durando 4 anos, divididos em 4 sessões legislativas anuais (distintas da legislatura e das sessões plenárias ordinárias ou extraordinárias).',
      difficulty: 'facil',
      legalRef: 'LOM Cuiabá / Art. 29 CF',
      source: 'local',
    },
    {
      id: 'leg-2-1-2-2',
      question:
        'No exercício do mandato parlamentar, os vereadores de Cuiabá gozam de inviolabilidade por suas opiniões, palavras e votos. Conforme o art. 29, VIII, da Constituição Federal e a Lei Orgânica, essa garantia aplica-se:',
      options: [
        'No exercício do mandato e dentro da circunscrição do Município.',
        'Em todo o território nacional, mesmo para declarações sem relação com o mandato.',
        'Apenas durante o horário oficial de realização das sessões ordinárias no Plenário.',
        'Somente após autorização prévia da Mesa Diretora para cada pronunciamento.',
      ],
      correctIndex: 0,
      explanation:
        'Diferentemente de deputados e senadores, a inviolabilidade material (imunidade material) dos vereadores possui duplo limite constitucional: deve ocorrer no exercício do mandato e na circunscrição territorial do respectivo Município (art. 29, VIII, CF/88).',
      difficulty: 'medio',
      legalRef: 'LOM Cuiabá / Art. 29, VIII, CF',
      source: 'local',
    },
    {
      id: 'leg-2-1-2-3',
      question:
        'No tocante ao controle externo e ao julgamento das contas anuais do Prefeito Municipal pela Câmara de Cuiabá, com o auxílio do Tribunal de Contas do Estado de Mato Grosso (TCE-MT), o parecer prévio emitido pelo TCE-MT:',
      options: [
        'É meramente opinativo e pode ser afastado por maioria simples dos vereadores presentes.',
        'É vinculante e definitivo, não podendo ser contrariado pela Câmara Municipal em nenhuma hipótese.',
        'Só deixa de prevalecer se assim decidir o Chefe do Poder Executivo mediante decreto motivado.',
        'Só deixará de prevalecer por decisão de dois terços dos membros da Câmara Municipal.',
      ],
      correctIndex: 3,
      explanation:
        'Conforme o art. 31, § 2º, da CF/88, o parecer prévio emitido pelo órgão competente (TCE-MT) sobre as contas que o Prefeito deve anualmente prestar só deixará de prevalecer por decisão de 2/3 dos membros da Câmara Municipal.',
      difficulty: 'medio',
      legalRef: 'LOM Cuiabá / Art. 31, § 2º, CF',
      source: 'local',
    },
    {
      id: 'leg-2-1-2-4',
      question:
        'As atividades exercidas pela Câmara Municipal dividem-se em funções típicas e atípicas. Assinale a alternativa que identifica corretamente apenas funções TÍPICAS do Poder Legislativo Municipal:',
      options: [
        'Executar obras públicas urbanas e arrecadar tributos municipais.',
        'Legislar sobre matérias de interesse local e fiscalizar os atos e contas do Executivo.',
        'Administrar sua folha de pagamento e julgar demandas cíveis entre particulares.',
        'Expedir decretos regulamentares para fiel execução das leis e aplicar sanções penais.',
      ],
      correctIndex: 1,
      explanation:
        'As funções típicas do Poder Legislativo são legislar (elaborar leis de interesse local) e fiscalizar (controle externo, político e financeiro, com auxílio do TCE-MT). Administrar seus serviços internos e julgar o Prefeito por infrações político-administrativas são funções atípicas.',
      difficulty: 'facil',
      legalRef: 'LOM Cuiabá / Art. 31 CF',
      source: 'local',
    },
    {
      id: 'leg-2-1-2-5',
      question:
        'Em atendimento ao princípio da transparência e da fiscalização popular previsto no art. 31, § 3º, da Constituição Federal, as contas do Município ficarão anualmente à disposição de qualquer contribuinte, para exame e apreciação, durante o prazo de:',
      options: [
        '15 (quinze) dias.',
        '30 (trinta) dias.',
        '60 (sessenta) dias.',
        '90 (noventa) dias.',
      ],
      correctIndex: 2,
      explanation:
        'O art. 31, § 3º, da CF/88 determina expressamente que as contas dos Municípios ficarão, durante sessenta dias, anualmente, à disposição de qualquer contribuinte, para exame e apreciação, o qual poderá questionar-lhes a legitimidade, nos termos da lei.',
      difficulty: 'dificil',
      legalRef: 'LOM Cuiabá / Art. 31, § 3º, CF',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 2.2.1 — Regimento Interno Res. nº 08/2016 — Sessões, Mesa Diretora e Lideranças
  // ===========================================================================
  'l-2-2-1': [
    {
      id: 'leg-2-2-1-1',
      question:
        'O Regimento Interno da Câmara Municipal de Cuiabá (Resolução nº 08/2016) disciplina o funcionamento interno do Poder Legislativo. Sobre a espécie normativa utilizada para aprová-lo ou alterá-lo, assinale a alternativa CORRETA:',
      options: [
        'É instituído e alterado por meio de Resolução, promulgada pela Mesa Diretora, sem sanção ou veto do Prefeito.',
        'Depende de Lei Ordinária de iniciativa conjunta do Prefeito e da Mesa Diretora.',
        'Exige Lei Complementar sancionada pelo Chefe do Poder Executivo municipal.',
        'Pode ser alterado por simples decreto administrativo expedido pelo Presidente da Câmara, sem deliberação do Plenário.',
      ],
      correctIndex: 0,
      explanation:
        'Matérias de competência interna corporis e organização dos trabalhos da Câmara Municipal são veiculadas por Resolução (como a Res. nº 08/2016), não sendo submetidas à sanção ou veto do Prefeito.',
      difficulty: 'facil',
      legalRef: 'Res. nº 08/2016 (RI-CMC)',
      source: 'local',
    },
    {
      id: 'leg-2-2-1-2',
      question:
        'No funcionamento regimental da Câmara Municipal de Cuiabá, as sessões plenárias destinadas à instalação da legislatura, à posse dos vereadores eleitos e à eleição da Mesa Diretora classificam-se como sessões:',
      options: [
        'Solenes.',
        'Extraordinárias.',
        'Preparatórias.',
        'Especiais de fiscalização.',
      ],
      correctIndex: 2,
      explanation:
        'As sessões preparatórias têm por objetivo organizar o início dos trabalhos legislativos (posse dos eleitos e eleição da Mesa Diretora). Sessões ordinárias seguem o calendário regular; extraordinárias tratam de matéria urgente/específica fora do período ou horário regular; e solenes/especiais destinam-se a homenagens ou debates temáticos.',
      difficulty: 'medio',
      legalRef: 'Res. nº 08/2016 (RI-CMC)',
      source: 'local',
    },
    {
      id: 'leg-2-2-1-3',
      question:
        'Considerando a distribuição de competências entre os órgãos internos da Câmara Municipal prevista no Regimento Interno, assinale a afirmativa CORRETA:',
      options: [
        'A Mesa Diretora é o órgão máximo e soberano de deliberação legislativa, sobrepondo-se às decisões do Plenário.',
        'A Mesa Diretora dirige os trabalhos legislativos e os serviços administrativos internos, enquanto o Plenário é o órgão máximo e soberano de deliberação da Casa.',
        'O Plenário possui apenas atribuições administrativas, cabendo exclusivamente às comissões aprovar leis municipais.',
        'A liderança partidária substitui a Mesa Diretora na gestão orçamentária e patrimonial da Câmara.',
      ],
      correctIndex: 1,
      explanation:
        'Na estrutura clássica do Legislativo municipal, a Mesa Diretora conduz os trabalhos legislativos e a gestão administrativa interna, ao passo que o Plenário constitui o órgão soberano e máximo de deliberação colegiada da Câmara.',
      difficulty: 'medio',
      legalRef: 'Res. nº 08/2016 (RI-CMC)',
      source: 'local',
    },
    {
      id: 'leg-2-2-1-4',
      question:
        'Sobre a atuação das lideranças partidárias, bancadas e blocos parlamentares no âmbito do Regimento Interno, e a composição das comissões da Câmara Municipal, é CORRETO afirmar que:',
      options: [
        'Apenas o partido com maior número de vereadores pode indicar líder para atuar nas sessões plenárias.',
        'Os líderes partidários exercem exclusivamente atribuições protocolares, sendo vedado encaminhar votações.',
        'Blocos parlamentares são vedados no âmbito municipal, sendo permitida apenas a atuação isolada de vereadores.',
        'As lideranças representam bancadas partidárias ou blocos parlamentares na condução política das deliberações, observando-se, tanto quanto possível, a representação proporcional na constituição das comissões.',
      ],
      correctIndex: 3,
      explanation:
        'No processo regimental, vereadores se agrupam em bancadas ou blocos parlamentares conduzidos por líderes (que falam pela bancada, encaminham votações e indicam representantes), devendo a composição das comissões assegurar, tanto quanto possível, a representação proporcional dos partidos ou blocos (princípio do art. 58, § 1º, CF/88 por simetria).',
      difficulty: 'dificil',
      legalRef: 'Res. nº 08/2016 (RI-CMC) / Art. 58 CF',
      source: 'local',
    },
    {
      id: 'leg-2-2-1-5',
      question:
        'Em uma sessão da Câmara Municipal composta por 27 vereadores, caso determinada proposição exija aprovação por maioria simples (relativa), qual condição deve ser satisfeita?',
      options: [
        'Estar presente a maioria absoluta dos membros da Casa e obter o voto favorável da maioria dos vereadores presentes.',
        'Obter o voto favorável de pelo menos dois terços de todos os vereadores integrantes da Câmara.',
        'Contar com a aprovação unânime dos líderes de todas as bancadas partidárias.',
        'Atingir necessariamente mais da metade do total de integrantes da Câmara em votos favoráveis, independentemente de quantos estiverem presentes.',
      ],
      correctIndex: 0,
      explanation:
        'Pela regra constitucional e regimental (art. 47 CF/88 por simetria), a maioria simples (relativa) requer quórum de instalação/abertura de votação correspondente à maioria absoluta dos membros e aprovação pela maioria dos votos dos presentes. A maioria absoluta exige mais da metade do total de membros em votos favoráveis, e 2/3 é quórum qualificado.',
      difficulty: 'facil',
      legalRef: 'Res. nº 08/2016 (RI-CMC) / Art. 47 CF',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 2.2.2 — Regimento Interno Res. nº 08/2016 — Tramitação de Proposições e Votações
  // ===========================================================================
  'l-2-2-2': [
    {
      id: 'leg-2-2-2-1',
      question:
        'Entre as espécies de proposições previstas no Regimento Interno da Câmara Municipal de Cuiabá, aquela utilizada pelo vereador para sugerir ao Poder Executivo ou a outro órgão público a adoção de medida de interesse público (sem força obrigatória de lei) denomina-se:',
      options: [
        'Projeto de Decreto Legislativo.',
        'Emenda Aglutinativa.',
        'Moção de Repúdio.',
        'Indicação.',
      ],
      correctIndex: 3,
      explanation:
        'A indicação é a proposição pela qual o parlamentar sugere a autoridade competente (em especial ao Poder Executivo) medidas ou providências de interesse público. Não se confunde com requerimento (pedido administrativo/legislativo formal) nem com moção (manifestação de pesar, aplauso, apoio, protesto ou repúdio).',
      difficulty: 'facil',
      legalRef: 'Res. nº 08/2016 (RI-CMC)',
      source: 'local',
    },
    {
      id: 'leg-2-2-2-2',
      question:
        'No processo legislativo regimental, as emendas constituem proposições acessórias destinadas a alterar o texto de um projeto principal. Uma emenda que resulta da fusão de outras emendas, ou de emenda com o texto da proposição principal, denomina-se emenda:',
      options: [
        'Supressiva.',
        'Aglutinativa.',
        'Aditiva.',
        'Modificativa.',
      ],
      correctIndex: 1,
      explanation:
        'A emenda aglutinativa nasce da fusão de outras emendas, ou destas com o texto principal, visando obter consenso. A supressiva exclui parte do texto; a aditiva acrescenta dispositivo; a modificativa altera a redação sem suprimir ou substituir sua substância; e a substitutiva troca integralmente o texto ou artigo.',
      difficulty: 'medio',
      legalRef: 'Res. nº 08/2016 (RI-CMC)',
      source: 'local',
    },
    {
      id: 'leg-2-2-2-3',
      question:
        'Acerca dos processos de votação adotados no Plenário da Câmara Municipal (votação simbólica e votação nominal), assinale a alternativa CORRETA:',
      options: [
        'A votação simbólica constitui a regra geral, enquanto a votação nominal registra individualmente o voto de cada vereador nos casos de quórum qualificado ou quando exigido pelo Regimento.',
        'A votação nominal é utilizada exclusivamente para eleições internas da Mesa Diretora, sendo proibida na apreciação de projetos de lei.',
        'Na votação simbólica, o voto de cada parlamentar é obrigatoriamente lido em ata nominalmente e assinado em livro próprio.',
        'Todas as proposições legislativas municipais exigem votação secreta por cédula como regra geral.',
      ],
      correctIndex: 0,
      explanation:
        'Nos Regimentos Internos legislativos, a votação simbólica é a regra ordinária (manifestação sem registro nominal individualizado). A votação nominal — que identifica o voto de cada vereador — é adotada quando o Regimento exige quórum qualificado (maioria absoluta ou 2/3), apreciação de veto ou requerimento específico aprovado.',
      difficulty: 'medio',
      legalRef: 'Res. nº 08/2016 (RI-CMC)',
      source: 'local',
    },
    {
      id: 'leg-2-2-2-4',
      question:
        'Em regra, durante a condução dos trabalhos plenários, o Presidente da Câmara Municipal não profere voto nas deliberações comuns. Entretanto, o Regimento Interno prevê hipóteses excepcionais em que seu voto é admitido, entre as quais se inclui:',
      options: [
        'Sempre que o parecer da Comissão de Constituição e Justiça for contrário ao projeto.',
        'Apenas em projetos de lei de iniciativa popular ou de autoria do Poder Executivo.',
        'No desempate de votações, na eleição da Mesa Diretora, em matérias que exijam quórum qualificado (como dois terços) ou quando o assunto envolver diretamente seu mandato.',
        'Exclusivamente em votações de moções de aplauso ou de pesar.',
      ],
      correctIndex: 2,
      explanation:
        'Por presidir os trabalhos legislativos, o Presidente vota apenas em situações específicas previstas no Regimento: desempate (voto de minerva), eleição da Mesa Diretora, deliberações sujeitas a quórum especial/qualificado (ex.: 2/3) e matérias diretamente relacionadas ao exercício ou perda de seu mandato.',
      difficulty: 'dificil',
      legalRef: 'Res. nº 08/2016 (RI-CMC)',
      source: 'local',
    },
    {
      id: 'leg-2-2-2-5',
      question:
        'Após a aprovação pelo Plenário da Câmara Municipal, quais espécies normativas NÃO são encaminhadas ao Prefeito para sanção ou veto?',
      options: [
        'Lei Ordinária e Lei Complementar.',
        'Lei Ordinária e Decreto Legislativo.',
        'Lei Complementar e Resolução.',
        'Decreto Legislativo e Resolução.',
      ],
      correctIndex: 3,
      explanation:
        'Decreto Legislativo (efeitos externos de competência exclusiva da Câmara, como julgamento de contas do Prefeito) e Resolução (efeitos internos, como o Regimento Interno) são atos de competência exclusiva do Legislativo e não passam por sanção ou veto do Prefeito — assim como Emendas à Lei Orgânica.',
      difficulty: 'facil',
      legalRef: 'Res. nº 08/2016 (RI-CMC)',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 2.3.1 — Estatuto dos Servidores LC nº 93/2003 — Provimento, Posse, Exercício, Vacância, Estabilidade
  // ===========================================================================
  'l-2-3-1': [
    {
      id: 'leg-2-3-1-1',
      question:
        'No âmbito do regime estatutário municipal (LC nº 93/2003), o retorno do servidor estável ao cargo anteriormente ocupado, em decorrência de inabilitação em estágio probatório relativo a outro cargo ou de reintegração do anterior ocupante, denomina-se:',
      options: [
        'Reversão.',
        'Recondução.',
        'Reintegração.',
        'Readaptação.',
      ],
      correctIndex: 1,
      explanation:
        'Recondução é o retorno do servidor estável ao cargo de origem (por inabilitação em novo estágio probatório ou reintegração do ocupante anterior). Reintegração = retorno do demitido invalidamente; Reversão = retorno do aposentado; Readaptação = investidura em cargo compatível com limitação física ou mental.',
      difficulty: 'facil',
      legalRef: 'LC nº 93/2003',
      source: 'local',
    },
    {
      id: 'leg-2-3-1-2',
      question:
        'Sobre a investidura no cargo público estatutário, assinale a alternativa que distingue corretamente POSSE e EXERCÍCIO:',
      options: [
        'A posse corresponde ao ato de investidura no cargo público (no prazo legal contado da publicação do provimento), enquanto o exercício é o efetivo desempenho das atribuições do cargo.',
        'O exercício ocorre antes da posse e dispensa a assinatura do termo de compromisso legal.',
        'A posse já garante ao servidor o pagamento integral de vencimentos, mesmo que nunca entre em exercício.',
        'Posse e exercício são expressões juridicamente sinônimas, sem efeitos distintos na contagem de tempo de serviço.',
      ],
      correctIndex: 0,
      explanation:
        'A posse é a aceitação formal das atribuições, deveres e responsabilidades do cargo, consolidando a investidura (com prazo clássico de 30 dias da publicação do ato de provimento). O exercício é o efetivo desempenho das atribuições do cargo, marco inicial da contraprestação pecuniária e da contagem do estágio probatório.',
      difficulty: 'facil',
      legalRef: 'LC nº 93/2003',
      source: 'local',
    },
    {
      id: 'leg-2-3-1-3',
      question:
        'Entre as formas de vacância de cargo público previstas no Estatuto dos Servidores de Cuiabá (LC nº 93/2003), assinale a alternativa que apresenta a diferença essencial entre EXONERAÇÃO e DEMISSÃO:',
      options: [
        'A exoneração só pode ser aplicada mediante processo administrativo disciplinar, enquanto a demissão ocorre livremente a pedido.',
        'Exoneração e demissão possuem caráter punitivo e impedem o retorno ao serviço público pelo mesmo prazo.',
        'A demissão aplica-se apenas a cargos em comissão, enquanto a exoneração destina-se exclusivamente a servidores estáveis.',
        'A exoneração não possui natureza disciplinar punitiva (podendo ser a pedido ou de ofício), ao passo que a demissão constitui penalidade disciplinar.',
      ],
      correctIndex: 3,
      explanation:
        'Pegadinha clássica de concurso: exoneração NÃO é penalidade (ocorre a pedido do servidor ou de ofício, como na livre exoneração de cargo em comissão ou não aprovação em estágio probatório). Demissão É penalidade disciplinar decorrente de infração grave apurada em PAD.',
      difficulty: 'medio',
      legalRef: 'LC nº 93/2003',
      source: 'local',
    },
    {
      id: 'leg-2-3-1-4',
      question:
        'De acordo com o art. 41 da Constituição Federal e as regras estatutárias aplicáveis aos servidores públicos municipais, são requisitos cumulativos para a aquisição da estabilidade:',
      options: [
        'Dois anos de efetivo exercício em cargo efetivo ou em comissão, independentemente de avaliação.',
        'Três anos de exercício em cargo em comissão, com aprovação em concurso interno de títulos.',
        'Três anos de efetivo exercício em cargo de provimento efetivo obtido por concurso público, além de avaliação especial de desempenho por comissão instituída para essa finalidade.',
        'Cinco anos de efetivo exercício após a posse, bastando a ausência de penalidades disciplinares.',
      ],
      correctIndex: 2,
      explanation:
        'Desde a EC nº 19/1998 (art. 41 da CF/88), a estabilidade é exclusiva de servidores nomeados para cargo de provimento efetivo em virtude de concurso público, adquirida após 3 anos de efetivo exercício, mediante avaliação especial de desempenho obrigatória conduzida por comissão específica.',
      difficulty: 'medio',
      legalRef: 'LC nº 93/2003 / Art. 41 CF',
      source: 'local',
    },
    {
      id: 'leg-2-3-1-5',
      question:
        'Nos termos da Constituição Federal (arts. 41, § 1º, e 169, § 4º), o servidor público estável NÃO poderá perder o cargo por meio de:',
      options: [
        'Decisão judicial liminar ou sentença condenatória de primeira instância ainda sujeita a recurso.',
        'Sentença judicial transitada em julgado.',
        'Processo administrativo disciplinar (PAD), assegurada a ampla defesa.',
        'Procedimento de avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa.',
      ],
      correctIndex: 0,
      explanation:
        'A perda do cargo do servidor estável exige: (1) sentença judicial transitada em julgado (não basta decisão de 1ª instância nem liminar); (2) PAD com ampla defesa; (3) avaliação periódica de desempenho (na forma de lei complementar, com ampla defesa); ou (4) corte de despesas com pessoal previsto no art. 169, § 4º, da CF/88.',
      difficulty: 'dificil',
      legalRef: 'LC nº 93/2003 / Arts. 41 e 169 CF',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 2.3.2 — Estatuto dos Servidores LC nº 93/2003 — Direitos, Deveres, Proibições e Regime Disciplinar
  // ===========================================================================
  'l-2-3-2': [
    {
      id: 'leg-2-3-2-1',
      question:
        'Pelo exercício irregular de suas atribuições, o servidor público responde civil, penal e administrativamente. Considerando a relação de independência entre essas instâncias, a responsabilidade administrativa será AFASTADA no caso de:',
      options: [
        'Arquivamento do inquérito policial por falta de indícios suficientes.',
        'Absolvição criminal fundada em insuficiência de provas para a condenação.',
        'Absolvição criminal que negue a existência do fato ou sua autoria.',
        'Prescrição da pretensão punitiva penal, em qualquer hipótese.',
      ],
      correctIndex: 2,
      explanation:
        'As esferas civil, penal e administrativa são independentes e cumuláveis. Excepcionalmente, a sentença penal absolutória vincula e afasta a responsabilidade administrativa quando negar cabalmente a existência do fato ou a autoria do servidor. A absolvição por falta de provas não impede a punição disciplinar.',
      difficulty: 'facil',
      legalRef: 'LC nº 93/2003',
      source: 'local',
    },
    {
      id: 'leg-2-3-2-2',
      question:
        'No regime disciplinar estatutário (LC nº 93/2003), a respeito da sindicância e do Processo Administrativo Disciplinar (PAD), assinale a alternativa CORRETA:',
      options: [
        'A sindicância pode aplicar diretamente a penalidade de demissão, dispensando o contraditório.',
        'O PAD destina-se apenas à apuração de infrações puníveis com advertência verbal.',
        'É dispensável a garantia da ampla defesa quando a falta funcional tiver sido flagrada por superior hierárquico.',
        'A sindicância pode resultar em arquivamento, aplicação de penalidade mais branda (advertência ou suspensão breve) ou instauração de PAD, sendo este indispensável para penalidades graves como demissão.',
      ],
      correctIndex: 3,
      explanation:
        'A sindicância funciona como apuração sumária que pode encerrar-se em arquivamento, penalidade mais leve (advertência/suspensão breve) ou abertura de PAD. Penalidades severas — como demissão, cassação de aposentadoria/disponibilidade ou destituição de cargo em comissão — exigem PAD com amplo contraditório e defesa.',
      difficulty: 'medio',
      legalRef: 'LC nº 93/2003',
      source: 'local',
    },
    {
      id: 'leg-2-3-2-3',
      question:
        'Um servidor ocupante exclusivamente de cargo em comissão (sem vínculo efetivo) pratica falta funcional grave sujeita, para um servidor efetivo, à pena de demissão. Nesse caso, a penalidade disciplinar adequada prevista no regime estatutário é:',
      options: [
        'Cassação de disponibilidade.',
        'Destituição de cargo em comissão.',
        'Recondução ao cargo de origem.',
        'Suspensão perpétua sem vencimentos.',
      ],
      correctIndex: 1,
      explanation:
        'Como o servidor ocupa apenas cargo em comissão (não é titular de cargo efetivo nem está aposentado), a penalidade disciplinar correspondente à falta grave é a destituição de cargo em comissão — figura distinta da demissão (cargo efetivo) e da cassação de aposentadoria ou disponibilidade.',
      difficulty: 'medio',
      legalRef: 'LC nº 93/2003',
      source: 'local',
    },
    {
      id: 'leg-2-3-2-4',
      question:
        'Conforme a regra constitucional sobre acumulação remunerada de cargos públicos (art. 37, XVI, da CF/88), reproduzida no regime estatutário municipal, é permitida a acumulação — desde que haja compatibilidade de horários — de:',
      options: [
        'Um cargo de professor com outro cargo técnico ou científico.',
        'Dois cargos de técnico legislativo em municípios distintos.',
        'Um cargo administrativo geral com um cargo de motorista público.',
        'Dois cargos efetivos quaisquer, desde que a soma das jornadas não ultrapasse 60 horas semanais.',
      ],
      correctIndex: 0,
      explanation:
        'A regra é a vedação à acumulação remunerada de cargos públicos. As únicas exceções constitucionais (havendo compatibilidade de horários) são: (a) dois cargos de professor; (b) um cargo de professor com outro técnico ou científico; (c) dois cargos ou empregos privativos de profissionais de saúde com profissões regulamentadas.',
      difficulty: 'facil',
      legalRef: 'LC nº 93/2003 / Art. 37, XVI, CF',
      source: 'local',
    },
    {
      id: 'leg-2-3-2-5',
      question:
        'Em um Processo Administrativo Disciplinar (PAD) instaurado contra servidor municipal, o acusado opta por apresentar sua defesa escrita pessoalmente, sem constituir advogado. Segundo o entendimento consolidado pelo Supremo Tribunal Federal na Súmula Vinculante nº 5, tal situação:',
      options: [
        'Torna nulo todo o PAD de pleno direito, independentemente de prejuízo comprovado.',
        'Exige a suspensão do processo até que a Defensoria Pública nomeie defensor para todos os atos.',
        'Gera nulidade relativa apenas se a infração puder resultar em advertência.',
        'Não ofende a Constituição Federal, pois a falta de defesa técnica por advogado no PAD não invalida o processo quando assegurados o contraditório e a ampla defesa.',
      ],
      correctIndex: 3,
      explanation:
        'Nos termos literais da Súmula Vinculante nº 5 do STF: "A falta de defesa técnica por advogado no processo administrativo disciplinar não ofende a Constituição." O essencial é que o órgão processe o feito respeitando o contraditório e a ampla defesa material do servidor.',
      difficulty: 'dificil',
      legalRef: 'LC nº 93/2003 / Súmula Vinculante nº 5 STF',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 2.4.1 — Plano de Cargos LC nº 235/2011 e alterações LC nº 609/2026 — Carreiras e Vencimentos
  // ===========================================================================
  'l-2-4-1': [
    {
      id: 'leg-2-4-1-1',
      question:
        'Na técnica do Direito Administrativo aplicada aos Planos de Cargos, Carreiras e Vencimentos (PCCV) — como a LC nº 235/2011 com as atualizações da LC nº 609/2026 —, a diferença correta entre VENCIMENTO e REMUNERAÇÃO é:',
      options: [
        'Vencimento é a retribuição pecuniária básica pelo exercício do cargo público fixada em lei, enquanto remuneração é o vencimento acrescido das vantagens pecuniárias permanentes estabelecidas em lei.',
        'Remuneração equivale apenas ao valor básico da tabela salarial, sem inclusão de gratificações ou adicionais.',
        'Vencimento inclui horas extras eventuais e indenizações de diárias, ao passo que remuneração exclui qualquer vantagem permanente.',
        'Vencimento e remuneração são institutos idênticos no regime estatutário, variando apenas conforme o poder que realiza o pagamento.',
      ],
      correctIndex: 0,
      explanation:
        'Vencimento (no singular) corresponde à retribuição básica pelo exercício do cargo público, fixada em lei. Remuneração é o somatório do vencimento do cargo efetivo acrescido das vantagens pecuniárias permanentes estabelecidas em lei.',
      difficulty: 'facil',
      legalRef: 'LC nº 235/2011 e LC nº 609/2026',
      source: 'local',
    },
    {
      id: 'leg-2-4-1-2',
      question:
        'No desenvolvimento funcional estruturado pelo Plano de Cargos, Carreiras e Vencimentos da Câmara Municipal de Cuiabá, costuma-se distinguir a progressão horizontal da progressão vertical (promoção). A esse respeito, assinale a alternativa CORRETA:',
      options: [
        'A progressão horizontal transfere o servidor de um cargo efetivo para outro de carreira diversa, sem concurso público.',
        'Ambas dependem exclusivamente de indicação discricionária do Presidente da Câmara, dispensando tempo de serviço ou qualificação.',
        'A progressão horizontal ocorre por avanço em níveis/referências dentro da mesma classe (geralmente ligada a tempo de serviço e avaliação de desempenho), enquanto a progressão vertical promove a passagem entre classes (associada à qualificação/escolaridade e requisitos de carreira).',
        'A progressão vertical aplica-se exclusivamente aos ocupantes de cargos em comissão de livre nomeação.',
      ],
      correctIndex: 2,
      explanation:
        'Na estrutura clássica dos PCCVs públicos, a evolução horizontal movimenta o servidor pelos níveis/referências da mesma classe (tempo de serviço + desempenho), enquanto a evolução vertical (promoção) desloca o servidor para classe superior dentro da mesma carreira (titulação, qualificação e requisitos legais).',
      difficulty: 'medio',
      legalRef: 'LC nº 235/2011 e LC nº 609/2026',
      source: 'local',
    },
    {
      id: 'leg-2-4-1-3',
      question:
        'À luz dos incisos X e XV do art. 37 da Constituição Federal, a alteração das tabelas de vencimentos, da estrutura de carreiras e dos requisitos dos cargos da Câmara Municipal (a exemplo das modificações promovidas pela LC nº 609/2026 sobre a LC nº 235/2011) exige:',
      options: [
        'Portaria conjunta da Diretoria de Recursos Humanos e da Controladoria Interna.',
        'Ato administrativo normativo da Mesa Diretora, dispensando lei formal.',
        'Decreto expedido unilateralmente pelo Prefeito Municipal.',
        'Lei específica, observada a iniciativa privativa em cada caso, assegurada a irredutibilidade dos vencimentos nos termos constitucionais.',
      ],
      correctIndex: 3,
      explanation:
        'Pelo art. 37, X, da CF/88, a remuneração e o subsídio dos servidores públicos somente podem ser fixados ou alterados por lei específica (observada a iniciativa privativa). Pelo inciso XV, subsídios e vencimentos são irredutíveis, ressalvados os limites constitucionais.',
      difficulty: 'dificil',
      legalRef: 'LC nº 235/2011 e LC nº 609/2026 / Art. 37 CF',
      source: 'local',
    },
    {
      id: 'leg-2-4-1-4',
      question:
        'Considerando a terminologia técnica adotada na estruturação do Plano de Cargos, Carreiras e Vencimentos (PCCV), o conjunto de atribuições e responsabilidades cometidas ao servidor público na estrutura organizacional, criado por lei com denominação própria e remuneração paga pelos cofres públicos, é definido como:',
      options: [
        'Classe isolada.',
        'Cargo público.',
        'Estágio probatório.',
        'Referência salarial.',
      ],
      correctIndex: 1,
      explanation:
        'Cargo público é o conjunto de atribuições e responsabilidades previstas na estrutura organizacional, criadas por lei, com denominação própria e remuneração custeada pelos cofres públicos. Classe agrupa cargos equivalentes; carreira escalona classes; e referência/nível indica o degrau vencimental dentro da classe.',
      difficulty: 'medio',
      legalRef: 'LC nº 235/2011 e LC nº 609/2026',
      source: 'local',
    },
    {
      id: 'leg-2-4-1-5',
      question:
        'Sobre a aplicação conjunta da LC nº 235/2011 com as alterações promovidas pela LC nº 609/2026, especialmente quanto aos requisitos de carreira e investidura em cargos públicos, é CORRETO afirmar que:',
      options: [
        'A lei nova pode promover o enquadramento automático de servidores em carreira diversa, dispensando concurso público.',
        'As regras alteradas pela lei complementar posterior somente valem para servidores que se aposentaram antes de sua vigência.',
        'Deve-se observar a redação compilada e vigente (LC nº 235/2011 com as atualizações da LC nº 609/2026), sendo inconstitucional qualquer modalidade de provimento que invista o servidor sem prévia aprovação em concurso público em cargo que não integra a carreira.',
        'A simples mudança de nomenclatura do cargo por lei revoga automaticamente a estabilidade já adquirida pelo servidor efetivo.',
      ],
      correctIndex: 2,
      explanation:
        'A leitura de legislação alterada exige atenção ao texto compilado e vigente (LC nº 235/2011 atualizada pela LC nº 609/2026). Ademais, conforme a Súmula Vinculante nº 43 do STF, é inconstitucional toda modalidade de provimento derivado que permita investidura sem concurso público em cargo pertencente a carreira diversa daquela para a qual o servidor prestou certame.',
      difficulty: 'facil',
      legalRef: 'LC nº 235/2011 e LC nº 609/2026 / SV nº 43 STF',
      source: 'local',
    },
  ],
};
