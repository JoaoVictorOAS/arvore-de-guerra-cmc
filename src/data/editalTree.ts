import type { EditalNode } from '../types';

export const SKILL_TREE: EditalNode = {
  id: 'root',
  title: 'Câmara Municipal de Cuiabá',
  subtitle: 'Edital Verticalizado completo de Técnico Legislativo — navegação livre entre as 4 Ilhas do Conhecimento.',
  icon: '🏰',
  children: [
    // =========================================================================
    // RAMO 1 — CONHECIMENTOS ESPECÍFICOS (FASE 1 — SEG / QUI)
    // =========================================================================
    {
      id: 'b-especificos',
      title: 'Conhecimentos Específicos',
      islandName: 'Ilha da Justiça',
      subtitle: 'Itens 1 a 13 do Edital: Direito Administrativo, Constitucional, Legislativo, Redação Oficial, Arquivologia e Contabilidade Pública.',
      icon: '⚖️',
      phase: 'fase1',
      islandColor: '#3b82f6',
      islandEdge: '#1d4ed8',
      children: [
        {
          id: 't-1-1',
          title: '1.1 Estado, Governo e Administração Pública',
          editalRef: 'Específicos • Item 1',
          phase: 'fase1',
          children: [
            {
              id: 'l-1-1-1',
              title: 'Conceitos, Elementos e Organização',
              editalRef: 'Específicos 1',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Distingue Estado (ente soberano), Governo (direção política transitória) e Administração Pública (execução técnica permanente).',
                keyPoints: [
                  'Elementos do Estado: Povo + Território + Governo Soberano.',
                  'Sentido objetivo/material/funcional: a atividade administrativa em si.',
                  'Sentido subjetivo/formal/orgânico: órgãos, entidades e agentes que executam a atividade.',
                  'Governo atua com função política e discricionária; Administração executa políticas públicas com impessoalidade.',
                ],
                mnemonic: 'Po-Te-Go (Povo, Território, Governo Soberano)',
                examTrap: 'Não confunda "povo" (vínculo jurídico-político) com "população" (critério demográfico/estatístico).',
              },
            },
            {
              id: 'l-1-1-2',
              title: 'Princípios da Administração Pública (LIMPE e Implícitos)',
              editalRef: 'Específicos 1 e 3',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Princípios expressos no art. 37 da CF/88 e princípios implícitos cobrados em praticamente todas as provas de Técnico Legislativo.',
                keyPoints: [
                  'Legalidade: a Administração só faz o que a lei autoriza ou determina.',
                  'Impessoalidade: finalidade pública, isonomia e vedação à promoção pessoal.',
                  'Moralidade: boa-fé, probidade e ética (distinta da moral comum).',
                  'Publicidade: transparência e eficácia externa dos atos (sigilo só quando essencial à segurança ou intimidade).',
                  'Eficiência (EC 19/1998): celeridade, economia e rendimento funcional.',
                  'Implícitos: Supremacia e Indisponibilidade do Interesse Público, Autotutela (Súmulas 346 e 473/STF), Continuidade, Razoabilidade, Proporcionalidade e Motivação.',
                ],
                mnemonic: 'LIMPE (Legalidade, Impessoalidade, Moralidade, Publicidade, Eficiência)',
                examTrap: 'A Eficiência não estava na redação original da CF/88 — foi incluída pela EC nº 19/1998.',
              },
            },
          ],
        },
        {
          id: 't-1-2',
          title: '1.2 Organização Administrativa e Agentes',
          editalRef: 'Específicos • Item 2',
          phase: 'fase1',
          children: [
            {
              id: 'l-1-2-1',
              title: 'Administração Direta e Indireta',
              editalRef: 'Específicos 2',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Formas de prestação do serviço público por desconcentração (órgãos) e descentralização (entidades).',
                keyPoints: [
                  'Desconcentração: criação de órgãos internos na mesma pessoa jurídica (há hierarquia).',
                  'Descentralização: transferência para outra pessoa jurídica (há tutela/controle finalístico, sem hierarquia).',
                  'Autarquias: criadas por lei específica, direito público, patrimônio próprio.',
                  'Fundações Públicas: direito público (criadas por lei) ou privado (autorizadas por lei).',
                  'Empresas Públicas (capital 100% público, qualquer forma) e Sociedades de Economia Mista (capital misto, obrigatoriamente S/A).',
                ],
                mnemonic: 'Co-Órgão (desCOncentração cria Órgãos) / Ce-Entidade (desCEntralização cria Entidades)',
                examTrap: 'Não existe hierarquia entre a Administração Direta e a Indireta — apenas vinculação e controle finalístico (supervisão ministerial/tutela).',
              },
            },
            {
              id: 'l-1-2-2',
              title: 'Órgãos e Agentes Públicos',
              editalRef: 'Específicos 2',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Classificação dos órgãos públicos (independentes, autônomos, superiores e subalternos) e das espécies de agentes públicos.',
                keyPoints: [
                  'Órgãos não têm personalidade jurídica própria (Teoria do Órgão — imputação volitiva).',
                  'Cargo público: vínculo estatutário (efetivo ou em comissão).',
                  'Emprego público: vínculo contratual (CLT), típico de EP e SEM.',
                  'Função pública: conjunto de atribuições temporárias ou de confiança sem cargo exclusivo.',
                  'Agentes políticos, servidores públicos, militares e particulares em colaboração (mesários, jurados).',
                ],
                mnemonic: 'Câmara = Órgão Independente (sem subordinação hierárquica).',
                examTrap: 'Cuidado: função de confiança é exclusiva de servidores ocupantes de cargo efetivo; cargo em comissão é de livre nomeação e exoneração.',
              },
            },
          ],
        },
        {
          id: 't-1-3',
          title: '1.3 Noções de Direito Administrativo',
          editalRef: 'Específicos • Item 3',
          phase: 'fase1',
          children: [
            {
              id: 'l-1-3-1',
              title: 'Poderes Administrativos',
              editalRef: 'Específicos 3',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Instrumentos conferidos à Administração para cumprir o interesse público (poderes-deveres irrenunciáveis).',
                keyPoints: [
                  'Vinculado vs Discricionário: grau de liberdade na lei (conveniência e oportunidade).',
                  'Hierárquico: ordenar, fiscalizar, delegar e avocar (não se confunde com disciplinar).',
                  'Disciplinar: punir servidores e particulares com vínculo específico com a Administração.',
                  'Regulamentar: decretos/regulamentos para fiel execução da lei (não pode inovar).',
                  'Polícia: restringir liberdades individuais em prol da coletividade (atributos: discricionariedade, autoexecutoriedade, coercibilidade).',
                ],
                mnemonic: 'DAC (Discricionariedade, Autoexecutoriedade, Coercibilidade) no Poder de Polícia.',
                examTrap: 'Abuso de poder divide-se em excesso de poder (vício de competência) e desvio de poder (vício de finalidade).',
              },
            },
            {
              id: 'l-1-3-2',
              title: 'Atos Administrativos (Conceito, Requisitos, Atributos e Espécies)',
              editalRef: 'Específicos 3',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Manifestação unilateral de vontade da Administração Pública, sob regime de direito público.',
                keyPoints: [
                  'Requisitos/Elementos: Competência, Finalidade, Forma (sempre vinculados) + Motivo e Objeto (podem ser discricionários).',
                  'Atributos: Presunção de legitimidade/veracidade, Imperatividade, Autoexecutoriedade e Tipicidade.',
                  'Espécies: Normativos, Ordinatórios, Negociais, Enunciativos e Punitivos.',
                  'Extinção: Anulação (ilegalidade, ex tunc), Revogação (mérito, ex nunc), Cassação, Caducidade, Contraposição.',
                ],
                mnemonic: 'CO-FI-FO-M-OB (requisitos) e P-A-T-I (atributos).',
                examTrap: 'Atos vinculados e atos já exauridos não podem ser revogados — e o Judiciário nunca revoga atos administrativos, apenas anula por ilegalidade.',
              },
            },
          ],
        },
        {
          id: 't-1-4',
          title: '1.4 Controle e Responsabilidade Civil',
          editalRef: 'Específicos • Item 4',
          phase: 'fase1',
          children: [
            {
              id: 'l-1-4-1',
              title: 'Controle Administrativo, Legislativo e Judicial',
              editalRef: 'Específicos 4',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Mecanismos de fiscalização interna e externa sobre atos administrativos e contas públicas.',
                keyPoints: [
                  'Controle Administrativo (interno): autotutela — anula por ilegalidade ou revoga por mérito.',
                  'Controle Legislativo (externo): controle político e financeiro/contábil (Câmara auxiliada pelo Tribunal de Contas).',
                  'Controle Judicial (externo): apenas legalidade/legitimidade, mediante provocação (nunca adentra o mérito).',
                  'Momento: prévio (preventivo), concomitante ou posterior (corretivo).',
                ],
                mnemonic: 'ADM = Mérito + Legalidade | JUD = Só Legalidade.',
                examTrap: 'O Tribunal de Contas é órgão técnico auxiliar do Poder Legislativo, não integra o Poder Judiciário.',
              },
            },
            {
              id: 'l-1-4-2',
              title: 'Responsabilidade Civil da Administração Pública',
              editalRef: 'Específicos 4',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Dever estatal de indenizar danos causados por seus agentes a terceiros (art. 37, §6º da CF/88).',
                keyPoints: [
                  'Teoria do Risco Administrativo: responsabilidade objetiva do Estado (independe de dolo ou culpa).',
                  'Excludentes totais: caso fortuito/força maior, culpa exclusiva da vítima, fato exclusivo de terceiro.',
                  'Ação regressiva contra o agente: responsabilidade subjetiva (exige dolo ou culpa).',
                  'Em regra, omissão estatal específica gera objetiva e omissão genérica discute-se como subjetiva.',
                ],
                mnemonic: 'Estado = Objetiva | Agente (regresso) = Subjetiva.',
                examTrap: 'O Brasil NÃO adota a Teoria do Risco Integral como regra geral — ela só vale em exceções constitucionais (dano nuclear, terrorismo em aeronaves).',
              },
            },
          ],
        },
        {
          id: 't-1-5',
          title: '1.5 Direito Constitucional',
          editalRef: 'Específicos • Item 5',
          phase: 'fase1',
          children: [
            {
              id: 'l-1-5-1',
              title: 'Direitos e Garantias Fundamentais e Cidadania',
              editalRef: 'Específicos 5',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Direitos e deveres individuais e coletivos (art. 5º), direitos sociais (arts. 6º a 11) e cidadania.',
                keyPoints: [
                  'Características: historicidade, universalidade, imprescritibilidade, inalienabilidade e relatividade.',
                  'Remédios constitucionais: Habeas Corpus, Habeas Data, Mandado de Segurança, Mandado de Injunção e Ação Popular.',
                  'Direitos sociais (art. 6º): educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência, maternidade/infância e assistência.',
                  'Ação Popular: proposta apenas por cidadão (título de eleitor em dia).',
                ],
                mnemonic: 'Casa é asilo inviolável: flagrante, desastre, socorro ou ordem judicial (dia).',
                examTrap: 'Durante a noite, NÃO se entra em casa sem consentimento nem mesmo com ordem judicial!',
              },
            },
            {
              id: 'l-1-5-2',
              title: 'Administração Pública (Arts. 37 a 41 da CF)',
              editalRef: 'Específicos 5',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Regras constitucionais essenciais para concurso público, acumulação de cargos, estabilidade e teto remuneratório.',
                keyPoints: [
                  'Validade do concurso: até 2 anos, prorrogável uma única vez por igual período.',
                  'Acumulação remunerada (vedada em regra): 2 professor | 1 professor + 1 técnico/científico | 2 saúde (profissões regulamentadas) — sempre com compatibilidade de horários.',
                  'Estabilidade (art. 41): após 3 anos de efetivo exercício + avaliação especial de desempenho.',
                  'Perda do cargo estável: sentença judicial transitada em julgado, PAD com ampla defesa, avaliação periódica ou excesso de despesa com pessoal (art. 169).',
                ],
                mnemonic: '2 Prof | 1 Prof + 1 Téc | 2 Saúde.',
                examTrap: 'O prazo do estágio probatório/estabilidade constitucional é de 3 ANOS (EC 19/98), e não 2 anos.',
              },
            },
          ],
        },
        {
          id: 't-1-6',
          title: '1.6 Poder Legislativo Municipal',
          editalRef: 'Específicos • Item 6',
          phase: 'fase1',
          children: [
            {
              id: 'l-1-6-1',
              title: 'Câmara Municipal, Mesa Diretora e Plenário',
              editalRef: 'Específicos 6',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Organização política e administrativa da Câmara Municipal de Cuiabá.',
                keyPoints: [
                  'Funções típicas: legislar e fiscalizar (externamente, com auxílio do TCE).',
                  'Funções atípicas: administrar (gestão interna) e julgar (ex.: Prefeito por infração político-administrativa).',
                  'Mesa Diretora: direção dos trabalhos legislativos e serviços administrativos.',
                  'Plenário: órgão máximo e soberano de deliberação da Câmara.',
                ],
                mnemonic: 'Típicas: Legislar + Fiscalizar | Atípicas: Administrar + Julgar.',
                examTrap: 'O Município não possui Poder Judiciário próprio.',
              },
            },
            {
              id: 'l-1-6-2',
              title: 'Comissões Permanentes e Temporárias',
              editalRef: 'Específicos 6',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Órgãos colegiados técnicos de estudo, parecer e investigação parlamentar.',
                keyPoints: [
                  'Permanentes: subsistem nas legislaturas (ex.: CCJ, Finanças e Orçamento).',
                  'Temporárias: criadas para fim específico e prazo determinado (Especiais, de Inquérito/CPI e de Representação).',
                  'CPI municipal: fato determinado + prazo certo + requerimento de 1/3 dos vereadores; tem poderes de investigação próprios das autoridades judiciais (mas não decreta prisão nem interceptação telefônica).',
                  'Composição observa, tanto quanto possível, a representação proporcional dos partidos.',
                ],
                mnemonic: 'CPI = 1/3 + Fato Determinado + Prazo Certo.',
                examTrap: 'CPI não pode decretar busca e apreensão domiciliar, interceptação telefônica nem prisão cautelar (salvo flagrante).',
              },
            },
          ],
        },
        {
          id: 't-1-7',
          title: '1.7 Processo e Técnica Legislativa',
          editalRef: 'Específicos • Item 7',
          phase: 'fase1',
          children: [
            {
              id: 'l-1-7-1',
              title: 'Processo Legislativo e Espécies Normativas',
              editalRef: 'Específicos 7',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Etapas de elaboração das normas municipais (iniciativa, discussão, votação, sanção/veto, promulgação e publicação).',
                keyPoints: [
                  'Espécies normativas municipais: Emenda à LOM, Lei Complementar, Lei Ordinária, Decreto Legislativo e Resolução.',
                  'Lei Complementar exige maioria absoluta; Lei Ordinária exige maioria simples (presente maioria absoluta).',
                  'Sanção: expressa ou tácita (silêncio do Prefeito por 15 dias úteis).',
                  'Veto: jurídico (inconstitucionalidade) ou político (interesse público) — apreciado pela Câmara.',
                ],
                mnemonic: 'Emenda LOM (2/3, 2 turnos, 10 dias) | LC (Maioria Absoluta) | LO (Maioria Simples).',
                examTrap: 'Decreto Legislativo e Resolução NÃO são submetidos à sanção ou veto do Prefeito.',
              },
            },
            {
              id: 'l-1-7-2',
              title: 'Técnica Legislativa (LC 95/1998)',
              editalRef: 'Específicos 7',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Regras de redação, articulação e alteração de leis e atos normativos.',
                keyPoints: [
                  'Artigo (unidade básica): ordinal até o 9º ("Art. 1º") e cardinal a partir do 10 ("Art. 10.").',
                  'Desdobramento: parágrafos (§), incisos (algarismos romanos: I, II), alíneas (letras minúsculas: a, b), itens (algarismos arábicos: 1, 2).',
                  'Estrutura da lei: Parte Preliminar (epígrafe, ementa, preâmbulo), Parte Normativa e Parte Final (vigência e revogação).',
                  'Vedação à cláusula de revogação genérica ("revogam-se as disposições em contrário").',
                ],
                mnemonic: 'Art. → § (Parágrafo) → I (Inciso) → a (Alínea) → 1 (Item).',
                examTrap: 'Até o artigo 9º é ordinal sem ponto após o º; do 10 em diante é cardinal seguido de ponto ("Art. 10.").',
              },
            },
          ],
        },
        {
          id: 't-1-8',
          title: '1.8 Redação Oficial',
          editalRef: 'Específicos • Itens 8 e 13',
          phase: 'fase1',
          children: [
            {
              id: 'l-1-8-1',
              title: 'Atributos, Padrão Ofício e Comunicações Oficiais',
              editalRef: 'Específicos 8 e 13',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Padrão de redação do serviço público (Manual de Redação da Presidência da República) e documentos legislativos.',
                keyPoints: [
                  'Atributos: clareza, precisão, objetividade, concisão, coesão, coerência, impessoalidade, formalidade e padronização.',
                  'Fechos oficiais: "Respeitosamente," (autoridade superior) e "Atenciosamente," (mesma hierarquia ou inferior).',
                  'Padrão Ofício unificou ofício, aviso e memorando em formato único.',
                  'Pronomes de tratamento: Vossa Excelência (abreviatura V. Exa.) para vereadores, prefeito, juízes; concordância sempre na 3ª pessoa.',
                ],
                mnemonic: 'ACOP: Atenciosamente (mesmo/inferior) | Respeitosamente (superior).',
                examTrap: 'Com "Vossa Excelência", o verbo e o possessivo ficam na 3ª pessoa ("Vossa Excelência enviou seu parecer", nunca "vosso").',
              },
            },
            {
              id: 'l-1-8-2',
              title: 'Atas, Requerimentos, Sinopses e Relatórios',
              editalRef: 'Específicos 8 e 13',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Instrumentos formais do cotidiano administrativo e parlamentar da Câmara.',
                keyPoints: [
                  'Ata: registro fiel e sequencial de reuniões/sessões, sem rasuras nem espaços em branco (erros corrigidos com "digo" ou ressalva final).',
                  'Requerimento: petição escrita solicitando providência, informação ou direito.',
                  'Sinopse: síntese resumida e ordenada de documento, projeto ou tramitação.',
                  'Relatório: exposição técnica detalhada de atividades, resultados e recomendações.',
                ],
                mnemonic: 'Ata não tem rasura nem parágrafo aberto — usa-se "digo" na hora ou "em tempo" ao final.',
                examTrap: 'Não confunda "ata" (registro de fatos ocorridos) com "pauta" (lista prévia de assuntos a tratar).',
              },
            },
          ],
        },
        {
          id: 't-1-9',
          title: '1.9 Arquivologia',
          editalRef: 'Específicos • Item 9',
          phase: 'fase1',
          children: [
            {
              id: 'l-1-9-1',
              title: 'Protocolo, Classificação e Teoria das Três Idades',
              editalRef: 'Específicos 9',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Rotinas de entrada/tramitação de documentos e classificação por ciclo vital.',
                keyPoints: [
                  'Atividades de protocolo: recebimento, registro, autuação, classificação, expedição/distribuição e controle de tramitação.',
                  '1ª idade (Corrente): uso frequente, perto do órgão produtor (valor primário).',
                  '2ª idade (Intermediário): uso eventual, aguarda eliminação ou recolhimento (tabela de temporalidade).',
                  '3ª idade (Permanente): valor histórico/probatório (valor secundário) — nunca é eliminado.',
                ],
                mnemonic: 'Transferência (1ª → 2ª) | Recolhimento (→ 3ª Permanente).',
                examTrap: 'Documento de arquivo permanente NUNCA pode ser eliminado, mesmo após digitalização.',
              },
            },
            {
              id: 'l-1-9-2',
              title: 'Métodos de Arquivamento, Guarda e Conservação',
              editalRef: 'Específicos 9',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Métodos básicos/padronizados e medidas de preservação preventiva.',
                keyPoints: [
                  'Métodos básicos: Alfabético (direto), Geográfico (direto), Numérico (indireto) e Ideográfico/por assunto.',
                  'No método alfabético, nomes de pessoas são ordenados pelo último sobrenome (exceto sobrenomes compostos, títulos e "Filho/Neto/Júnior").',
                  'Conservação: controle de temperatura, umidade, luminosidade (UV), ventilação e combate a pragas.',
                  'Preservação (macro) x Conservação (prevenção/ambiente) x Restauração (recuperação de danos).',
                ],
                mnemonic: 'Alfabético e Geográfico = Diretos | Numérico = Indireto (exige índice alfabético).',
                examTrap: '"João da Silva Júnior" entra como "SILVA JÚNIOR, João da" — não se separa "Júnior" do sobrenome anterior.',
              },
            },
          ],
        },
        {
          id: 't-1-10',
          title: '1.10 Contabilidade Pública e Orçamento',
          editalRef: 'Específicos • Item 11',
          phase: 'fase1',
          children: [
            {
              id: 'l-1-10-1',
              title: 'Receita e Despesa Pública (Lei 4.320/64)',
              editalRef: 'Específicos 11',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Classificações e estágios da receita e despesa orçamentária.',
                keyPoints: [
                  'Receitas Correntes (tributos, transferências) e de Capital (operações de crédito, alienação de bens).',
                  'Estágios da Receita: Previsão → Lançamento → Arrecadação → Recolhimento.',
                  'Estágios da Despesa: Fixação → Empenho → Liquidação → Pagamento.',
                  'Regime orçamentário (art. 35, Lei 4.320/64): Caixa para Receita; Competência para Despesa.',
                ],
                mnemonic: 'PLAR (Receita) | ELP (Despesa: Empenho, Liquidação, Pagamento).',
                examTrap: 'É vedada a realização de despesa sem prévio empenho (art. 60 da Lei 4.320/64).',
              },
            },
            {
              id: 'l-1-10-2',
              title: 'Orçamento Público (PPA, LDO e LOA)',
              editalRef: 'Específicos 11',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Instrumentos de planejamento orçamentário previstos no art. 165 da Constituição Federal.',
                keyPoints: [
                  'PPA (4 anos): diretrizes, objetivos e metas de médio prazo (despesas de capital e duração continuada).',
                  'LDO (anual): metas e prioridades, orienta elaboração da LOA e dispõe sobre alterações tributárias.',
                  'LOA (anual): estima a receita e fixa a despesa (orçamento fiscal, seguridade social e investimento das estatais).',
                  'Princípios: unidade, universalidade, anualidade, exclusividade e não afetação de impostos.',
                ],
                mnemonic: 'PPA (DOM) | LDO (Metas/Prioridades) | LOA (Estima Receita, Fixa Despesa).',
                examTrap: 'O PPA entra em vigor no 2º ano do mandato do chefe do Executivo e vai até o final do 1º ano do mandato seguinte.',
              },
            },
          ],
        },
        {
          id: 't-1-11',
          title: '1.11 Rotinas e Segurança do Trabalho',
          editalRef: 'Específicos • Itens 10 e 12',
          phase: 'fase1',
          children: [
            {
              id: 'l-1-11-1',
              title: 'Atendimento ao Público e Recepção',
              editalRef: 'Específicos 10',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Qualidade no atendimento cidadão, ética e relações interpessoais no ambiente público.',
                keyPoints: [
                  'Pilares: cortesia, empatia, escuta ativa, clareza na informação, sigilo e imparcialidade.',
                  'Comunicação não verbal (postura, expressão facial) pesa tanto quanto a fala.',
                  'Gestão de conflitos: manter calma, ouvir sem interromper, focar no problema e não na pessoa.',
                  'Acessibilidade e tratamento prioritário (idosos, gestantes, lactantes, PcD).',
                ],
                mnemonic: 'OUVIR → VALIDAR → RESOLVER → ENCAMINHAR.',
                examTrap: 'Nunca prometa prazos ou resultados que dependam de outra autoridade sem confirmação.',
              },
            },
            {
              id: 'l-1-11-2',
              title: 'Higiene e Segurança do Trabalho',
              editalRef: 'Específicos 12',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Prevenção de acidentes, riscos ocupacionais, ergonomia e equipamentos de proteção.',
                keyPoints: [
                  '5 grupos de riscos: Físicos (verde), Químicos (vermelho), Biológicos (marrom), Ergonômicos (amarelo) e de Acidentes/Mecânicos (azul).',
                  'Hierarquia de controle: eliminação/substituição → EPC (proteção coletiva) → medidas administrativas → EPI (proteção individual).',
                  'EPI é fornecido gratuitamente pelo empregador em perfeito estado de conservação.',
                  'CIPA tem objetivo preventivo; atua junto ao SESMT na redução de acidentes e doenças.',
                ],
                mnemonic: 'Fi-Qui-Bi-Er-Ac (Verde, Vermelho, Marrom, Amarelo, Azul).',
                examTrap: 'EPC (coletivo) sempre tem prioridade sobre EPI (individual).',
              },
            },
          ],
        },
      ],
    },

    // =========================================================================
    // RAMO 2 — LEGISLAÇÃO MUNICIPAL (FASE 1 — TER / SÁB)
    // =========================================================================
    {
      id: 'b-legislacao',
      title: 'Legislação Municipal',
      islandName: 'Ilha das Leis de Cuiabá',
      subtitle: 'Itens 1 a 4 de Legislação: Lei Orgânica, Regimento Interno (Res. 08/2016), LC 93/2003 e LC 235/2011 + LC 609/2026.',
      icon: '📜',
      phase: 'fase1',
      islandColor: '#f59e0b',
      islandEdge: '#b45309',
      children: [
        {
          id: 't-2-1',
          title: '2.1 Lei Orgânica do Município de Cuiabá-MT',
          editalRef: 'Legislação • Item 1',
          phase: 'fase1',
          children: [
            {
              id: 'l-2-1-1',
              title: 'Disposições Gerais, Autonomia e Competências',
              editalRef: 'Legislação 1',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Norma fundamental do Município de Cuiabá, votada e promulgada pela própria Câmara Municipal.',
                keyPoints: [
                  'Emenda à Lei Orgânica: 2 turnos, interstício mínimo de 10 dias, aprovação por 2/3 dos vereadores.',
                  'Promulgação pela Mesa da Câmara (sem sanção ou veto do Prefeito).',
                  'Competência privativa: assuntos de interesse local, tributos municipais, organização dos serviços públicos.',
                  'Competência comum: saúde, educação, meio ambiente, patrimônio histórico e combate à pobreza (com União e Estado).',
                ],
                mnemonic: 'LOM = 2/3 • 2 turnos • 10 dias.',
                examTrap: 'Prefeito NÃO sanciona nem veta proposta de Emenda à Lei Orgânica.',
              },
            },
            {
              id: 'l-2-1-2',
              title: 'Poder Legislativo na Lei Orgânica',
              editalRef: 'Legislação 1',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Atribuições da Câmara, vereadores, fiscalização contábil e relação com o Executivo.',
                keyPoints: [
                  'Legislatura dura 4 anos, dividida em 4 sessões legislativas anuais.',
                  'Vereadores possuem inviolabilidade por opiniões, palavras e votos no exercício do mandato e na circunscrição do Município.',
                  'Fiscalização financeira exercida com o auxílio do Tribunal de Contas do Estado de Mato Grosso (TCE-MT).',
                  'Parecer prévio do TCE-MT sobre contas do Prefeito só deixa de prevalecer por decisão de 2/3 dos membros da Câmara.',
                ],
                mnemonic: 'Parecer do TCE-MT só cai com 2/3 da Câmara.',
                examTrap: 'A inviolabilidade material do vereador é restrita à circunscrição do Município e ao exercício do mandato.',
              },
            },
          ],
        },
        {
          id: 't-2-2',
          title: '2.2 Regimento Interno (Res. nº 08/2016)',
          editalRef: 'Legislação • Item 2',
          phase: 'fase1',
          children: [
            {
              id: 'l-2-2-1',
              title: 'Sessões Legislativas, Mesa Diretora e Lideranças',
              editalRef: 'Legislação 2',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Regras de funcionamento interno da Câmara Municipal de Cuiabá (Resolução nº 08/2016).',
                keyPoints: [
                  'Tipos de sessões: preparatórias, ordinárias, extraordinárias, solenes e especiais.',
                  'Mesa Diretora conduz trabalhos legislativos e serviços administrativos internos.',
                  'Vereadores se organizam em bancadas partidárias e blocos parlamentares com líderes.',
                  'Quórum para abertura e deliberação segue maioria simples, absoluta ou qualificada (2/3) conforme a matéria.',
                ],
                mnemonic: 'Regimento Interno é aprovado por RESOLUÇÃO (sem sanção do Prefeito).',
                examTrap: 'Alterações ao Regimento Interno não passam pelo Prefeito — são promulgadas pela Mesa Diretora.',
              },
            },
            {
              id: 'l-2-2-2',
              title: 'Tramitação de Proposições e Votações',
              editalRef: 'Legislação 2',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Espécies de proposições, leitura, parecer das comissões, regimes de tramitação e votação.',
                keyPoints: [
                  'Proposições: projetos de lei, de emenda à LOM, de decreto legislativo, de resolução, indicações, moções, requerimentos e emendas.',
                  'Votação simbólica (regra geral) e nominal (registrando voto individual quando exigido por quórum qualificado ou requerimento).',
                  'Emendas podem ser supressivas, aglutinativas, substitutivas, modificativas ou aditivas.',
                  'Presidente da Câmara só vota em casos específicos (desempate, eleição da Mesa, quórum de 2/3, matéria que envolva diretamente seu mandato).',
                ],
                mnemonic: 'Simbólica = regra | Nominal = casos especiais e quórum qualificado.',
                examTrap: 'Indicação sugere medida de interesse público ao Executivo; requerimento solicita providência administrativa ou legislativa.',
              },
            },
          ],
        },
        {
          id: 't-2-3',
          title: '2.3 Estatuto dos Servidores (LC nº 93/2003)',
          editalRef: 'Legislação • Item 3',
          phase: 'fase1',
          children: [
            {
              id: 'l-2-3-1',
              title: 'Provimento, Posse, Exercício, Vacância e Estabilidade',
              editalRef: 'Legislação 3',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Ingresso, movimentação e saída do servidor estatutário do Município de Cuiabá.',
                keyPoints: [
                  'Formas de provimento: nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e recondução.',
                  'Posse: investidura no cargo (prazo clássico de 30 dias da publicação). Exercício: efetivo desempenho das atribuições.',
                  'Vacância: exoneração, demissão, promoção, readaptação, aposentadoria, posse em outro cargo inacumulável e falecimento.',
                  'Estabilidade adquirida após 3 anos de efetivo exercício mediante avaliação especial de desempenho.',
                ],
                mnemonic: 'Reintegração (demitido volta) | Reversão (aposentado volta) | Recondução (inabilitado no estágio volta).',
                examTrap: 'Exoneração NÃO é penalidade; demissão É penalidade disciplinar.',
              },
            },
            {
              id: 'l-2-3-2',
              title: 'Direitos, Deveres, Proibições e Regime Disciplinar',
              editalRef: 'Legislação 3',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Vencimentos, vantagens, licenças, penalidades disciplinares e processo administrativo disciplinar (PAD).',
                keyPoints: [
                  'Penalidades clássicas: advertência, suspensão, demissão, cassação de aposentadoria/disponibilidade e destituição de cargo em comissão.',
                  'Sindicância pode resultar em arquivamento, advertência/suspensão breve ou instauração de PAD.',
                  'PAD exige garantia constitucional de ampla defesa e contraditório.',
                  'Acumulação ilícita ou improbidade sujeita o servidor à demissão.',
                ],
                mnemonic: 'Advertência < Suspensão < Demissão.',
                examTrap: 'O servidor responde nas esferas civil, penal e administrativa — que são independentes entre si (salvo absolvição criminal por inexistência do fato ou negativa de autoria).',
              },
            },
          ],
        },
        {
          id: 't-2-4',
          title: '2.4 Plano de Cargos (LC 235/2011 e LC 609/2026)',
          editalRef: 'Legislação • Item 4',
          phase: 'fase1',
          children: [
            {
              id: 'l-2-4-1',
              title: 'Estrutura de Carreiras, Vencimentos e LC 609/2026',
              editalRef: 'Legislação 4',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Organização funcional, classes, níveis e progressões do quadro de servidores da Câmara Municipal de Cuiabá (atualizado pela LC 609/2026).',
                keyPoints: [
                  'Progressão horizontal (níveis/referências) ligada ao tempo de serviço e avaliação de desempenho.',
                  'Progressão vertical (classes) ligada à qualificação/escolaridade e requisitos de carreira.',
                  'A LC nº 609/2026 trouxe atualizações ao PCCV da LC nº 235/2011 — atenção especial a alterações de nomenclatura, jornada, tabelas e requisitos.',
                  'Distinção entre vencimento básico (retribuição pelo cargo) e remuneração (vencimento + vantagens pecuniárias permanentes).',
                ],
                mnemonic: 'Vencimento = básico | Remuneração = básico + vantagens.',
                examTrap: 'Revise sempre a redação compilada da LC 235/2011 com as alterações da LC 609/2026 antes da prova.',
              },
            },
          ],
        },
      ],
    },

    // =========================================================================
    // RAMO 3 — CONHECIMENTOS BÁSICOS (FASE 1 — QUA PT / SEX RLM / INFORMÁTICA DISPENSADA + LGPD)
    // =========================================================================
    {
      id: 'b-basicos',
      title: 'Conhecimentos Básicos',
      islandName: 'Ilha do Sábio',
      subtitle: 'Português (itens 1–7), Raciocínio Lógico (itens 1–7) e Informática dispensada mantendo LGPD opcional.',
      icon: '📚',
      phase: 'fase1',
      islandColor: '#22c55e',
      islandEdge: '#15803d',
      children: [
        {
          id: 't-3-1',
          title: '3.1 Língua Portuguesa',
          editalRef: 'Básicos • Itens 1 a 7',
          phase: 'fase1',
          children: [
            {
              id: 'l-3-1-1',
              title: 'Interpretação, Gêneros Textuais e Condições de Produção',
              editalRef: 'Português 1 e 2',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Compreensão (o que está explícito) vs interpretação (inferência autorizada) e marcas composicionais dos gêneros.',
                keyPoints: [
                  'Compreensão textual: está escrito no texto ("segundo o texto...").',
                  'Interpretação textual: conclui-se do texto ("infere-se, depreende-se...").',
                  'Tipos textuais: narrativo, descritivo, dissertativo (expositivo/argumentativo), injuntivo e dialogal.',
                  'Gêneros: ofício, notícia, editorial, crônica, charge, relatório (função social + suporte).',
                ],
                mnemonic: 'TIPO é estrutura (limitado) | GÊNERO é uso social (infinito).',
                examTrap: 'Cuidado com extrapolação (ir além do texto) e redução (pegar só uma parte como verdade total).',
              },
            },
            {
              id: 'l-3-1-2',
              title: 'Linguagem, Adequação Social e Discurso',
              editalRef: 'Português 3.1, 3.2 e 7',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Variação linguística (social, regional, histórica, situacional), registros formal/informal e discursos direto/indireto.',
                keyPoints: [
                  'Variedades: diatópica (região), diastrática (grupo social), diacrônica (época) e diafásica (situação/registro).',
                  'Discurso direto: reprodução literal com aspas/travessão.',
                  'Discurso indireto: narrador integra a fala com verbo dicendi + conjunção integrante ("disse que...").',
                  'Na passagem do direto ao indireto: presente → pretérito imperfeito; "hoje" → "naquele dia"; "aqui" → "ali".',
                ],
                mnemonic: 'Diatópica = TOpo/lugar | Diacrônica = CRONOS/tempo.',
                examTrap: 'Variedade linguística não é "erro" — trata-se de adequação comunicativa; o concurso exige norma-padrão na redação oficial.',
              },
            },
            {
              id: 'l-3-1-3',
              title: 'Fonética, Prosódia, Ortografia e Morfologia',
              editalRef: 'Português 4.1 e 4.2',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Acentuação, ortografia oficial, formação, classificação e flexão das 10 classes gramaticais.',
                keyPoints: [
                  'Prosódia: posição correta da sílaba tônica (ex.: rúbrica ❌ → rubríca ✅).',
                  'Acentuação: oxítonas (a,e,o,em,ens), paroxítonas (exceto a,e,o,em,ens), proparoxítonas (todas).',
                  'Formação de palavras: derivação (prefixal, sufixal, parassintética, regressiva, imprópria) e composição (justaposição, aglutinação).',
                  'Classes variáveis (substantivo, adjetivo, artigo, numeral, pronome, verbo) e invariáveis (advérbio, preposição, conjunção, interjeição).',
                ],
                mnemonic: 'Parassíntese = prefixo E sufixo simultâneos (entardecer — não existe "entarde" nem "tardecer").',
                examTrap: 'Hífen: iguais separam (micro-ondas), diferentes juntam (autoestrada); vogal + r/s dobra (minissaia, contrarregra).',
              },
            },
            {
              id: 'l-3-1-4',
              title: 'Sintaxe: Concordância, Regência, Crase e Pronomes',
              editalRef: 'Português 4.3',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Tópico campeão de cobrança: concordância verbal/nominal, regência, colocação pronominal, conjunções e tempos verbais.',
                keyPoints: [
                  'Verbo "haver" (existir/tempo decorrido) e "fazer" (tempo/clima) são impessoais → ficam no singular.',
                  'Crase: preposição "a" + artigo "a". Proibida antes de verbo, palavra masculina, pronome de tratamento e palavras repetidas.',
                  'Próclise obrigatória com palavras atrativas (negação, advérbios, pronomes relativos/indefinidos/interrogativos).',
                  'Conjunções subordinativas: causais, concessivas (embora), condicionais (caso), consecutivas (tão... que), finais (para que).',
                ],
                mnemonic: 'Vai A, volta DA = crase HÁ | Vai A, volta DE = crase PRA QUÊ.',
                examTrap: 'Voz passiva sintética concorda com o sujeito paciente: "Protocolaram-se os ofícios" (plural!).',
              },
            },
            {
              id: 'l-3-1-5',
              title: 'Semântica, Textualidade e Pontuação',
              editalRef: 'Português 4.4, 5 e 6',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Relações de sentido (polissemia, paronímia, homonímia, denotação/conotação), coesão/coerência e vírgula.',
                keyPoints: [
                  'Parônimos: parecidos (ratificar x retificar; deferir x diferir; mandato x mandado).',
                  'Homônimos: mesmo som/grafia (sessão x seção x cessão).',
                  'Denotação (sentido literal/dicionário) x Conotação (sentido figurado/poético).',
                  'Vírgula: PROIBIDA entre sujeito e verbo ou entre verbo e complemento direto.',
                ],
                mnemonic: 'Retificar = corrigir | Ratificar = confirmar | Sessão = reunião | Seção = setor | Cessão = ato de ceder.',
                examTrap: 'Oração adjetiva explicativa TEM vírgulas (todos os elementos); restritiva NÃO tem vírgulas (subconjunto).',
              },
            },
          ],
        },
        {
          id: 't-3-2',
          title: '3.2 Raciocínio Lógico e Matemático',
          editalRef: 'Básicos • Itens 1 a 7',
          phase: 'fase1',
          children: [
            {
              id: 'l-3-2-1',
              title: 'Conjuntos e Raciocínio Lógico Numérico',
              editalRef: 'RLM 1 e 2',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Operações com conjuntos (união, interseção, diferença), números reais e sequências numéricas.',
                keyPoints: [
                  'Princípio da Inclusão-Exclusão: n(A ∪ B) = n(A) + n(B) − n(A ∩ B).',
                  'Comece sempre preenchendo o diagrama de Venn pela interseção central.',
                  'PA: termo geral an = a1 + (n−1)·r. PG: an = a1·q^(n−1).',
                  'Sequências de concurso costumam alternar duas séries intercaladas (índices ímpares e pares).',
                ],
                mnemonic: 'Diagrama de Venn: sempre preencha de DENTRO para FORA.',
                examTrap: 'Leia se a questão diz "apenas A" ou "A" (que inclui a interseção).',
              },
            },
            {
              id: 'l-3-2-2',
              title: 'Proposições, Conectivos e Negações',
              editalRef: 'RLM 3',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Conceito de proposição lógica, tabela-verdade dos 5 conectivos e leis de negação.',
                keyPoints: [
                  'NÃO são proposições: frases interrogativas, exclamativas, imperativas, sentenças abertas e paradoxos.',
                  'Tabela-verdade rápida: E (só V se tudo V); OU (só F se tudo F); Se...então (só F na "Vera Fischer": V→F).',
                  'Leis de De Morgan: ~(P ∧ Q) ≡ ~P ∨ ~Q | ~(P ∨ Q) ≡ ~P ∧ ~Q.',
                  'Negação da condicional: ~(P → Q) ≡ P ∧ ~Q.',
                ],
                mnemonic: 'MANÉ para negar Se...Então: MAntém a primeira E NEga a segunda.',
                examTrap: 'A negação de "Se P, então Q" NÃO é outro "Se... então" — ela vira um "E"!',
              },
            },
            {
              id: 'l-3-2-3',
              title: 'Equivalências, Diagramas e Quantificadores',
              editalRef: 'RLM 4, 5 e 6',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Equivalências da condicional, argumentos válidos e negação de Todo/Algum/Nenhum.',
                keyPoints: [
                  'Contrapositiva: P → Q ≡ ~Q → ~P (inverte e nega ambas).',
                  'Disjuntiva (NEYMAR): P → Q ≡ ~P ∨ Q (NEga a primeira OU MAntém a segunda).',
                  'Negação de "TODO A é B": "Algum A NÃO é B" (ou "Pelo menos um / Existe").',
                  'Negação de "NENHUM A é B": "Algum A é B".',
                ],
                mnemonic: 'PEA + N (TODO ↔ Algum não | NENHUM ↔ Algum).',
                examTrap: 'A negação de "Todo servidor é pontual" NÃO é "Nenhum servidor é pontual", mas sim "Algum servidor não é pontual".',
              },
            },
            {
              id: 'l-3-2-4',
              title: 'Problemas de Contagem',
              editalRef: 'RLM 7',
              phase: 'fase1',
              theoryScroll: {
                summary: 'Princípio aditivo (OU) e princípio multiplicativo / PFC (E).',
                keyPoints: [
                  'Conectivo "E" (etapas simultâneas/sucessivas) → multiplica possibilidades.',
                  'Conectivo "OU" (casos mutuamente exclusivos) → soma possibilidades.',
                  'Permutação simples: n! | Com repetição: n! / (a!·b!).',
                  'Arranjo (ordem importa) x Combinação (ordem NÃO importa).',
                ],
                mnemonic: 'E = multiplica (×) | OU = soma (+).',
                examTrap: 'Quando o problema exige "distintos" ou "sem repetição", diminua 1 opção a cada etapa preenchida.',
              },
            },
          ],
        },
        {
          id: 't-3-3',
          title: '3.3 Noções de Informática (Dispensada • LGPD Ativa)',
          editalRef: 'Básicos • Itens 1 a 7',
          phase: 'fase1',
          children: [
            {
              id: 'l-3-3-1',
              title: 'Hardware, SO, Pacotes de Escritório e Redes',
              editalRef: 'Informática 1 a 5',
              phase: 'fase1',
              dispensed: true,
              defaultMastered: true,
              theoryScroll: {
                summary: 'Módulo marcado como dispensado por já ser dominado. Mantido aqui para consulta rápida ou treino livre.',
                keyPoints: [
                  'Windows 10/11 e Linux: gerenciamento de arquivos e permissões.',
                  'Word/Writer, Excel/Calc, PowerPoint/Impress: referências absolutas ($) e atalhos.',
                  'Arquitetura TCP/IP, HTTP/HTTPS (porta 443), DNS, SMTP/IMAP/POP3 e nuvem (IaaS, PaaS, SaaS).',
                ],
              },
            },
            {
              id: 'l-3-3-2',
              title: 'Segurança da Informação (Ameaças e Defesas)',
              editalRef: 'Informática 6',
              phase: 'fase1',
              dispensed: true,
              defaultMastered: true,
              theoryScroll: {
                summary: 'Módulo marcado como dispensado por já ser dominado. Revisão rápida opcional.',
                keyPoints: [
                  'Ransomware (sequestro por criptografia), Phishing (isca/fraude), Engenharia Social (manipulação humana).',
                  'Backup (completo, incremental, diferencial), Firewall (filtro de tráfego), Antivírus e 2FA.',
                ],
              },
            },
            {
              id: 'l-3-3-3',
              title: 'LGPD — Lei nº 13.709/2018',
              editalRef: 'Informática 7',
              phase: 'fase1',
              optionalReview: true,
              theoryScroll: {
                summary: 'Único ponto de Informática mantido ativo para revisão periódica — alta incidência em provas legislativas!',
                keyPoints: [
                  'Dado pessoal: informação relacionada a pessoa natural identificada ou identificável.',
                  'Dado sensível: origem racial/étnica, convicção religiosa, opinião política, filiação sindical, saúde, vida sexual, genético ou biométrico.',
                  'Agentes de tratamento: Controlador (decide) e Operador (executa em nome do controlador) + Encarregado/DPO (canal com titulares e ANPD).',
                  'Princípios-chave: finalidade, adequação, necessidade, livre acesso, qualidade, transparência, segurança, prevenção e não discriminação.',
                ],
                mnemonic: 'CO-OP-EN (Controlador decide | Operador executa | Encarregado comunica).',
                examTrap: 'CPF, e-mail e endereço são dados pessoais COMUNS, não sensíveis!',
              },
            },
          ],
        },
      ],
    },

    // =========================================================================
    // RAMO 4 — CONHECIMENTOS GERAIS (FASE 2)
    // =========================================================================
    {
      id: 'b-gerais',
      title: 'Conhecimentos Gerais',
      islandName: 'Ilha do Pantanal & Cerrado',
      subtitle: 'Fase 2 do Ciclo: História e Geografia de Mato Grosso, Ética, Filosofia e Relações Interpessoais.',
      icon: '🌎',
      phase: 'fase2',
      islandColor: '#0d9488',
      islandEdge: '#0f766e',
      children: [
        {
          id: 't-4-1',
          title: '4.1 História de Mato Grosso',
          editalRef: 'Gerais • Colonial, Imperial e Republicano',
          phase: 'fase2',
          children: [
            {
              id: 'l-4-1-1',
              title: 'Período Colonial e Fundação de Cuiabá',
              editalRef: 'História MT • Colonial 1–4',
              phase: 'fase2',
              theoryScroll: {
                summary: 'Bandeirantismo, ouro do Coxipó, fundação de Cuiabá (1719) e criação da Capitania de Mato Grosso (1748).',
                keyPoints: [
                  'Pascoal Moreira Cabral encontrou ouro no rio Coxipó e fundou o Arraial da Forquilha (1719).',
                  'Miguel Sutil descobriu as Lavras do Sutil (1722), acelerando o povoamento de Cuiabá.',
                  'Capitania de Mato Grosso criada em 1748; 1ª capital foi Vila Bela da Santíssima Trindade (1752), estratégica na fronteira com a Espanha.',
                  'Escravidão indígena inicial e posterior escravidão africana intensa nas minas.',
                ],
                mnemonic: '1719 (Cuiabá) → 1748 (Capitania) → 1752 (Vila Bela).',
                examTrap: 'Cuiabá NÃO foi a primeira capital da Capitania de Mato Grosso — foi Vila Bela da Santíssima Trindade (Cuiabá só virou capital em 1835).',
              },
            },
            {
              id: 'l-4-1-2',
              title: 'Período Imperial, Rusga e Guerra do Paraguai',
              editalRef: 'História MT • Imperial 1–7',
              phase: 'fase2',
              theoryScroll: {
                summary: 'Crise da mineração, revolta nativista da Rusga (1834), quilombos e participação na Guerra da Tríplice Aliança.',
                keyPoints: [
                  'A Rusga (1834): revolta violenta em Cuiabá contra portugueses/bicudos durante o período regencial.',
                  'Quilombo do Quariterê (Tereza de Benguela): maior símbolo de resistência negra no século XVIII/MT.',
                  'Guerra do Paraguai (1864–1870): invasão de Mato Grosso pelo sul; Retirada da Laguna e tomada de Corumbá.',
                  'Após a guerra, navegação pelo rio Paraguai reabriu a economia (pecuária, erva-mate, borracha, poaia).',
                ],
                mnemonic: 'Rusga (1834) = Cuiabanos/Zelos x Portugueses/Bicudos.',
                examTrap: 'A Rusga ocorreu no Período Regencial (Império), e não na Primeira República.',
              },
            },
            {
              id: 'l-4-1-3',
              title: 'Período Republicano e Atualidades',
              editalRef: 'História MT • Republicano 1–7',
              phase: 'fase2',
              theoryScroll: {
                summary: 'Coronelismo, usinas de açúcar, Era Vargas, divisão de MT/MS (1977) e temas contemporâneos.',
                keyPoints: [
                  'Primeira República: forte coronelismo, usinas de açúcar no rio Cuiabá e pecuária extensiva.',
                  'Era Vargas: política da "Marcha para o Oeste" estimulando colonização e integração nacional.',
                  'Divisão do Estado (LC nº 31/1977, efetivada em 1979): criação de Mato Grosso do Sul.',
                  'Atualidades: agronegócio sustentável, infraestrutura logística (ferrovias/BR-163), energia e preservação dos biomas.',
                ],
                mnemonic: '1977 lei da divisão | 1979 instalação de MS.',
                examTrap: 'A divisão do estado foi oficializada no governo Ernesto Geisel (regime militar), não na Nova República.',
              },
            },
          ],
        },
        {
          id: 't-4-2',
          title: '4.2 Geografia de Mato Grosso',
          editalRef: 'Gerais • Itens 1 a 10',
          phase: 'fase2',
          children: [
            {
              id: 'l-4-2-1',
              title: 'Geopolítica, Território e Domínios Naturais',
              editalRef: 'Geografia MT 1–5 e 7',
              phase: 'fase2',
              theoryScroll: {
                summary: 'Posição estratégica no Centro-Oeste, fronteira internacional (Bolívia) e os 3 biomas mato-grossenses.',
                keyPoints: [
                  'Único estado brasileiro com três grandes biomas: Amazônia (norte), Cerrado (centro/leste) e Pantanal (sul/sudoeste).',
                  'Clima predominante: Tropical com duas estações bem definidas (chuvosa e seca).',
                  'Hidrografia: três grandes bacias — Amazônica, do Prata (Paraguai) e Tocantins-Araguaia.',
                  'Formação étnica: povos indígenas, afrodescendentes, portugueses e ondas migratórias do Sul/Sudeste/Nordeste.',
                ],
                mnemonic: '3 Biomas = A-Ce-Pa (Amazônia, Cerrado, Pantanal).',
                examTrap: 'Mato Grosso tem fronteira seca/fluvial com a Bolívia, NÃO com o Paraguai (que faz fronteira com MS).',
              },
            },
            {
              id: 'l-4-2-2',
              title: 'Economia, Fronteira Agrícola e Urbanização',
              editalRef: 'Geografia MT 6 e 8–10',
              phase: 'fase2',
              theoryScroll: {
                summary: 'Expansão agrícola (soja, milho, algodão, pecuária), programas governamentais e rede urbana.',
                keyPoints: [
                  'Mato Grosso lidera a produção nacional de grãos (soja, milho) e possui o maior rebanho bovino do Brasil.',
                  'Eixos rodoviários (BR-163 e BR-364) impulsionaram novas cidades médias (Sorriso, Sinop, Lucas do Rio Verde, Rondonópolis).',
                  'A região metropolitana de Cuiabá/Várzea Grande concentra o setor de serviços e administração estadual.',
                  'Desafios: escoamento logístico, desmatamento/queimadas e infraestrutura urbana.',
                ],
                mnemonic: 'BR-163 (Eixo da Soja) | BR-364 (Integração Leste-Oeste).',
                examTrap: 'Rondonópolis é polo industrial/logístico no sul; Sinop e Sorriso lideram no norte.',
              },
            },
          ],
        },
        {
          id: 't-4-3',
          title: '4.3 Noções de Ética e Filosofia',
          editalRef: 'Gerais • Itens 1 a 8',
          phase: 'fase2',
          children: [
            {
              id: 'l-4-3-1',
              title: 'Fundamentos da Filosofia, Ética e Moral',
              editalRef: 'Ética e Filosofia 1–4',
              phase: 'fase2',
              theoryScroll: {
                summary: 'Distinção entre ética e moral, atitude crítica filosófica e relação com a cultura.',
                keyPoints: [
                  'Moral: conjunto de normas, costumes e hábitos vividos por uma sociedade (prática/concreta/mutável).',
                  'Ética: reflexão crítica e filosófica sobre a moral (teórica/universalizante).',
                  'A consciência crítica questiona dogmas e preconceitos, buscando justificação racional.',
                  'Valores morais dialogam com a cultura, sem cair no vale-tudo do relativismo absoluto.',
                ],
                mnemonic: 'Moral = Prática/Costume | Ética = Reflexão sobre a Moral.',
                examTrap: 'Ética e Moral não são sinônimos estritos em provas de Filosofia!',
              },
            },
            {
              id: 'l-4-3-2',
              title: 'Juízos de Fato/Valor, Cidadania e Liberdade',
              editalRef: 'Ética e Filosofia 5–8',
              phase: 'fase2',
              theoryScroll: {
                summary: 'Diferença entre juízo descritivo e valorativo, racionalismo ético, liberdade e responsabilidade cidadã.',
                keyPoints: [
                  'Juízo de fato (realidade): descreve algo verificável empiricamente ("Chove hoje em Cuiabá").',
                  'Juízo de valor: expressa avaliação moral, estética ou subjetiva ("Esta lei é injusta").',
                  'Liberdade ética implica autonomia e responsabilidade pelas consequências das escolhas.',
                  'Cidadania ativa: equilíbrio entre direitos, deveres e participação democrática.',
                ],
                mnemonic: 'Fato = é/está (descritivo) | Valor = bom/ruim/justo (normativo).',
                examTrap: 'Em Kant, a verdadeira liberdade (autonomia) é agir por dever segundo a lei moral racional, não por impulso.',
              },
            },
          ],
        },
        {
          id: 't-4-4',
          title: '4.4 Relações Interpessoais',
          editalRef: 'Gerais • Itens 1 a 8',
          phase: 'fase2',
          children: [
            {
              id: 'l-4-4-1',
              title: 'Comunicação, Empatia, Escuta e Argumentação',
              editalRef: 'Relações Interpessoais 1–8',
              phase: 'fase2',
              theoryScroll: {
                summary: 'Habilidades socioemocionais exigidas no trabalho em equipe e no atendimento legislativo.',
                keyPoints: [
                  'Empatia: compreender a perspectiva do outro sem perder a objetividade profissional.',
                  'Escuta ativa: prestar atenção plena, fazer perguntas de confirmação e evitar interromper.',
                  'Argumentação flexível: defender ideias com firmeza, respeitando pontos de vista divergentes e buscando consenso.',
                  'Comunicação assertiva: equilibrada (nem passiva, nem agressiva).',
                ],
                mnemonic: 'Assertividade = respeito a si + respeito ao outro.',
                examTrap: 'Empatia NÃO é simpatia nem concordar obrigatoriamente com qualquer pedido do interlocutor.',
              },
            },
          ],
        },
      ],
    },
  ],
};

export const NODE_MAP: Record<string, EditalNode> = {};
export const PARENT_MAP: Record<string, string> = {};
export const BRANCH_OF_NODE: Record<string, string> = {};
export const ALL_LEAVES: EditalNode[] = [];

function indexTree(node: EditalNode, parentId: string | null = null, branchId: string | null = null) {
  NODE_MAP[node.id] = node;
  if (parentId) PARENT_MAP[node.id] = parentId;
  const currentBranch = node.id.startsWith('b-') ? node.id : branchId;
  if (currentBranch) BRANCH_OF_NODE[node.id] = currentBranch;

  if (node.children && node.children.length > 0) {
    node.children.forEach((child) => indexTree(child, node.id, currentBranch));
  } else if (node.id !== 'root') {
    ALL_LEAVES.push(node);
  }
}

indexTree(SKILL_TREE);

export function getPathToNode(nodeId: string): EditalNode[] {
  const path: EditalNode[] = [];
  let curr: string | undefined = nodeId;
  while (curr && NODE_MAP[curr]) {
    path.unshift(NODE_MAP[curr]);
    curr = PARENT_MAP[curr];
  }
  return path;
}

export function getLeavesUnder(nodeId: string, hideDispensedIT = false): EditalNode[] {
  const node = NODE_MAP[nodeId];
  if (!node) return [];
  if (!node.children || node.children.length === 0) {
    if (hideDispensedIT && node.dispensed) return [];
    return [node];
  }
  return node.children.flatMap((child) => getLeavesUnder(child.id, hideDispensedIT));
}
