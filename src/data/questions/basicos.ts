import type { QuestionItem } from '../../types';

export const QUESTOES_BASICOS: Record<string, QuestionItem[]> = {
  // ===========================================================================
  // 3.1.1 Português — Interpretação, Gêneros Textuais e Condições de Produção
  // ===========================================================================
  'l-3-1-1': [
    {
      id: 'bas-3-1-1-1',
      question:
        'Leia o trecho: "Segundo relatório da Comissão de Fiscalização da Câmara Municipal, 72% dos contratos analisados em 2025 cumpriram os prazos de transparência ativa, embora apenas 40% apresentassem anexos em formato aberto." Assinale a alternativa que apresenta uma afirmação estritamente sustentada pelo texto.',
      options: [
        'Todos os contratos celebrados pela Câmara em 2025 cumpriram os prazos de transparência ativa.',
        'A maioria dos contratos examinados atendeu aos prazos de transparência ativa, mas menos da metade disponibilizou anexos em formato aberto.',
        'Os 28% que não cumpriram os prazos de transparência ativa foram automaticamente anulados pela Comissão de Fiscalização.',
        'A publicação em formato aberto é considerada dispensável pela Comissão, pois 72% dos contratos cumpriram os prazos.',
      ],
      correctIndex: 1,
      explanation:
        'Passo 1: Identifique os dados explícitos: 72% dos contratos *analisados* cumpriram os prazos de transparência ativa (maioria, pois > 50%); apenas 40% tinham anexos em formato aberto (menos da metade, pois < 50%).\nPasso 2: A alternativa A extrapola ao dizer "todos" (eram 72% dos analisados, não 100% de todos os contratos).\nPasso 3: A alternativa C inventa consequência não mencionada (anulação automática).\nPasso 4: A alternativa D distorce o sentido concessivo de "embora", criando juízo de valor inexistente.\nLogo, a B traduz fielmente as informações do texto.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'bas-3-1-1-2',
      question:
        'No âmbito da redação e circulação de documentos na Câmara Municipal (como atas, ofícios, pareceres e projetos de lei), assinale a alternativa que diferencia corretamente "gênero textual" de "tipo textual".',
      options: [
        'Tipos textuais são ilimitados e definidos pelo suporte físico do documento, enquanto gêneros textuais restringem-se a cinco modelos fixos.',
        'Gênero textual e tipo textual são sinônimos perfeitos, diferenciando-se apenas pelo grau de formalidade vocabular.',
        'Gêneros textuais são formas concretas de uso social da língua (como ata, ofício e projeto de lei), ao passo que tipos textuais correspondem a categorias estruturais limitadas (como narração, descrição, dissertação, exposição e injunção).',
        'Todo gênero textual admite exclusivamente um único tipo textual em sua composição, vedando-se a heterogeneidade tipológica.',
      ],
      correctIndex: 2,
      explanation:
        'Passo 1: Relembre o conceito de tipo textual: refere-se à organização linguística e estrutural (narração, descrição, dissertação/argumentação, exposição e injunção) — conjunto limitado.\nPasso 2: Relembre o conceito de gênero textual: realizações concretas da língua em práticas sociais (ata, ofício, e-mail, requerimento, relatório) — conjunto aberto/ilimitado.\nPasso 3: Gêneros são frequentemente heterogêneos (uma ata pode combinar narração, descrição e trechos expositivos), o que elimina a alternativa D.\nPortanto, apenas a alternativa C está correta.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'bas-3-1-1-3',
      question:
        'Observe o aviso fixado no setor de protocolo: "Para solicitar acesso presencial a processos arquivados, apresente documento oficial com foto, preencha o requerimento padrão e guarde o comprovante para acompanhamento." Quanto às condições de produção e tipologia textual, predomina o tipo:',
      options: [
        'Injuntivo (ou instrucional), com o propósito de orientar a conduta do leitor mediante ações sequenciadas.',
        'Narrativo, pois relata uma série cronológica de eventos ocorridos com um requerente específico.',
        'Descritivo, visto que caracteriza detalhadamente as propriedades físicas do documento oficial.',
        'Argumentativo, pois busca persuadir o leitor por meio de tese e contra-argumentos.',
      ],
      correctIndex: 0,
      explanation:
        'Passo 1: Analise as formas verbais dominantes: "apresente", "preencha", "guarde" (verbos no modo imperativo).\nPasso 2: O objetivo comunicativo é instruir/orientar o cidadão a cumprir um procedimento passo a passo.\nPasso 3: Textos cujo foco é orientar ações, ditar procedimentos ou dar instruções pertencem à tipologia injuntiva (ou instrucional).\nLogo, a alternativa A é a correta.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'bas-3-1-1-4',
      question:
        'Considere a frase: "A Diretoria Legislativa voltou a publicar os boletins semanais de tramitação no portal oficial." Assinale a alternativa que identifica corretamente um pressuposto marcado linguisticamente no enunciado.',
      options: [
        'Os boletins semanais de tramitação são lidos diariamente por todos os vereadores.',
        'A interrupção anterior ocorreu por falha técnica no servidor de internet.',
        'A publicação dos boletins agora é obrigatória por decisão judicial.',
        'Os boletins semanais já haviam sido publicados anteriormente e sofreram uma interrupção.',
      ],
      correctIndex: 3,
      explanation:
        'Passo 1: Diferencie pressuposto (ideia implícita sustentada por marca linguística explícita) de subentendido (inferência dependente apenas do contexto/situação).\nPasso 2: A locução verbal "voltou a publicar" atua como marcador linguístico de pressuposição: só "volta a" fazer algo quem já o fazia antes e parou de fazê-lo por algum tempo.\nPasso 3: As demais alternativas são especulações não marcadas na frase (extrapolações).\nLogo, a alternativa D é a correta.',
      difficulty: 'dificil',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 3.1.2 Português — Linguagem, Adequação Social e Discurso Direto/Indireto
  // ===========================================================================
  'l-3-1-2': [
    {
      id: 'bas-3-1-2-1',
      question:
        'Durante o intervalo, um técnico legislativo conversa de modo descontraído com colegas, empregando gírias e construções coloquiais. Minutos depois, ao redigir um parecer oficial para a Presidência, adota rigorosamente a norma-padrão e o vocabulário técnico. Esse fenômeno ilustra a variação linguística:',
      options: [
        'Diatópica (geográfica), determinada pela região de origem do falante.',
        'Diacrônica (histórica), decorrente da evolução da língua ao longo dos séculos.',
        'Diafásica (situacional ou estilística), ajustada ao grau de formalidade e ao contexto comunicativo.',
        'Diastrática (social), relacionada exclusivamente à escolaridade do emissor.',
      ],
      correctIndex: 2,
      explanation:
        'Passo 1: Observe que se trata do MESMO falante adaptando sua linguagem conforme a situação (conversa informal vs. parecer oficial).\nPasso 2: Relembre as classificações:\n- Diatópica = lugar/região;\n- Diacrônica = tempo/história;\n- Diastrática = grupo social/escolaridade/profissão;\n- Diafásica = situação/contexto/registro (formal ou informal).\nPasso 3: Como o falante transitou entre registros de formalidade distintos, trata-se de variação diafásica (alternativa C).',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'bas-3-1-2-2',
      question:
        'Assinale a alternativa que transpõe corretamente para o discurso indireto a seguinte fala:\n\nO presidente da comissão afirmou: "Protocolarei o parecer amanhã."',
      options: [
        'O presidente da comissão afirmou que protocolará o parecer amanhã.',
        'O presidente da comissão afirmou que protocolaria o parecer no dia seguinte.',
        'O presidente da comissão afirmou que protocolou o parecer na véspera.',
        'O presidente da comissão afirmou que eu protocolaria o parecer no dia seguinte.',
      ],
      correctIndex: 1,
      explanation:
        'Passo 1: Na passagem do discurso direto para o indireto com verbo dicendi no pretérito perfeito ("afirmou"), ocorrem três ajustes obrigatórios:\n- Pessoa verbal: 1ª pessoa ("protocolarei") → 3ª pessoa ("ele protocolaria");\n- Tempo verbal: futuro do presente ("protocolarei") → futuro do pretérito ("protocolaria");\n- Marcador temporal: "amanhã" → "no dia seguinte".\nPasso 2: Conferindo as opções: A mantém "protocolará" e "amanhã"; C muda o sentido para passado ("protocolou"/"véspera"); D mantém indevidamente o pronome "eu".\nLogo, a alternativa B está correta.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'bas-3-1-2-3',
      question:
        'Leia o fragmento: "Mariana encarou a pilha de processos sobre a mesa. Como daria conta de tudo antes do encerramento da sessão? Precisava priorizar os urgentes." O tipo de discurso predominante no segundo e terceiro períodos é o:',
      options: [
        'Discurso direto, caracterizado pelo uso obrigatório de travessão e verbo de elocução.',
        'Discurso indireto tradicional, introduzido por conjunção integrante "que" ou "se".',
        'Discurso metalinguístico, pois o narrador explica regras de organização processual.',
        'Discurso indireto livre, pois mescla a voz do narrador em terceira pessoa aos pensamentos da personagem, sem verbos de elocução nem sinais gráficos de citação.',
      ],
      correctIndex: 3,
      explanation:
        'Passo 1: Note que não há aspas, travessão nem verbo de elocução ("perguntou", "pensou") — isso descarta o discurso direto e o indireto clássico.\nPasso 2: Os verbos permanecem em 3ª pessoa e no pretérito imperfeito / futuro do pretérito ("daria", "precisava"), típicos do narrador em 3ª pessoa, mas a interrogação ("Como daria conta de tudo...?") traduz diretamente a inquietação interior de Mariana.\nPasso 3: Essa fusão sutil entre narrador e personagem define o discurso indireto livre (alternativa D).',
      difficulty: 'dificil',
      source: 'local',
    },
    {
      id: 'bas-3-1-2-4',
      question:
        'À luz da linguística contemporânea e das exigências da comunicação pública institucional, assinale a alternativa correta sobre adequação linguística.',
      options: [
        'A norma-padrão deve ser empregada nos atos e documentos oficiais em razão do caráter institucional e impessoal, sem que isso torne outras variedades "inferiores" em contextos informais.',
        'Qualquer registro diferente da norma-padrão escrita constitui erro gramatical absoluto, mesmo na fala espontânea cotidiana.',
        'A redação de ofícios e pareceres legislativos admite livremente gírias regionais para aproximar o Estado da população.',
        'O nível de formalidade de um texto deve ignorar o interlocutor e o gênero textual, mantendo-se sempre idêntico.',
      ],
      correctIndex: 0,
      explanation:
        'Passo 1: A linguística moderna adota o critério da *adequação comunicativa*, e não o preconceito linguístico: não há variedade intrinsecamente "melhor" ou "inferior".\nPasso 2: Entretanto, no serviço público e na redação oficial, a norma-padrão é obrigatória para garantir clareza, impessoalidade, precisão e uniformidade institucional.\nPasso 3: As alternativas B, C e D contrariam esses princípios. Assim, a alternativa A é a correta.',
      difficulty: 'facil',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 3.1.3 Português — Fonética, Prosódia, Ortografia e Morfologia
  // ===========================================================================
  'l-3-1-3': [
    {
      id: 'bas-3-1-3-1',
      question:
        'De acordo com as regras vigentes do Acordo Ortográfico da Língua Portuguesa, assinale a alternativa em que TODAS as palavras estão grafadas corretamente quanto à acentuação gráfica.',
      options: [
        'ideia, heróico, assembleia, juízes',
        'pêlo (substantivo), pôr (verbo), pára (verbo), caráter',
        'gratúito, rubríca, ínterim, assembleia',
        'juízes, caráter, ideia, pôr (verbo)',
      ],
      correctIndex: 3,
      explanation:
        'Passo 1: Analise cada grupo:\n- A: "heróico" perdeu o acento no Acordo Ortográfico (ditongo aberto "oi" em paroxítona → heroico).\n- B: os acentos diferenciais de "pêlo" e "pára" foram abolidos (grafa-se pelo, para). Apenas "pôr" (verbo) manteve o diferencial.\n- C: "gratuito" e "rubrica" são paroxítonas terminadas em "o" e "a" sem acento (a sílaba tônica é "tui" e "bri", não "tú" nem "brí").\n- D: "juízes" (hiato "i" tônico seguido de "z", sem "nh"), "caráter" (paroxítona terminada em "r"), "ideia" (ditongo aberto "ei" em paroxítona — sem acento) e "pôr" (verbo — acento diferencial mantido).\nLogo, todas estão corretas na alternativa D.',
      difficulty: 'medio',
      legalRef: 'Acordo Ortográfico da Língua Portuguesa (Decreto nº 6.583/2008)',
      source: 'local',
    },
    {
      id: 'bas-3-1-3-2',
      question:
        'Assinale a alternativa em que TODAS as palavras respeitam as regras atuais de uso do hífen após o Acordo Ortográfico.',
      options: [
        'micro-ondas, autoestrada, minissaia, contrarregra',
        'microondas, auto-estrada, mini-saia, contra-regra',
        'anti-inflamatório, infraestrutura, super-homem, anti-social',
        'inter-municipal, co-autor, sub-região, hipermercado',
      ],
      correctIndex: 0,
      explanation:
        'Passo 1: Aplique as regras básicas de prefixação do Acordo Ortográfico:\n- Vogais iguais separam-se por hífen: micro-ondas, anti-inflamatório;\n- Vogais diferentes juntam-se sem hífen: autoestrada, infraestrutura;\n- Prefixo terminado em vogal + "r" ou "s": junta e dobra a consoante → minissaia, contrarregra, antissocial (por isso C está errada);\n- Prefixo terminado em consoante + vogal/consoante diferente: junta sem hífen → intermunicipal (por isso D erra em "inter-municipal" e "co-autor", cujo correto é "coautor").\nLogo, a alternativa A apresenta todas as grafias corretas.',
      difficulty: 'medio',
      legalRef: 'Acordo Ortográfico da Língua Portuguesa (Base XV e XVI)',
      source: 'local',
    },
    {
      id: 'bas-3-1-3-3',
      question:
        'Assinale a alternativa que apresenta uma palavra formada pelo processo de derivação PARASSINTÉTICA (parassíntese).',
      options: [
        'deslealdade',
        'infelizmente',
        'anoitecer',
        'reorganização',
      ],
      correctIndex: 2,
      explanation:
        'Passo 1: Na parassíntese, o prefixo e o sufixo são acoplados SIMULTANEAMENTE ao radical; se retirarmos um dos afixos, a forma restante não existe na língua.\nPasso 2: Teste cada opção:\n- A: "deslealdade" → existe "desleal" e existe "lealdade" (derivação prefixal e sufixal).\n- B: "infelizmente" → existe "infeliz" e existe "felizmente" (derivação prefixal e sufixal).\n- C: "anoitecer" (a- + noite + -ecer) → não existe "anoite" nem "noitecer" (PARASSINTÉTICA!).\n- D: "reorganização" → existe "reorganizar" e existe "organização" (derivação prefixal e sufixal).\nLogo, a alternativa C é a correta.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'bas-3-1-3-4',
      question:
        'No estudo da fonética e fonologia da língua portuguesa, assinale a palavra em que o número de FONEMAS é MAIOR que o número de LETRAS.',
      options: [
        'chácara',
        'táxi',
        'guerra',
        'campo',
      ],
      correctIndex: 1,
      explanation:
        'Passo 1: Conte letras e fonemas de cada vocábulo:\n- "chácara": 7 letras e 6 fonemas (dígrafo consonantal "ch" = /ʃ/ reduz 1 fonema);\n- "táxi": 4 letras e 5 fonemas (o "x" representa o dífono /ks/, adicionando 1 fonema: /t/ /a/ /k/ /s/ /i/);\n- "guerra": 6 letras e 4 fonemas (dígrafos "gu" = /g/ e "rr" = /R/);\n- "campo": 5 letras e 4 fonemas (dígrafo vocálico "am" = /ã/).\nLogo, apenas em "táxi" há mais fonemas do que letras (alternativa B).',
      difficulty: 'facil',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 3.1.4 Português — Sintaxe: Concordância, Regência, Crase e Pronomes
  // ===========================================================================
  'l-3-1-4': [
    {
      id: 'bas-3-1-4-1',
      question:
        'Assinale a alternativa em que a concordância verbal está inteiramente de acordo com a norma-padrão da língua portuguesa.',
      options: [
        'Houveram muitas emendas ao projeto de lei durante a votação em plenário.',
        'Protocolaram-se ontem todos os ofícios requisitados pela Mesa Diretora.',
        'Fazem três anos que o regimento interno da Casa foi atualizado.',
        'Precisam-se de técnicos legislativos dedicados à análise documental.',
      ],
      correctIndex: 1,
      explanation:
        'Passo 1: Analise cada caso:\n- A: "haver" no sentido de "existir" é impessoal e fica na 3ª pessoa do singular ("Houve muitas emendas").\n- B: "protocolar" é verbo transitivo direto (VTD) acompanhado da partícula apassivadora "se". Na voz passiva sintética, o verbo concorda com o sujeito paciente ("todos os ofícios" → plural: "Protocolaram-se"). Correta!\n- C: "fazer" indicando tempo decorrido é impessoal ("Faz três anos").\n- D: "precisar de" é verbo transitivo indireto (VTI) com índice de indeterminação do sujeito "se", devendo permanecer na 3ª pessoa do singular ("Precisa-se de técnicos legislativos").\nLogo, a alternativa B é a correta.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'bas-3-1-4-2',
      question:
        'Assinale a alternativa em que a regência verbal respeita integralmente a norma culta tradicional exigida em concursos públicos.',
      options: [
        'A nova norma implica em maior transparência nos contratos municipais.',
        'Os vereadores assistiram a sessão solene de posse na noite de ontem.',
        'O servidor obedeceu rigorosamente às determinações do chefe de gabinete.',
        'O candidato visa o cargo efetivo de Técnico Legislativo.',
      ],
      correctIndex: 2,
      explanation:
        'Passo 1: Verifique a regência de cada verbo segundo a norma culta:\n- A: "implicar" no sentido de acarretar/resultar é VTD (sem preposição "em"): "implica maior transparência".\n- B: "assistir" no sentido de ver/presenciar é VTI e exige preposição "a": "assistiram à sessão solene".\n- C: "obedecer" é VTI e exige a preposição "a". Somada ao artigo "as" de "determinações", produz crase obrigatória: "obedeceu às determinações". Correta!\n- D: "visar" no sentido de almejar/objetivar é VTI e exige preposição "a": "visa ao cargo".\nPortanto, a alternativa C está correta.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'bas-3-1-4-3',
      question:
        'Assinale a alternativa em que o emprego do acento indicativo de crase está inteiramente correto.',
      options: [
        'O requerimento foi encaminhado à Diretoria de Administração às 14 horas.',
        'O projeto foi submetido à votação à partir da segunda-feira.',
        'Entregamos o relatório à Vossa Excelência durante a audiência pública.',
        'A comissão visitou à sede do órgão para inspeção técnica.',
      ],
      correctIndex: 0,
      explanation:
        'Passo 1: Analise cada ocorrência:\n- A: "encaminhado a + a Diretoria" = "à Diretoria" (volta *da* Diretoria → crase há!); "às 14 horas" é locução adverbial feminina de hora determinada (crase obrigatória). Correta!\n- B: não ocorre crase antes de verbo ("a partir").\n- C: não ocorre crase antes de pronome de tratamento ("a Vossa Excelência").\n- D: o verbo "visitar" é VTD (quem visita, visita algo — sem preposição "a"), logo é "visitou a sede".\nLogo, a alternativa A é a correta.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'bas-3-1-4-4',
      question:
        'Quanto à colocação dos pronomes oblíquos átonos, assinale a alternativa que está de acordo com a norma-padrão.',
      options: [
        'Me informaram ontem sobre o adiamento da sessão extraordinária.',
        'Não protocolou-se o documento dentro do prazo regulamentar.',
        'Enviarei-lhe o relatório assim que o presidente assiná-lo.',
        'Quem lhe entregou o dossiê antes do início da reunião?',
      ],
      correctIndex: 3,
      explanation:
        'Passo 1: Avalie os fatores de atração (próclise) e vedações:\n- A: não se inicia frase com pronome oblíquo átono ("Informaram-me").\n- B: palavra negativa ("Não") atrai obrigatoriamente o pronome para antes do verbo ("Não se protocolou").\n- C: não se usa ênclise com verbo no futuro do presente (exige mesóclise: "Enviar-lhe-ei"); além disso, a locução conjuntiva "assim que" atrai próclise ("o assinar").\n- D: "Quem" é pronome interrogativo, fator atrativo obrigatório de próclise ("Quem lhe entregou..."). Correta!\nLogo, a alternativa D é a única correta.',
      difficulty: 'dificil',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 3.1.5 Português — Semântica, Textualidade e Pontuação
  // ===========================================================================
  'l-3-1-5': [
    {
      id: 'bas-3-1-5-1',
      question:
        'Assinale a alternativa em que o emprego da vírgula está inteiramente correto segundo a norma-padrão.',
      options: [
        'Os servidores da Diretoria Legislativa, concluíram a revisão do edital.',
        'A Câmara Municipal aprovou, o novo regulamento administrativo.',
        'Cuiabá, capital de Mato Grosso, abriga a sede do Poder Legislativo municipal.',
        'O relator entregou o parecer, ao presidente mas esqueceu o anexo.',
      ],
      correctIndex: 2,
      explanation:
        'Passo 1: Verifique cada frase:\n- A: erro grave — separa o sujeito ("Os servidores da Diretoria Legislativa") do verbo ("concluíram") com vírgula única.\n- B: erro grave — separa o verbo transitivo direto ("aprovou") de seu objeto direto ("o novo regulamento administrativo").\n- C: correto — "capital de Mato Grosso" é aposto explicativo, corretamente isolado entre vírgulas.\n- D: duplo erro — separa indevidamente o verbo/objeto direto do objeto indireto e omite a vírgula obrigatória antes da conjunção adversativa "mas".\nLogo, a alternativa C está correta.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'bas-3-1-5-2',
      question:
        'Na frase "Conquanto houvesse consenso entre os membros da comissão, a votação foi adiada para a próxima sessão", o vocábulo destacado ("Conquanto") expressa valor semântico de:',
      options: [
        'Causa, podendo ser substituído por "Porque", mantendo o sentido e a correção.',
        'Concessão, podendo ser substituído por "Embora", mantendo o sentido e a correção.',
        'Condição, podendo ser substituído por "Caso", mantendo o sentido e a correção.',
        'Adversidade, podendo ser substituído por "Contudo", mantendo a mesma estrutura sintática.',
      ],
      correctIndex: 1,
      explanation:
        'Passo 1: "Conquanto" é conjunção subordinativa concessiva, equivalente a "embora", "ainda que", "posto que".\nPasso 2: Teste a substituição: "Embora houvesse consenso entre os membros da comissão, a votação foi adiada..." — preserva tanto o sentido (contraste/oposição que não impede o fato principal) quanto a regência modal (subjuntivo: "houvesse").\nPasso 3: "Porque" indica causa e exigiria indicativo; "Caso" indica condição; "Contudo" é coordenativa adversativa e não inicia oração subordinada antecedida dessa forma.\nLogo, a alternativa B é a correta.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'bas-3-1-5-3',
      question:
        'Assinale a alternativa cujos vocábulos preenchem, correta e respectivamente, as lacunas do período:\n\n"A Mesa Diretora decidiu ___ a ata anterior para corrigir um erro de digitação, durante a ___ ordinária realizada na ___ de Protocolo."',
      options: [
        'retificar – sessão – seção',
        'ratificar – seção – sessão',
        'retificar – cessão – seção',
        'ratificar – sessão – cessão',
      ],
      correctIndex: 0,
      explanation:
        'Passo 1: 1ª lacuna — "corrigir um erro" pede **retificar** (corrigir/emendar). Já "ratificar" significa confirmar/validar.\nPasso 2: 2ª lacuna — reunião/assembleia legislativa pede **sessão** (tempo/reunião). Já "cessão" é ato de ceder.\nPasso 3: 3ª lacuna — divisão/setor administrativo ("de Protocolo") pede **seção**.\nLogo, a sequência correta é "retificar – sessão – seção" (alternativa A).',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'bas-3-1-5-4',
      question:
        'Assinale a alternativa em que o mecanismo de coesão referencial (pronome relativo ou demonstrativo) está empregado de acordo com a norma-padrão.',
      options: [
        'Aprovou-se a lei onde são previstas novas metas ambientais.',
        'O vereador cujo o projeto foi aprovado discursou na tribuna.',
        'A sessão foi suspensa e esse é o motivo: falta de quórum.',
        'Os técnicos revisaram o parecer e o edital; este será publicado hoje, e aquele já foi arquivado.',
      ],
      correctIndex: 3,
      explanation:
        'Passo 1: Analise cada ocorrência:\n- A: "onde" só deve retomar ideia de lugar físico; para "lei", use "na qual" ou "em que".\n- B: nunca se coloca artigo definido após o pronome relativo "cujo" (correto: "cujo projeto").\n- C: uso catafórico (anuncia informação que ainda virá após os dois-pontos) exige "este" ("e este é o motivo: falta de quórum"), não "esse".\n- D: na retomada de dois elementos já citados, "este" refere-se ao mais próximo/último ("o edital") e "aquele" ao mais distante/primeiro ("o parecer"). Correta!\nLogo, a alternativa D é a correta.',
      difficulty: 'dificil',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 3.2.1 RLM — Conjuntos e Raciocínio Lógico Numérico/Sequencial
  // ===========================================================================
  'l-3-2-1': [
    {
      id: 'bas-3-2-1-1',
      question:
        'Em uma capacitação da Câmara Municipal com 120 servidores, 75 estudaram o Regimento Interno, 62 estudaram a Lei Orgânica e 25 não estudaram nenhuma das duas normas. Quantos servidores estudaram APENAS o Regimento Interno?',
      options: [
        '42',
        '20',
        '33',
        '50',
      ],
      correctIndex: 2,
      explanation:
        'Passo 1: Encontre o total que estudou pelo menos uma norma (união): |R ∪ L| = 120 − 25 = 95.\nPasso 2: Aplique o princípio da inclusão-exclusão para achar a interseção (ambas):\n|R ∩ L| = |R| + |L| − |R ∪ L| = 75 + 62 − 95 = 137 − 95 = 42.\nPasso 3: Subtraia a interseção de |R| para obter "apenas Regimento Interno": 75 − 42 = 33.\nProva real: 33 (só R) + 42 (ambas) + 20 (só L) + 25 (nenhuma) = 120. Resposta: 33 (alternativa C).',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'bas-3-2-1-2',
      question:
        'Em um levantamento com 100 processos administrativos sobre três pendências — falta de assinatura (A), ausência de certidão (B) e erro de numeração (C) — constatou-se: |A| = 40, |B| = 45, |C| = 38, |A ∩ B| = 15, |A ∩ C| = 12, |B ∩ C| = 14 e |A ∩ B ∩ C| = 6. Quantos processos NÃO apresentam nenhuma das três pendências?',
      options: [
        '8',
        '12',
        '18',
        '22',
      ],
      correctIndex: 1,
      explanation:
        'Passo 1: Preencha o Diagrama de Venn de dentro para fora (ou use inclusão-exclusão):\n|A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|\n= 40 + 45 + 38 − 15 − 12 − 14 + 6\n= 123 − 41 + 6 = 88.\nPasso 2: Conferindo região por região:\n- Centro (A∩B∩C): 6\n- Só A∩B: 15 − 6 = 9; Só A∩C: 12 − 6 = 6; Só B∩C: 14 − 6 = 8\n- Só A: 40 − (9 + 6 + 6) = 19; Só B: 45 − (9 + 6 + 8) = 22; Só C: 38 − (6 + 6 + 8) = 18\n- Soma: 19 + 22 + 18 + 9 + 6 + 8 + 6 = 88.\nPasso 3: Processos sem nenhuma pendência: 100 − 88 = 12 (alternativa B).',
      difficulty: 'dificil',
      source: 'local',
    },
    {
      id: 'bas-3-2-1-3',
      question:
        'Observe a sequência numérica a seguir e mantenha seu padrão lógico: 3, 7, 13, 21, 31, 43, ... O próximo termo dessa sequência é:',
      options: [
        '57',
        '55',
        '59',
        '61',
      ],
      correctIndex: 0,
      explanation:
        'Passo 1: Calcule as diferenças entre termos consecutivos:\n- 7 − 3 = 4\n- 13 − 7 = 6\n- 21 − 13 = 8\n- 31 − 21 = 10\n- 43 − 31 = 12\nPasso 2: Note que as diferenças formam uma PA de razão 2 (números pares crescentes). A próxima diferença será 14.\nPasso 3: Somando ao último termo: 43 + 14 = 57.\n(Fórmula geral: aₙ = n² + n + 1; para n = 7 → 49 + 7 + 1 = 57). Resposta: 57 (alternativa A).',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'bas-3-2-1-4',
      question:
        'Entre os números inteiros positivos de 1 a 100 (inclusive), quantos são múltiplos de 3 OU múltiplos de 5?',
      options: [
        '53',
        '41',
        '46',
        '47',
      ],
      correctIndex: 3,
      explanation:
        'Passo 1: Quantidade de múltiplos de 3 entre 1 e 100: ⌊100 ÷ 3⌋ = 33.\nPasso 2: Quantidade de múltiplos de 5 entre 1 e 100: ⌊100 ÷ 5⌋ = 20.\nPasso 3: Os múltiplos comuns (interseção) são os múltiplos de mmc(3, 5) = 15: ⌊100 ÷ 15⌋ = 6 (15, 30, 45, 60, 75 e 90).\nPasso 4: Pela união de conjuntos: |M₃ ∪ M₅| = 33 + 20 − 6 = 47.\nResposta: 47 (alternativa D).',
      difficulty: 'medio',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 3.2.2 RLM — Proposições, Conectivos e Negações
  // ===========================================================================
  'l-3-2-2': [
    {
      id: 'bas-3-2-2-1',
      question:
        'De acordo com a lógica proposicional, uma proposição é uma sentença declarativa à qual se pode atribuir um único valor lógico (verdadeiro ou falso). Assinale a alternativa que apresenta uma proposição lógica.',
      options: [
        'Protocole os documentos antes do meio-dia.',
        'Qual é o número da última lei ordinária publicada?',
        'Cuiabá é a capital do Estado de Mato Grosso.',
        '2x + 5 = 13.',
      ],
      correctIndex: 2,
      explanation:
        'Passo 1: A alternativa A é frase imperativa (ordem/pedido) — não possui valor lógico.\nPasso 2: A alternativa B é frase interrogativa (pergunta) — não é proposição.\nPasso 3: A alternativa D é sentença aberta (possui variável livre "x", impedindo julgamento em V ou F sem atribuição de valor).\nPasso 4: A alternativa C é oração declarativa fechada com valor lógico definido (Verdadeiro). Logo, é uma proposição lógica.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'bas-3-2-2-2',
      question:
        'A negação lógica da proposição "Se o servidor cumprir o prazo, então o processo será arquivado" é:',
      options: [
        'Se o servidor não cumprir o prazo, então o processo não será arquivado.',
        'O servidor cumpriu o prazo e o processo não foi arquivado.',
        'Se o processo não foi arquivado, então o servidor não cumpriu o prazo.',
        'O servidor não cumpriu o prazo ou o processo será arquivado.',
      ],
      correctIndex: 1,
      explanation:
        'Passo 1: Identifique a estrutura: condicional P → Q.\nPasso 2: Aplique a regra do MANÉ para negar a condicional: ¬(P → Q) ≡ P ∧ ¬Q (MAntém a primeira E NEga a segunda).\nPasso 3: Resultado: "O servidor cumpriu o prazo E o processo não foi arquivado" (alternativa B).\nAtenção: C ("Se não Q, então não P") e D ("não P ou Q") são EQUIVALÊNCIAS da condicional, não negações!',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'bas-3-2-2-3',
      question:
        'Utilizando as Leis de De Morgan, assinale a negação lógica correta da proposição composta: "O edital foi retificado ou a prova não foi adiada."',
      options: [
        'O edital não foi retificado ou a prova foi adiada.',
        'O edital não foi retificado e a prova não foi adiada.',
        'Se o edital não foi retificado, então a prova foi adiada.',
        'O edital não foi retificado e a prova foi adiada.',
      ],
      correctIndex: 3,
      explanation:
        'Passo 1: Simbolize a proposição: P ∨ ¬Q, em que P = "O edital foi retificado" e Q = "a prova foi adiada".\nPasso 2: Aplique a Lei de De Morgan para disjunção: ¬(P ∨ ¬Q) ≡ ¬P ∧ ¬(¬Q) ≡ ¬P ∧ Q.\nPasso 3: Ou seja, nega-se a primeira parte, troca-se o "OU" por "E", e nega-se a segunda parte ("não foi adiada" vira "foi adiada").\nResultado: "O edital não foi retificado e a prova foi adiada" (alternativa D).',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'bas-3-2-2-4',
      question:
        'Considere que a proposição composta (P → Q) ∨ (R ↔ S) seja FALSA e que a proposição simples R seja VERDADEIRA. Nessas condições, os valores lógicos de P, Q e S são, respectivamente:',
      options: [
        'V, F, F',
        'V, F, V',
        'F, V, F',
        'F, F, V',
      ],
      correctIndex: 0,
      explanation:
        'Passo 1: Uma disjunção (A ∨ B) só é FALSA quando ambas as partes são FALSAS.\n- Parte 1: (P → Q) = F. A condicional só é falsa no caso "V → F" (regra Vera Fischer). Portanto, P = V e Q = F.\n- Parte 2: (R ↔ S) = F. A bicondicional é falsa quando os valores lógicos são DIFERENTES. Como R = V, então obrigatoriamente S = F.\nPasso 2: Prova real: (V → F) ∨ (V ↔ F) = F ∨ F = F.\nLogo, P = V, Q = F, S = F (alternativa A).',
      difficulty: 'dificil',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 3.2.3 RLM — Equivalências, Diagramas e Quantificadores
  // ===========================================================================
  'l-3-2-3': [
    {
      id: 'bas-3-2-3-1',
      question:
        'Assinale a alternativa que apresenta uma proposição logicamente EQUIVALENTE a: "Se há quórum no plenário, então a matéria é votada."',
      options: [
        'Se não há quórum no plenário, então a matéria não é votada.',
        'Se a matéria é votada, então há quórum no plenário.',
        'Se a matéria não é votada, então não há quórum no plenário.',
        'Há quórum no plenário e a matéria não é votada.',
      ],
      correctIndex: 2,
      explanation:
        'Passo 1: Estrutura dada: P → Q.\nPasso 2: A equivalência contrapositiva é ¬Q → ¬P (inverte a ordem e nega ambas as proposições).\nPasso 3: Aplicando: "Se a matéria não é votada, então não há quórum no plenário" (alternativa C).\nNote que A é a inversa (¬P → ¬Q), B é a recíproca (Q → P) e D é a negação (P ∧ ¬Q) — nenhuma delas equivale a P → Q.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'bas-3-2-3-2',
      question:
        'De acordo com as equivalências lógicas da condicional, a proposição "Se o parecer não for assinado, então o processo retorna ao setor" é equivalente a:',
      options: [
        'O parecer é assinado ou o processo retorna ao setor.',
        'O parecer não é assinado e o processo retorna ao setor.',
        'O parecer não é assinado ou o processo não retorna ao setor.',
        'O parecer é assinado e o processo não retorna ao setor.',
      ],
      correctIndex: 0,
      explanation:
        'Passo 1: Represente a frase como ¬P → Q (P = "o parecer é assinado"; Q = "o processo retorna ao setor").\nPasso 2: Aplique a equivalência "nega a primeira, troca por OU, mantém a segunda":\n(¬P → Q) ≡ ¬(¬P) ∨ Q ≡ P ∨ Q.\nPasso 3: Traduzindo: "O parecer é assinado ou o processo retorna ao setor" (alternativa A).\nDica: A alternativa D representa a NEGAÇÃO, não a equivalência.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'bas-3-2-3-3',
      question:
        'Assinale a alternativa que apresenta corretamente a negação lógica da proposição categórica: "Todo servidor efetivo da Câmara conhece o Regimento Interno."',
      options: [
        'Nenhum servidor efetivo da Câmara conhece o Regimento Interno.',
        'Todo servidor efetivo da Câmara não conhece o Regimento Interno.',
        'Algum servidor efetivo da Câmara conhece o Regimento Interno.',
        'Pelo menos um servidor efetivo da Câmara não conhece o Regimento Interno.',
      ],
      correctIndex: 3,
      explanation:
        'Passo 1: Para negar o quantificador universal afirmativo ("Todo A é B"), basta encontrar um contraexemplo: "Algum A não é B" (ou "Pelo menos um A não é B", "Existe um A que não é B").\nPasso 2: Armadilha clássica: a negação de "Todo" NÃO é "Nenhum" (alternativas A e B).\nLogo, a alternativa D é a correta.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'bas-3-2-3-4',
      question:
        'Considere verdadeiras as seguintes premissas:\nI. Todo técnico legislativo é servidor público.\nII. Nenhum servidor público é terceirizado.\nIII. Marcos é terceirizado.\n\nA partir dessas premissas, é necessariamente verdadeiro concluir que:',
      options: [
        'Algum técnico legislativo pode ser terceirizado.',
        'Marcos não é técnico legislativo.',
        'Todo servidor público é técnico legislativo.',
        'Se alguém não é terceirizado, então é servidor público.',
      ],
      correctIndex: 1,
      explanation:
        'Passo 1: Por diagramas lógicos, o conjunto dos Técnicos Legislativos (T) está inteiramente contido no conjunto dos Servidores Públicos (S): T ⊂ S.\nPasso 2: O conjunto S é totalmente disjunto do conjunto dos Terceirizados (Z): S ∩ Z = ∅.\nPasso 3: Logo, T e Z também não têm interseção (T ∩ Z = ∅).\nPasso 4: Como Marcos pertence a Z, ele não pode pertencer a S e, consequentemente, não pode pertencer a T — ou seja, Marcos não é técnico legislativo (alternativa B).',
      difficulty: 'medio',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 3.2.4 RLM — Problemas de Contagem
  // ===========================================================================
  'l-3-2-4': [
    {
      id: 'bas-3-2-4-1',
      question:
        'Uma senha de acesso ao sistema interno é formada por 3 letras distintas escolhidas entre {A, B, C, D, E}, seguidas de 2 algarismos distintos escolhidos entre {0, 1, 2, 3, 4}. Quantas senhas diferentes podem ser criadas?',
      options: [
        '80',
        '1.200',
        '3.125',
        '120',
      ],
      correctIndex: 1,
      explanation:
        'Passo 1: Aplique o Princípio Fundamental da Contagem (PFC), respeitando a restrição "distintas":\n- 1ª letra: 5 opções\n- 2ª letra: 4 opções\n- 3ª letra: 3 opções\n- 1º algarismo: 5 opções\n- 2º algarismo: 4 opções\nPasso 2: Multiplique todas as etapas (conectivo E):\n5 × 4 × 3 × 5 × 4 = 60 × 20 = 1.200 senhas distintas.\n(Note: 80 é erro de soma 60+20; 3.125 = 5⁵ permite repetição). Resposta: 1.200 (alternativa B).',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'bas-3-2-4-2',
      question:
        'Um setor dispõe de 7 técnicos legislativos e precisa formar uma comissão com 3 membros, sem distinção de cargos, para revisar um projeto de resolução. De quantas maneiras diferentes essa comissão pode ser composta?',
      options: [
        '210',
        '21',
        '35',
        '42',
      ],
      correctIndex: 2,
      explanation:
        'Passo 1: Como não há hierarquia/cargos diferentes, a ordem de escolha NÃO importa → trata-se de Combinação simples C(n, p).\nPasso 2: Calcule C(7, 3):\nC(7, 3) = (7 × 6 × 5) / (3 × 2 × 1) = 210 / 6 = 35.\n(Note: 210 seria arranjo A(7,3), quando a ordem importa). Resposta: 35 (alternativa C).',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'bas-3-2-4-3',
      question:
        'Em uma diretoria trabalham 4 analistas e 5 técnicos. Deseja-se montar um grupo de trabalho com 3 servidores contendo EXATAMENTE 1 analista e 2 técnicos. O número de grupos distintos possíveis é:',
      options: [
        '40',
        '14',
        '80',
        '84',
      ],
      correctIndex: 0,
      explanation:
        'Passo 1: Como os membros não têm cargos distintos, usamos Combinação para cada categoria e multiplicamos pelo PFC (conectivo E):\n- Escolher 1 analista entre 4: C(4, 1) = 4.\n- Escolher 2 técnicos entre 5: C(5, 2) = (5 × 4) / (2 × 1) = 10.\nPasso 2: Total de grupos: 4 × 10 = 40.\n(Note: 14 soma indevidamente 4 + 10; 84 = C(9,3) ignora a restrição). Resposta: 40 (alternativa A).',
      difficulty: 'dificil',
      source: 'local',
    },
    {
      id: 'bas-3-2-4-4',
      question:
        'Desconsiderando-se o acento gráfico, quantos anagramas distintos podem ser formados com todas as letras da palavra CUIABA?',
      options: [
        '720',
        '120',
        '180',
        '360',
      ],
      correctIndex: 3,
      explanation:
        'Passo 1: Conte as letras de CUIABA: C (1), U (1), I (1), A (2), B (1) — total de 6 letras, com a letra "A" repetida 2 vezes.\nPasso 2: Aplique a fórmula da permutação com repetição:\nP₆² = 6! / 2! = 720 / 2 = 360 anagramas.\nResposta: 360 (alternativa D).',
      difficulty: 'medio',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 3.3.1 Informática (Opcional) — Hardware, SO, Office/LibreOffice, Redes, Nuvem
  // ===========================================================================
  'l-3-3-1': [
    {
      id: 'bas-3-3-1-1',
      question:
        'Em uma planilha do Microsoft Excel ou LibreOffice Calc, a célula C1 armazena a alíquota 0,15. Na célula B2, deseja-se multiplicar o valor de A2 por essa alíquota de forma que, ao copiar (arrastar) a fórmula para B3, B4 e assim por diante, a referência a A2 avance para A3, A4..., mas a célula C1 permaneça fixa. Qual fórmula deve ser inserida em B2?',
      options: [
        '=$A$2*C1',
        '=A2*C1',
        '=A2*$C$1',
        '=$A$2*$C1',
      ],
      correctIndex: 2,
      explanation:
        'Passo 1: O símbolo "$" trava a coluna e/ou a linha quando a fórmula é copiada para outras células.\nPasso 2: Para que A2 varie (referência relativa) ao descer linhas, mantemos "A2" sem "$".\nPasso 3: Para que C1 fique totalmente travada (referência absoluta), escrevemos "$C$1".\nPasso 4: Assim, ao arrastar =A2*$C$1 para B3, obtém-se =A3*$C$1 (alternativa C).',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'bas-3-3-1-2',
      question:
        'A respeito da arquitetura TCP/IP e dos protocolos de rede comumente cobrados em concursos, assinale a associação CORRETA.',
      options: [
        'HTTPS — transferência segura de páginas web criptografada via TLS, operando por padrão na porta 443.',
        'DNS — envio de mensagens de correio eletrônico entre servidores, operando na porta 25.',
        'SMTP — resolução de nomes de domínio (URLs) em endereços IP.',
        'POP3 — atribuição automática e dinâmica de endereços IP aos dispositivos da rede local.',
      ],
      correctIndex: 0,
      explanation:
        'Passo 1: Revise as funções e portas padrão:\n- HTTPS: HTTP seguro com TLS/SSL, porta 443 (correto!);\n- DNS: resolução de nomes de domínio em endereços IP, porta 53;\n- SMTP: envio de e-mails entre clientes/servidores (porta 25/587/465);\n- DHCP: atribuição dinâmica de IP (POP3 serve para recebimento de e-mails, porta 110).\nLogo, apenas a alternativa A está correta.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'bas-3-3-1-3',
      question:
        'Uma Câmara Municipal contrata um sistema de processo legislativo pronto, acessado diretamente pelo navegador web. O provedor gerencia servidores, armazenamento, sistema operacional e atualizações da aplicação, restando ao órgão apenas utilizar o software e administrar usuários/conteúdos. Esse modelo de computação em nuvem é denominado:',
      options: [
        'IaaS (Infrastructure as a Service).',
        'SaaS (Software as a Service).',
        'PaaS (Platform as a Service).',
        'VPN (Virtual Private Network).',
      ],
      correctIndex: 1,
      explanation:
        'Passo 1: Compare os 3 modelos clássicos de nuvem:\n- IaaS: fornece infraestrutura básica (VMs, rede, disco) — o cliente instala SO e aplicações.\n- PaaS: fornece plataforma de desenvolvimento/execução — o cliente gerencia seu próprio código/aplicativo.\n- SaaS: fornece o software pronto para uso final pelo navegador, totalmente gerido pelo provedor.\nPasso 2: VPN é túnel seguro de rede, não modelo de serviço em nuvem.\nLogo, trata-se de SaaS (alternativa B).',
      difficulty: 'medio',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 3.3.2 Informática (Opcional) — Segurança da Informação
  // ===========================================================================
  'l-3-3-2': [
    {
      id: 'bas-3-3-2-1',
      question:
        'Um servidor recebe um e-mail aparentemente enviado pelo setor de TI solicitando que clique em um link para atualizar sua senha em uma página falsa que imita a intranet do órgão. Essa técnica fraudulenta é conhecida como:',
      options: [
        'Ransomware.',
        'Rootkit.',
        'Phishing.',
        'Botnet.',
      ],
      correctIndex: 2,
      explanation:
        'Passo 1: O **phishing** usa engenharia social e comunicações falsas (e-mail, SMS, site clonado) como "isca" para induzir a vítima a revelar credenciais ou dados sensíveis.\nPasso 2: Já o ransomware sequestra dados por criptografia mediante pedido de resgate; o rootkit oculta processos maliciosos no SO; e a botnet é uma rede de computadores infectados ("zumbis") controlados remotamente.\nLogo, a alternativa C é a correta.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'bas-3-3-2-2',
      question:
        'Em uma política de backup, realiza-se backup COMPLETO todo domingo e backup INCREMENTAL de segunda a quinta-feira. Caso ocorra perda total do servidor na sexta-feira pela manhã, quais backups serão necessários para restaurar integralmente os dados até quinta-feira?',
      options: [
        'Apenas o backup incremental de quinta-feira.',
        'O backup completo de domingo e apenas o incremental de quinta-feira.',
        'Apenas os incrementais de segunda a quinta-feira, dispensando o de domingo.',
        'O backup completo de domingo e todos os backups incrementais de segunda, terça, quarta e quinta-feira.',
      ],
      correctIndex: 3,
      explanation:
        'Passo 1: O backup **incremental** copia apenas os arquivos criados ou alterados desde o ÚLTIMO backup (seja ele completo ou incremental).\nPasso 2: Por isso, cada dia contém uma fração diferente das alterações. Na restauração, é obrigatório aplicar o completo de domingo + TODOS os incrementais em sequência (segunda, terça, quarta e quinta).\nDica de prova: "domingo + apenas o último" descreve a restauração do backup **diferencial**, não do incremental.\nLogo, a alternativa D é a correta.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'bas-3-3-2-3',
      question:
        'Um sistema eletrônico legislativo emprega assinatura digital para assegurar que determinado ofício não foi alterado por terceiros após a sua emissão. Qual princípio básico da segurança da informação é diretamente garantido por esse controle?',
      options: [
        'Integridade.',
        'Disponibilidade.',
        'Confidencialidade.',
        'Escalabilidade.',
      ],
      correctIndex: 0,
      explanation:
        'Passo 1: Relembre a tríade CIA da Segurança da Informação:\n- **Confidencialidade**: sigilo (apenas autorizados acessam);\n- **Integridade**: exatidão e não alteração indevida da informação (garantida por hashes e assinaturas digitais);\n- **Disponibilidade**: informação acessível sempre que necessária aos usuários autorizados.\nPasso 2: Escalabilidade é atributo de arquitetura/desempenho, não princípio de segurança.\nLogo, a alternativa A é a correta.',
      difficulty: 'medio',
      source: 'local',
    },
  ],

  // ===========================================================================
  // 3.3.3 LGPD — Lei nº 13.709/2018 (Revisão Recomendada)
  // ===========================================================================
  'l-3-3-3': [
    {
      id: 'bas-3-3-3-1',
      question:
        'Nos termos do art. 5º da Lei nº 13.709/2018 (LGPD), assinale a alternativa que apresenta EXCLUSIVAMENTE exemplos de dados pessoais SENSÍVEIS.',
      options: [
        'CPF, endereço residencial e e-mail institucional.',
        'Filiação a sindicato, dado referente à saúde e dado biométrico vinculado a uma pessoa natural.',
        'Número de matrícula funcional, opinião política e RG.',
        'Telefone celular, origem racial ou étnica e placa de veículo.',
      ],
      correctIndex: 1,
      explanation:
        'Passo 1: Conforme o art. 5º, II, da LGPD, são dados pessoais sensíveis aqueles sobre: origem racial ou étnica, convicção religiosa, opinião política, filiação a sindicato ou a organização de caráter religioso, filosófico ou político, dado referente à saúde ou à vida sexual, dado genético ou biométrico, quando vinculado a uma pessoa natural.\nPasso 2: CPF, endereço, e-mail, matrícula, RG, telefone e placa de veículo são dados pessoais COMUNS (ou cadastrais), não sensíveis.\nLogo, apenas a alternativa B contém exclusivamente dados pessoais sensíveis.',
      difficulty: 'facil',
      legalRef: 'LGPD (Lei nº 13.709/2018), art. 5º, I e II',
      source: 'local',
    },
    {
      id: 'bas-3-3-3-2',
      question:
        'De acordo com a LGPD (Lei nº 13.709/2018), como é denominada a pessoa indicada pelo controlador e operador para atuar como canal de comunicação entre o controlador, os titulares dos dados e a Autoridade Nacional de Proteção de Dados (ANPD)?',
      options: [
        'Operador.',
        'Controlador.',
        'Fiscal de Privacidade.',
        'Encarregado.',
      ],
      correctIndex: 3,
      explanation:
        'Passo 1: Distinga os papéis previstos no art. 5º da LGPD:\n- **Controlador** (inc. VI): a quem competem as decisões referentes ao tratamento de dados pessoais.\n- **Operador** (inc. VII): realiza o tratamento de dados pessoais em nome do controlador.\n- **Encarregado** (inc. VIII / DPO): canal de comunicação entre o controlador, os titulares dos dados e a ANPD.\nPasso 2: "Fiscal de Privacidade" não existe como figura legal na LGPD.\nLogo, a alternativa D é a correta.',
      difficulty: 'facil',
      legalRef: 'LGPD (Lei nº 13.709/2018), art. 5º, VI a VIII, e art. 41',
      source: 'local',
    },
    {
      id: 'bas-3-3-3-3',
      question:
        'Ao credenciar cidadãos para participar de audiência pública, a Câmara Municipal decide coletar apenas os dados estritamente indispensáveis à identificação e ao controle de acesso, evitando informações excessivas ou desproporcionais ao objetivo do evento. Essa conduta materializa diretamente o princípio da:',
      options: [
        'Necessidade.',
        'Livre acesso.',
        'Não discriminação.',
        'Portabilidade.',
      ],
      correctIndex: 0,
      explanation:
        'Passo 1: O art. 6º, inciso III, da LGPD define o princípio da **necessidade** como a "limitação do tratamento ao mínimo necessário para a realização de suas finalidades, com abrangência dos dados pertinentes, proporcionais e não excessivos".\nPasso 2: "Livre acesso" garante consulta facilitada e gratuita aos dados; "não discriminação" veda uso para fins discriminatórios ilícitos ou abusivos; e "portabilidade" é direito do titular (art. 18, V), não princípio do art. 6º.\nLogo, a alternativa A é a correta.',
      difficulty: 'medio',
      legalRef: 'LGPD (Lei nº 13.709/2018), art. 6º, III',
      source: 'local',
    },
    {
      id: 'bas-3-3-3-4',
      question:
        'Sobre o tratamento de dados pessoais pelo Poder Público (como os órgãos do Legislativo municipal), segundo a Lei nº 13.709/2018, assinale a alternativa CORRETA.',
      options: [
        'A Administração Pública depende sempre do consentimento prévio e expresso do cidadão, inclusive para cumprir obrigação legal ou regulatória.',
        'Os órgãos públicos estão integralmente dispensados do cumprimento da LGPD, que se aplica somente ao setor privado.',
        'O tratamento deve atender à finalidade pública, na persecução do interesse público, para executar competências legais ou atribuições do serviço público, exigindo-se a indicação de encarregado.',
        'Os dados pessoais coletados pela Câmara tornam-se livres para comercialização a terceiros privados.',
      ],
      correctIndex: 2,
      explanation:
        'Passo 1: A LGPD aplica-se tanto ao setor privado quanto às pessoas jurídicas de direito público (art. 1º e Capítulo IV, arts. 23 a 30), o que afasta B.\nPasso 2: Pelo art. 7º, II e III, o tratamento dispensa consentimento para cumprimento de obrigação legal/regulatória e execução de políticas públicas, afastando A.\nPasso 3: O art. 23 determina que o tratamento pelo Poder Público vise à finalidade pública, na persecução do interesse público, para executar competências/atribuições legais, com obrigação de indicar encarregado (art. 23, III). Logo, C está correta.\nPasso 4: A comercialização irrestrita a privados é vedada (arts. 26 e 27), afastando D.',
      difficulty: 'dificil',
      legalRef: 'LGPD (Lei nº 13.709/2018), arts. 7º e 23',
      source: 'local',
    },
    {
      id: 'bas-3-3-3-5',
      question:
        'A respeito dos direitos do titular de dados pessoais (art. 18) e do tratamento de dados anonimizados (art. 12) na LGPD, assinale a alternativa CORRETA.',
      options: [
        'Os dados anonimizados continuam sendo considerados dados pessoais para todos os efeitos da lei, mesmo quando o processo de anonimização não puder ser revertido.',
        'O titular tem direito de obter do controlador, mediante requisição, a confirmação da existência de tratamento, o acesso aos dados, a correção de dados incompletos, inexatos ou desatualizados e a revogação do consentimento.',
        'O direito de acesso aos dados pessoais tratados por um órgão só pode ser exercido por meio de ação judicial.',
        'Não é permitido ao titular solicitar a anonimização, o bloqueio ou a eliminação de dados desnecessários ou excessivos.',
      ],
      correctIndex: 1,
      explanation:
        'Passo 1: Analise o art. 12: dados anonimizados NÃO serão considerados dados pessoais para os fins da LGPD, salvo quando o processo de anonimização for revertido — erro na alternativa A.\nPasso 2: O art. 18 assegura ao titular, mediante requisição direta ao controlador (não exigindo via judicial — erro na C), direitos como: confirmação da existência de tratamento (inc. I), acesso (inc. II), correção de dados incompletos, inexatos ou desatualizados (inc. III), anonimização/bloqueio/eliminação de dados desnecessários ou excessivos (inc. IV — erro na D) e revogação do consentimento (inc. IX).\nLogo, a alternativa B é a única correta.',
      difficulty: 'medio',
      legalRef: 'LGPD (Lei nº 13.709/2018), arts. 12 e 18',
      source: 'local',
    },
  ],
};
