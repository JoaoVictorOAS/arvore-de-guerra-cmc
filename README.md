# Árvore de Guerra — Técnico Legislativo (Câmara Municipal de Cuiabá)

Plataforma gamificada de preparação ativa para o concurso de **Técnico Legislativo da Câmara Municipal de Cuiabá (MT)**, inspirada no visual vibrante de ilhas flutuantes (*Dragon City / cartoon gamificado*).

## Principais Recursos

- **Prioridade 3 — Arquitetura Web Modular, Contas & Social:**
  - App em **React + TypeScript + Vite** servido por **Express** (`server.js`).
  - Login nativo com **Google (Firebase Auth)** e sincronização em nuvem no **Cloud Firestore** (sem cobrança, Starter Tier gratuito).
  - **Alianças & Comparação de Árvores:** crie convites com link (`?invite=CODE`), entre na aliança de amigos e compare **XP, taxa de acerto global/por ramo e progresso folha por folha** lado a lado.
  - **Caderno de Erros automático** com anotações pessoais editáveis e marcação de superado.
  - **Exportação e Importação JSON** (compatível inclusive com backups do protótipo antigo `arvore_guerra_cuiaba_v2`).
- **Prioridade 1 — Edital Verticalizado 100% Auditado + Ciclo 40/20:**
  - Todas as 4 grandes áreas (49 folhas) fiéis ao Edital Verticalizado oficial (PDF).
  - **Informática dispensada por padrão** (mantendo a **LGPD — Lei nº 13.709/2018** visível como revisão recomendada), com botão rápido para alternar visualização.
  - **Ciclo Semanal Fase 1 e Fase 2** com cronômetro integrado **40 min Teoria + 20 min Questões**, aviso sonoro, histórico de sessões e **Pergaminhos de Teoria** (pontos-chave, mnemônicos e pegadinhas de prova).
- **Prioridade 2 — Banco Offline + Geração Infinita:**
  - **180 questões inéditas e comentadas offline** cobrindo todas as 49 folhas (66 Específicos, 35 Legislação Municipal, 47 Básicos/RLM/LGPD/Informática, 32 Gerais de MT/Ética/Relações Interpessoais).
  - **Integração opcional com Gemini** (chave informada pelo usuário apenas na memória da sessão) para gerar ainda mais questões inéditas na Arena.
- **Prioridade 4 — Visual Cartoon Gamificado (Dragon City):**
  - Céu com nuvens animadas, banner de ilhas flutuantes, mascotes selecionáveis (Dragão Esmeralda, Draco Dourado, Coruja Safira, Fênix Rubi e Sábio Cristal), botões 3D glossy, XP, combos com multiplicador, patentes e celebração com confetes.

## Ciclo Semanal (1h líquida/dia — 7h/semana)

- **Fase 1:** Seg/Qui (Conhecimentos Específicos) • Ter/Sáb (Legislação Municipal: LOM, Res. 08/2016, LC 93/2003, LC 235/2011 + LC 609/2026) • Qua (Português) • Sex (Raciocínio Lógico) • Dom (Revisão SRS + Caderno de Erros + LGPD).
- **Fase 2:** inclui História/Geografia de Mato Grosso, Ética, Filosofia e Relações Interpessoais na rotação semanal.

## Desenvolvimento Local

```bash
npm install
npm run build
npm start
```

O servidor inicia em `http://localhost:8080`.
