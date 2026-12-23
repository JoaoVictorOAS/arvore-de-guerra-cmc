import type { QuestionItem } from '../../types';

export const QUESTOES_GERAIS: Record<string, QuestionItem[]> = {
  'l-4-1-1': [
    {
      id: 'ger-4-1-1-1',
      question:
        'Em abril de 1719, a bandeira paulista liderada por Pascoal Moreira Cabral encontrou ouro de aluvião nas margens do rio Coxipó e lavrou a ata de fundação do primeiro núcleo urbano que deu origem a Cuiabá. Qual era a denominação desse arraial inicial?',
      options: [
        'Vila Bela da Santíssima Trindade',
        'Arraial da Forquilha',
        'Vila do Rosário Oeste',
        'Forte de Coimbra',
      ],
      correctIndex: 1,
      explanation:
        'Pascoal Moreira Cabral e seus companheiros estabeleceram o Arraial da Forquilha em 8 de abril de 1719, às margens do rio Coxipó, marco tradicional da fundação de Cuiabá.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'ger-4-1-1-2',
      question:
        'Sobre a consolidação aurífera de Cuiabá na década de 1720, assinale a alternativa correta.',
      options: [
        'O declínio imediato das minas em 1720 impediu a elevação do arraial à condição de vila durante todo o século XVIII.',
        'A descoberta das Lavras do Sutil ocorreu no vale do rio Guaporé e motivou o abandono definitivo do rio Cuiabá.',
        'A instalação da primeira Casa de Fundição em 1721 transformou Cuiabá em capital do Vice-Reino do Brasil.',
        'Em 1722, Miguel Sutil encontrou grandes jazidas nas chamadas Lavras do Sutil, acelerando o povoamento e contribuindo para a elevação a Vila Real do Bom Jesus de Cuiabá em 1727.',
      ],
      correctIndex: 3,
      explanation:
        'As Lavras do Sutil (1722), descobertas por Miguel Sutil próximo ao local onde hoje está a Igreja de Nossa Senhora do Rosário e São Benedito, intensificaram a corrida do ouro. Em 1727, Rodrigo César de Meneses elevou o núcleo à categoria de Vila Real do Bom Jesus de Cuiabá.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'ger-4-1-1-3',
      question:
        'Em 1748, a Coroa portuguesa criou a Capitania de Mato Grosso, desmembrando-a da Capitania de São Paulo. Qual foi a primeira capital dessa nova capitania e qual sua principal função estratégica?',
      options: [
        'Vila Bela da Santíssima Trindade (1752), fundada às margens do rio Guaporé para consolidar e defender a fronteira oeste com as possessões espanholas.',
        'Vila Real do Bom Jesus de Cuiabá (1748), escolhida por situar-se diretamente na linha de fronteira com o Vice-Reino do Peru.',
        'Cáceres (1750), criada para substituir Cuiabá como entreposto de açúcar na região do rio Paraguai.',
        'Diamantino (1752), estabelecida como capital administrativa para controlar o escoamento fluvial pelo rio Amazonas.',
      ],
      correctIndex: 0,
      explanation:
        'A Capitania de Mato Grosso foi criada em 1748 e teve como primeira capital Vila Bela da Santíssima Trindade, fundada em 1752 por D. Antônio Rolim de Moura no vale do Guaporé, ponto geopolítico decisivo na fronteira com a Espanha após o Tratado de Madri (1750). Cuiabá só se tornou capital em 1835.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'ger-4-1-1-4',
      question:
        'No tocante às relações de trabalho e aos conflitos do período colonial mato-grossense, é correto afirmar que:',
      options: [
        'A mineração cuiabana utilizou exclusivamente mão de obra livre assalariada vinda do litoral fluminense.',
        'As expedições fluviais das monções transcorriam sem resistência indígena, pois todos os povos do Pantanal apoiavam a Coroa portuguesa.',
        'Houve escravização indígena inicial e intensa introdução posterior de trabalhadores africanos escravizados nas lavras, além de forte resistência de povos como os Paiaguá e os Guaicuru.',
        'Os indígenas foram poupados das guerras bandeirantes em Mato Grosso por causa da proibição efetiva do trabalho forçado desde 1719.',
      ],
      correctIndex: 2,
      explanation:
        'As bandeiras paulistas praticavam tanto a busca por ouro quanto o apresamento indígena. Com a consolidação das minas, ampliou-se drasticamente a escravização de africanos. As monções fluviais que ligavam São Paulo a Cuiabá enfrentaram vigorosa resistência de povos indígenas, destacando-se os Paiaguá e os Guaicuru.',
      difficulty: 'dificil',
      source: 'local',
    },
  ],
  'l-4-1-2': [
    {
      id: 'ger-4-1-2-1',
      question:
        'Ocorrida em Cuiabá em 1834, durante o Período Regencial, a Rusga foi um levante nativista violento marcado pelo confronto entre dois grupos políticos e sociais locais. Quais eram esses grupos?',
      options: [
        'Monarquistas absolutistas da vila de Diamantino contra abolicionistas do vale do Araguaia.',
        'Estudantes republicanos federalistas contra tropas paraguaias instaladas no rio Cuiabá.',
        'Os chamados "zelos" (nativos ligados à Sociedade dos Zelosos da Independência) contra os "bicudos" (portugueses e adotivos).',
        'Garimpeiros de Vila Bela contra milícias enviadas pela Província de Goiás para cobrar o quinto.',
      ],
      correctIndex: 2,
      explanation:
        'A Rusga (maio de 1834) ocorreu no Período Regencial e expressou tensões econômicas, políticas e xenofóbicas em Cuiabá, opondo grupos nativistas (conhecidos como "zelos" ou cuiabanos) aos portugueses e seus aliados ("bicudos").',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'ger-4-1-2-2',
      question:
        'Símbolo maior da resistência negra em Mato Grosso no século XVIII, o Quilombo do Quariterê (também conhecido como Quilombo do Piolho), situado nas proximidades de Vila Bela da Santíssima Trindade, destacou-se pela liderança de:',
      options: [
        'Tereza de Benguela, que comandou uma estrutura comunitária organizada com conselho administrativo, agricultura e fundição.',
        'Antônio Conselheiro, que estruturou o arraial como comunidade messiânica no norte do estado.',
        'Dandara dos Palmares, que migrou de Alagoas para assumir o forte de Coimbra no rio Paraguai.',
        'Chica da Silva, que financiou a resistência quilombola com recursos provenientes das lavras de Diamantino.',
      ],
      correctIndex: 0,
      explanation:
        'Tereza de Benguela (a Rainha Tereza) liderou o Quilombo do Quariterê por cerca de duas décadas após a morte de José Piolho. A comunidade abrigava negros e indígenas e mantinha produção agrícola diversificada, tecelagem e estrutura deliberativa própria.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'ger-4-1-2-3',
      question:
        'Em relação à participação de Mato Grosso na Guerra do Paraguai (1864–1870), assinale a alternativa correta.',
      options: [
        'A capital Cuiabá foi ocupada militarmente pelo exército paraguaio durante quatro anos, transferindo a sede provincial para Santarém.',
        'A província não sofreu qualquer operação militar, limitando-se ao envio financeiro voluntário para a frente platina.',
        'O episódio conhecido como Retirada da Laguna ocorreu no extremo norte mato-grossense, na fronteira com o Pará.',
        'O sul da província foi invadido por forças paraguaias, registrando combates em locais como o Forte de Coimbra e Corumbá, além da dramática Retirada da Laguna.',
      ],
      correctIndex: 3,
      explanation:
        'Mato Grosso foi palco inicial da invasão paraguaia pelo sul (Forte de Coimbra, Corumbá, Dourados, Nioaque e Miranda). Embora Cuiabá não tenha sido tomada, a província viveu isolamento severo e a campanha terrestre resultou na Retirada da Laguna (1867).',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'ger-4-1-2-4',
      question:
        'Com o fim da Guerra do Paraguai e a reabertura da navegação pelo rio Paraguai, a economia mato-grossense passou por rearticulação na segunda metade do século XIX. Quais atividades ganharam destaque nesse cenário?',
      options: [
        'A indústria siderúrgica pesada em Rondonópolis e a exportação aérea de soja.',
        'A pecuária extensiva, a exploração de erva-mate e o extrativismo vegetal, como borracha e poaia.',
        'A mineração mecanizada de bauxita em Sinop e a monocultura cafeeira em Cáceres.',
        'O polo têxtil industrial em Várzea Grande e a extração de petróleo no Pantanal.',
      ],
      correctIndex: 1,
      explanation:
        'Após 1870, a livre navegação pelo rio Paraguai integrou novamente Mato Grosso ao mercado atlântico (via Bacia do Prata), impulsionando a pecuária extensiva, a erva-mate (especialmente no sul da província) e o extrativismo da borracha e da poaia.',
      difficulty: 'medio',
      source: 'local',
    },
  ],
  'l-4-1-3': [
    {
      id: 'ger-4-1-3-1',
      question:
        'Durante a Primeira República (1889–1930), a dinâmica política e econômica de Mato Grosso caracterizou-se, entre outros fatores, por:',
      options: [
        'Forte presença do coronelismo e de disputas oligárquicas, coexistindo com a economia das usinas de açúcar às margens do rio Cuiabá e com a pecuária extensiva.',
        'Industrialização de alta tecnologia em Cuiabá e imediata extinção do poder dos chefes políticos locais.',
        'Plena reforma agrária no Pantanal e ausência de conflitos armados entre lideranças regionais.',
        'Transferência da capital estadual de Cuiabá para Campo Grande logo após a Constituição de 1891.',
      ],
      correctIndex: 0,
      explanation:
        'Na Primeira República, Mato Grosso vivenciou acirrado coronelismo e disputas armadas entre facções oligárquicas. Economicamente, além da pecuária e da erva-mate/borracha, destacaram-se as usinas açucareiras instaladas ao longo do rio Cuiabá.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'ger-4-1-3-2',
      question:
        'Na Era Vargas, especialmente a partir do Estado Novo, qual política federal buscou estimular a ocupação demográfica, a abertura de vias de comunicação e a integração econômica do Centro-Oeste e da Amazônia ao restante do Brasil?',
      options: [
        'Operação Bandeirante',
        'Plano de Metas do Vale do Rio Doce',
        'Marcha para o Oeste',
        'Zona Franca do Planalto Central',
      ],
      correctIndex: 2,
      explanation:
        'A "Marcha para o Oeste", impulsionada no governo Getúlio Vargas, teve como objetivo integrar o interior brasileiro por meio de colônias agrícolas federais, infraestrutura e órgãos como a Fundação Brasil Central.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'ger-4-1-3-3',
      question:
        'A criação do Estado de Mato Grosso do Sul, fruto de reivindicações divisionistas históricas da porção sul mato-grossense, foi determinada por legislação federal e posteriormente instalada. Assinale os marcos corretos.',
      options: [
        'Lei Complementar nº 31/1964, durante o governo João Goulart, com instalação em 1966.',
        'Lei Complementar nº 31/1977, sancionada no governo Ernesto Geisel, com instalação oficial em 1º de janeiro de 1979.',
        'Emenda Constitucional de 1988, no governo José Sarney, com instalação imediata no mesmo ano.',
        'Decreto-Lei de 1956, no governo Juscelino Kubitschek, juntamente com a criação de Brasília.',
      ],
      correctIndex: 1,
      explanation:
        'A divisão de Mato Grosso foi oficializada pela Lei Complementar nº 31, de 11 de outubro de 1977, no governo do presidente Ernesto Geisel (regime militar), e a instalação efetiva do Estado de Mato Grosso do Sul ocorreu em 1º de janeiro de 1979.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'ger-4-1-3-4',
      question:
        'Considerando os debates contemporâneos e as atualidades socioeconômicas de Mato Grosso, NÃO corresponde a uma agenda central do estado no século XXI:',
      options: [
        'A conciliação entre a alta produtividade do agronegócio e práticas de sustentabilidade e preservação dos biomas.',
        'A ampliação da infraestrutura logística, incluindo pavimentação de rodovias federais como a BR-163 e expansão ferroviária.',
        'O aproveitamento energético e os desafios associados ao combate ao desmatamento e às queimadas.',
        'O isolamento geoeconômico intencional da produção primária para encerrar as exportações de commodities ao exterior.',
      ],
      correctIndex: 3,
      explanation:
        'Mato Grosso é fortemente inserido nas cadeias globais de exportação de commodities agrícolas. Os temas contemporâneos centrais envolvem sustentabilidade produtiva, logística (BR-163, ferrovias), matriz energética e controle do desmatamento e das queimadas.',
      difficulty: 'facil',
      source: 'local',
    },
  ],
  'l-4-2-1': [
    {
      id: 'ger-4-2-1-1',
      question:
        'Do ponto de vista geopolítico e territorial, Mato Grosso ocupa posição estratégica na Região Centro-Oeste do Brasil. Sobre seus limites internacionais, é correto afirmar que o estado faz fronteira com:',
      options: [
        'Bolívia e Paraguai, compartilhando a tríplice fronteira na região de Corumbá.',
        'Apenas com o Paraguai, ao longo do rio Paraguai.',
        'Bolívia, Peru e Paraguai, integrando a fronteira oeste da Amazônia Legal.',
        'Apenas com a Bolívia, em sua porção oeste/sudoeste.',
      ],
      correctIndex: 3,
      explanation:
        'Após a divisão de 1977/1979, Mato Grosso manteve fronteira internacional exclusivamente com a Bolívia. Quem faz fronteira tanto com a Bolívia quanto com o Paraguai é Mato Grosso do Sul (onde também fica Corumbá).',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'ger-4-2-1-2',
      question:
        'Mato Grosso apresenta singularidade ambiental no território brasileiro por abrigar três grandes biomas em sua extensão. Assinale a alternativa que associa corretamente cada bioma à sua porção predominante no estado.',
      options: [
        'Pampa ao norte, Mata Atlântica no centro e Pantanal ao leste.',
        'Amazônia ao norte, Cerrado no centro/leste e Pantanal ao sul/sudoeste.',
        'Caatinga ao leste, Amazônia no sul e Cerrado no extremo sudoeste.',
        'Pantanal ao norte, Cerrado no oeste e Mata de Araucárias ao sul.',
      ],
      correctIndex: 1,
      explanation:
        'Mato Grosso é o único estado brasileiro com a presença de três grandes biomas: Amazônia (porção norte), Cerrado (porção central e leste) e Pantanal (porção sul/sudoeste).',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'ger-4-2-1-3',
      question:
        'Sobre as características climáticas e hidrográficas de Mato Grosso, assinale a afirmativa correta.',
      options: [
        'O clima predominante é o tropical com duas estações bem definidas (chuvosa e seca), e o território distribui-se em três grandes bacias hidrográficas: Amazônica, do Prata (Paraguai) e Tocantins-Araguaia.',
        'O estado apresenta clima subtropical úmido durante todo o ano e pertence integralmente à bacia do rio São Francisco.',
        'A hidrografia mato-grossense é totalmente endorreica, sem rios que drenem em direção ao Atlântico.',
        'A estação seca coincide com o verão austral (dezembro a março), enquanto as chuvas concentram-se exclusivamente em julho e agosto.',
      ],
      correctIndex: 0,
      explanation:
        'Mato Grosso possui clima predominantemente tropical típico (estação chuvosa no verão e seca no inverno) e funciona como um grande divisor de águas do continente, abrigando drenagens para as bacias Amazônica, do Prata (sub-bacia do Paraguai) e Tocantins-Araguaia.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'ger-4-2-1-4',
      question:
        'A formação étnica e demográfica contemporânea de Mato Grosso resulta de diferentes camadas históricas e fluxos populacionais. Qual alternativa descreve corretamente esse processo?',
      options: [
        'Decorre unicamente da colonização europeia do final do século XIX, sem participação significativa de populações indígenas ou africanas.',
        'Formou-se com base na imigração japonesa maciça concentrada em Cuiabá no século XVIII.',
        'Combina a matriz originária indígena, afrodescendente e portuguesa com intensas ondas migratórias ocorridas sobretudo a partir da segunda metade do século XX, vindas do Sul, Sudeste e Nordeste.',
        'Permaneceu demograficamente estagnada e fechada à migração interna interestadual durante todo o século XX.',
      ],
      correctIndex: 2,
      explanation:
        'A identidade mato-grossense reúne raízes indígenas, negras/afrodescendentes (como comunidades quilombolas e baixada cuiabana) e portuguesas, às quais se somaram fortes correntes migratórias recentes originárias do Sul, Sudeste e Nordeste em direção às novas fronteiras agrícolas.',
      difficulty: 'medio',
      source: 'local',
    },
  ],
  'l-4-2-2': [
    {
      id: 'ger-4-2-2-1',
      question:
        'Na economia brasileira contemporânea, Mato Grosso consolida posição de destaque no setor primário. Essa liderança reflete-se sobretudo:',
      options: [
        'Na maior produção nacional de café arábica e uva para vinhos finos.',
        'Na liderança da produção nacional de grãos (como soja e milho), forte produção de algodão e no maior rebanho bovino do país.',
        'No monopólio da extração marinha de petróleo e gás natural.',
        'Na liderança da indústria naval e de semicondutores da América Latina.',
      ],
      correctIndex: 1,
      explanation:
        'Mato Grosso é o maior produtor nacional de grãos (destacando-se soja e milho), referência em algodão e detentor do maior efetivo bovino do Brasil, compondo o principal eixo agroexportador do Centro-Oeste.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'ger-4-2-2-2',
      question:
        'A expansão da fronteira agrícola a partir da década de 1970 esteve diretamente ligada à implantação de grandes eixos rodoviários e projetos de colonização. Qual alternativa relaciona corretamente rodovias e cidades médias mato-grossenses?',
      options: [
        'A BR-163 (Eixo da Soja) impulsionou municípios como Sorriso, Sinop e Lucas do Rio Verde no médio-norte/norte, enquanto a integração viária sul consolidou Rondonópolis como polo logístico e industrial.',
        'A BR-101 foi o principal eixo de colonização agrícola responsável pela fundação de Sinop e Alta Floresta.',
        'A BR-364 cruza exclusivamente a fronteira com o Uruguai e impediu o crescimento urbano de Cuiabá.',
        'As cidades do norte mato-grossense nasceram exclusivamente como estações ferroviárias construídas no século XIX.',
      ],
      correctIndex: 0,
      explanation:
        'A BR-163 ("Eixo da Soja") estruturou a ocupação e o agronegócio do médio-norte e norte estadual (Lucas do Rio Verde, Sorriso, Sinop). Já Rondonópolis desponta no sul como entroncamento estratégico (BR-163/BR-364 e terminal ferroviário).',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'ger-4-2-2-3',
      question:
        'Na rede urbana mato-grossense, qual é o papel predominante exercido pela Região Metropolitana do Vale do Rio Cuiabá, especialmente pela conurbação Cuiabá–Várzea Grande?',
      options: [
        'Constituir a menor concentração demográfica do estado, voltada apenas à pesca de subsistência.',
        'Substituir integralmente o norte do estado na produção mecanizada de soja em larga escala.',
        'Concentrar as funções político-administrativas estaduais, o setor terciário (comércio e serviços especializados) e infraestrutura de transportes.',
        'Atuar como principal porto marítimo de exportação direta de minério de ferro.',
      ],
      correctIndex: 2,
      explanation:
        'Enquanto cidades médias do interior lideram a produção agropecuária direta e polos agroindustriais, Cuiabá e Várzea Grande concentram a administração estadual, serviços de saúde/educação, comércio regional e o principal aeroporto do estado.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'ger-4-2-2-4',
      question:
        'O rápido avanço econômico e urbano de Mato Grosso trouxe desafios estruturais importantes. Assinale a alternativa que reúne corretamente desafios logísticos, ambientais e urbanos enfrentados pelo estado.',
      options: [
        'Excesso de hidrovias de grande calado e retração populacional generalizada em todas as cidades médias.',
        'Ausência completa de produção energética e inviabilidade climática para o cultivo de soja.',
        'Superpopulação litorânea e escassez de áreas para modernização ferroviária no sul do estado.',
        'Alto custo de escoamento rodoviário até os portos, pressão de desmatamento e queimadas e déficit de infraestrutura urbana e saneamento em polos de rápido crescimento.',
      ],
      correctIndex: 3,
      explanation:
        'A grande distância até os portos e a dependência do transporte rodoviário elevam os custos logísticos (motivando investimentos em ferrovias e no Arco Norte). Paralelamente, o estado enfrenta desafios ambientais (desmatamento e queimadas) e demandas crescentes de infraestrutura e saneamento urbano.',
      difficulty: 'medio',
      source: 'local',
    },
  ],
  'l-4-3-1': [
    {
      id: 'ger-4-3-1-1',
      question:
        'Nos estudos de Filosofia, é clássica a distinção conceitual entre Ética e Moral. Assinale a alternativa que expressa corretamente essa diferença.',
      options: [
        'A moral compreende o conjunto de normas, costumes e hábitos vividos por uma sociedade concreta; a ética é a reflexão crítica e filosófica sobre esses valores e condutas.',
        'A ética consiste apenas em dogmas religiosos imutáveis, enquanto a moral restringe-se à legislação penal codificada pelo Estado.',
        'Ética e moral são sinônimos estritos, pois ambas se limitam à descrição empírica do comportamento animal.',
        'A moral é uma disciplina puramente teórica e universal, ao passo que a ética diz respeito apenas à etiqueta social e ao bom gosto.',
      ],
      correctIndex: 0,
      explanation:
        'Em Filosofia, Moral refere-se às práticas, costumes, regras e valores efetivamente vividos por um grupo em dado tempo e lugar. Ética (filosofia moral) é o campo reflexivo e crítico que investiga os fundamentos, a coerência e a legitimidade dessas normas.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'ger-4-3-1-2',
      question:
        'A atitude filosófica e o exercício da consciência crítica distinguem-se do senso comum e do dogmatismo porque:',
      options: [
        'Substituem a argumentação racional pela aceitação imediata de tradições herdadas sem exame.',
        'Buscam encerrar toda e qualquer pergunta em respostas definitivas imunes à revisão.',
        'Baseiam-se exclusivamente na emoção imediata e na opinião da maioria como critério absoluto de verdade.',
        'Submetem crenças, preconceitos e valores ao questionamento fundamentado, exigindo justificação racional.',
      ],
      correctIndex: 3,
      explanation:
        'A consciência crítica caracteriza-se pelo distanciamento reflexivo: questiona o que parece óbvio ou naturalizado, examina pressupostos e preconceitos e busca razões consistentes em vez de aderir passivamente a dogmas.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'ger-4-3-1-3',
      question:
        'Na passagem histórica do pensamento mítico para o pensamento filosófico na Grécia Antiga, qual transformação metodológica foi decisiva?',
      options: [
        'A proibição do diálogo público na ágora e o abandono da observação da natureza.',
        'A busca por explicações racionais (logos), sujeitas à argumentação e ao exame crítico, em substituição à justificação baseada apenas em narrativas míticas e sagradas.',
        'A adoção de experimentos laboratoriais modernos com inteligência artificial e física quântica.',
        'A substituição completa dos valores éticos coletivos pelo isolamento eremita fora da pólis.',
      ],
      correctIndex: 1,
      explanation:
        'A Filosofia emergiu quando pensadores passaram a buscar explicações fundamentadas no logos (razão, argumento demonstrável e investigação das causas), superando a aceitação exclusiva do mito como fonte de verdade.',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'ger-4-3-1-4',
      question:
        'Sobre a relação entre ética e cultura, assinale a alternativa mais adequada sob a perspectiva filosófica contemporânea.',
      options: [
        'Todas as culturas são moralmente idênticas, não existindo diversidade histórica de normas e costumes.',
        'O reconhecimento da diversidade cultural impõe aceitar o relativismo absoluto, no qual nenhuma prática — mesmo a tortura ou a escravidão — pode ser criticada.',
        'Embora os códigos morais variem conforme a cultura, a reflexão ética permite dialogar racionalmente e sustentar critérios universais mínimos, como a dignidade humana.',
        'Somente a cultura do observador possui legitimidade ética, devendo suprimir todas as demais tradições.',
      ],
      correctIndex: 2,
      explanation:
        'Reconhecer a pluralidade cultural combate o etnocentrismo, mas não exige cair no relativismo absoluto ("vale-tudo"). A reflexão ética busca princípios racionais de respeito mútuo e dignidade humana capazes de orientar o diálogo entre diferentes culturas.',
      difficulty: 'dificil',
      source: 'local',
    },
  ],
  'l-4-3-2': [
    {
      id: 'ger-4-3-2-1',
      question:
        'Considere as duas afirmações a seguir:\nI. "Em julho, a umidade relativa do ar em Cuiabá costuma registrar índices abaixo de 30%."\nII. "A Câmara Municipal deve priorizar políticas de arborização urbana para melhorar a qualidade de vida da população."\nDo ponto de vista filosófico, as afirmações I e II correspondem, respectivamente, a:',
      options: [
        'Juízo de valor e juízo de fato.',
        'Dois juízos de valor de natureza puramente estética.',
        'Juízo de fato (descritivo) e juízo de valor (normativo/avaliativo).',
        'Dois juízos de fato verificáveis exclusivamente por termômetro.',
      ],
      correctIndex: 2,
      explanation:
        'A afirmação I é um juízo de fato (realidade): descreve um fenômeno empírico passível de verificação objetiva (verdadeiro ou falso). A afirmação II é um juízo de valor: expressa uma avaliação normativa sobre o que é desejável ou deve ser feito.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'ger-4-3-2-2',
      question:
        'Na ética racionalista de Immanuel Kant, qual é o sentido correto de liberdade moral (autonomia)?',
      options: [
        'A capacidade de fazer qualquer coisa ditada pelos desejos momentâneos, sem qualquer limite racional.',
        'A capacidade da vontade racional de agir por dever, segundo uma lei moral universalizável que a própria razão reconhece.',
        'A obediência cega a interesses financeiros externos ou recompensas prometidas pela autoridade.',
        'A ausência total de responsabilidade individual diante das consequências dos próprios atos.',
      ],
      correctIndex: 1,
      explanation:
        'Para Kant, agir por impulso, medo ou recompensa externa é heteronomia. A verdadeira liberdade (autonomia) consiste em submeter-se voluntariamente à lei moral ditada pela própria razão prática (imperativo categórico).',
      difficulty: 'dificil',
      source: 'local',
    },
    {
      id: 'ger-4-3-2-3',
      question:
        'Na análise ética da ação humana, qual é a relação necessária entre liberdade e responsabilidade?',
      options: [
        'São conceitos opostos: quanto maior a liberdade de escolha, menor é a responsabilidade moral do agente.',
        'A responsabilidade moral aplica-se somente a ações praticadas sob coação irresistível ou total inconsciência.',
        'O ser humano só é responsável por atos previstos em regulamento interno de trabalho, nunca por decisões cotidianas.',
        'A liberdade pressupõe consciência e possibilidade de deliberação, o que torna o sujeito moralmente responsável pelas escolhas que realiza e por seus desdobramentos.',
      ],
      correctIndex: 3,
      explanation:
        'Só existe imputabilidade ética quando o agente dispõe de consciência e margem de escolha (liberdade). Por isso, liberdade e responsabilidade caminham juntas: escolher implica responder pelas consequências da própria conduta.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'ger-4-3-2-4',
      question:
        'Sob a ótica da filosofia política e do serviço público, o conceito de cidadania ativa caracteriza-se por:',
      options: [
        'Articular o usufruto de direitos (civis, políticos e sociais) ao cumprimento de deveres e à participação crítica e democrática na esfera pública.',
        'Reduzir a participação social ao comparecimento obrigatório à urna eleitoral, eximindo o cidadão de acompanhar a gestão pública.',
        'Priorizar interesses privados e corporativos sempre que entrarem em conflito com o interesse coletivo.',
        'Delegar toda deliberação sobre o bem comum a governantes sem qualquer controle social ou transparência.',
      ],
      correctIndex: 0,
      explanation:
        'A cidadania ativa ultrapassa a condição passiva de eleitor ou destinatário de serviços: envolve consciência de direitos e deveres, respeito à coisa pública e acompanhamento democrático das decisões coletivas.',
      difficulty: 'medio',
      source: 'local',
    },
  ],
  'l-4-4-1': [
    {
      id: 'ger-4-4-1-1',
      question:
        'No atendimento ao público em uma Casa Legislativa, um cidadão relata um problema com voz alterada, mas solicita a emissão de um documento fora das hipóteses legais. Agir com empatia profissional nesse caso significa:',
      options: [
        'Conceder o documento irregular apenas para evitar desconforto emocional e agradar o cidadão.',
        'Reconhecer a frustração e compreender a perspectiva do cidadão com respeito, mantendo a objetividade e explicando claramente o limite legal e as alternativas possíveis.',
        'Responder em tom igualmente elevado para demonstrar autoridade hierárquica no atendimento.',
        'Ignorar o relato do cidadão e encerrar o atendimento sem qualquer justificativa, pois não se deve envolver-se emocionalmente.',
      ],
      correctIndex: 1,
      explanation:
        'Empatia não é simpatia nem permissividade. Envolve compreender a perspectiva emocional do interlocutor para acolher com respeito, sem abrir mão da imparcialidade, da objetividade e das normas institucionais.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'ger-4-4-1-2',
      question:
        'Qual das condutas abaixo representa adequadamente a prática da escuta ativa no ambiente de trabalho?',
      options: [
        'Interromper o colega assim que imaginar o final da frase para economizar tempo na reunião.',
        'Ouvir superficialmente enquanto responde mensagens no celular, demonstrando capacidade multitarefa.',
        'Elaborar contra-argumentos mentais durante toda a fala do outro para vencer a discussão ao final.',
        'Manter atenção plena, evitar interrupções desnecessárias, observar a comunicação não verbal e fazer perguntas ou paráfrases de confirmação.',
      ],
      correctIndex: 3,
      explanation:
        'A escuta ativa exige presença atenta, suspensão de julgamentos apressados, respeito ao turno de fala e validação da compreensão por meio de paráfrases e perguntas esclarecedoras.',
      difficulty: 'facil',
      source: 'local',
    },
    {
      id: 'ger-4-4-1-3',
      question:
        'Um servidor precisa recusar um pedido de alteração de prazo fora do combinado por um colega de equipe. Qual resposta exemplifica uma comunicação assertiva?',
      options: [
        '"Entendo a dificuldade da sua demanda, mas não consigo alterar esse prazo agora porque impacta o calendário do setor. Podemos avaliar uma redistribuição de tarefas para o próximo ciclo."',
        '"Pode deixar que eu dou um jeito, mesmo sabendo que vou atrasar todo o meu trabalho e ficar sobrecarregado."',
        '"Você sempre deixa tudo para a última hora e quer empurrar sua incompetência para os outros!"',
        'Não responder ao colega e deixar o pedido sem encaminhamento até o prazo expirar.',
      ],
      correctIndex: 0,
      explanation:
        'A comunicação assertiva é clara, objetiva, respeitosa e firme: posiciona os próprios limites sem passividade (ceder contra a capacidade real), agressividade (atacar a pessoa) ou comportamento passivo-agressivo (omitir resposta).',
      difficulty: 'medio',
      source: 'local',
    },
    {
      id: 'ger-4-4-1-4',
      question:
        'Em reuniões técnicas marcadas por divergência de opiniões, a postura de argumentação flexível recomenda:',
      options: [
        'Abandonar imediatamente qualquer convicção técnica diante da primeira objeção para manter a harmonia aparente.',
        'Desqualificar pessoalmente quem apresenta dados contrários à proposta inicial.',
        'Sustentar ideias com base em argumentos consistentes, ouvir com abertura perspectivas divergentes e ajustar a proposta quando evidências melhores apontarem um consenso superior.',
        'Impor a própria visão pela repetição insistente e pelo aumento do volume de voz.',
      ],
      correctIndex: 2,
      explanation:
        'A argumentação flexível equilibra firmeza técnica e abertura ao diálogo: foca no mérito das ideias e evidências, respeita divergências e admite revisões construtivas em benefício do interesse público e da equipe.',
      difficulty: 'medio',
      source: 'local',
    },
  ],
};
