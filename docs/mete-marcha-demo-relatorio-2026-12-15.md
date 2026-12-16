# Relatório — Demonstração visual do Mete Marcha na CARTADA Page (15/12/2026)

Escopo: somente o repositório `cartada-page`, branch `feat/mete-marcha-demo`.
O repositório do app Mete Marcha não foi alterado por esta sessão (apenas leitura
e cópia dos ícones oficiais do launcher). Sem commit, sem deploy, sem segredos.

## Feito

- **Hierarquia do card** (`Projects.tsx`, `content.ts`): ícone oficial do Mete
  Marcha ao lado do título, selo **PRO** dourado fosco discreto, âncora própria
  `#mete-marcha` no `<article>` (com `scroll-margin-top` para o header fixo) e
  link **Mete Marcha** no rodapé. Descrição reescrita nomeando treino offline,
  gráfico de evolução, conquistas, squad, IA e Pro; chips visíveis de recursos
  abaixo do resumo. Link de privacidade do app virou link discreto de texto
  (saiu dos botões principais).
- **Download honesto**: botão continua desabilitado **“Baixar para Android ·
  EM BREVE”**. A troca está pronta em `src/lib/meteMarchaRelease.ts`
  (`VITE_METE_MARCHA_DOWNLOAD_URL` ou `METE_MARCHA_DOWNLOAD_FALLBACK`); nenhuma
  URL de loja foi inventada.
- **Nova narrativa do preview** (6 cenas, autoplay de 6,5 s, pausa explícita
  com texto “Pausar/Retomar” fora da moldura, legenda de benefício por cena):
  1. **Treino** — salva série, inicia descanso, “Pular” duplicado removido
     (só o do banner), referência de último treino sempre visível.
  2. **Ouro** — medalha de ouro desenhada desbloqueando (brilho contido, sem
     confete), contagem 2 → 3 de 13, limiares reais do supino (60/100/140 kg).
  3. **Gráfico** — carga máx., 1RM estimado, média móvel (3 sessões) e PR num
     único SVG (um traço por série) + volume semanal em barras como segunda
     leitura.
  4. **IA** — card rotulado “IA · EXEMPLO” com evidência (mesma carga ×3),
     botões “Anotar meta”/“Dispensar” funcionais na demo, disclaimer
     “não é diagnóstico médico nem resultado garantido” e leitura local de
     fadiga como segundo card.
  5. **Squad** — feed 24h fictício com reações alternáveis, semana do squad
     (sessões concluídas), avatares fictícios, selo Pro dourado em quem tem Pro
     e vitrine opt-in com moldura dourada (“3/13 · 4 sem”, sem peso, medidas
     ou datas).
  6. **Concluído** — volume acima da sessão anterior (+90 kg · +6,3% nos dados
     iniciais) e faixa da conquista de ouro recém-desbloqueada.
- **Conquistas**: medalhas bronze/prata/ouro desenhadas em SVG com as cores
  dessaturadas do app; estados desbloqueada / em progresso / bloqueada com
  texto (não só cor); **um único número para o protagonista: 3/13** em todas
  as cenas posteriores ao desbloqueio.
- **Correções**: barra de status Android mantida (sem estilo iPhone), vazio de
  Concluído preenchido, dourado restrito a Pro/ouro, vermelho restrito a
  ação/descanso.
- **Acessibilidade/motion**: autoplay só com o card visível e a aba ativa
  (IntersectionObserver + visibilitychange já existentes), `prefers-reduced-motion`
  começa pausado, abas com `role=tablist/tab/tabpanel`, setas/Home/End e
  teclas 1–6 por teclado, foco visível 2px, alvos de toque ≥36px (abas) e
  pausa de 40px.

## Provado (evidências em `docs/provas-mete-marcha-2026-12-15/`)

- `npm run build` (`tsc -b && vite build`) verde. O projeto **não tem** script
  de lint nem suíte de testes automatizados — nada disso foi inventado.
- Capturas desktop (1440px) e mobile (360×800 e 390×844) das 6 cenas +
  cartão completo: `desktop-{treino,ouro,grafico,ia,squad,concluido}.png`,
  `mobile360-*.png`, `mobile390-*.png`, `desktop-card-full.png`.
- Sem overflow horizontal nos três tamanhos (`scrollWidth == innerWidth` nas
  18 capturas); abas com 36px de altura e pausa com 40px em 360/390px.
- Teclado: foco na aba ativa + `ArrowRight` avança (e volta de “Concluído”
  para “Treino” no wrap), conferido via Playwright nos três tamanhos.
- `prefers-reduced-motion: reduce`: simulação abre pausada (“Retomar”,
  `aria-pressed=true`).
- Vídeo curto `autoplay-pausa.webm`: legenda troca de cena sozinha após
  ~6,8 s e congela após tocar em “Pausar”.
- Rodapé: link “Mete Marcha” presente e leva ao card (topo a 115px, sob o
  header fixo); download desabilitado com o texto “EM BREVE”.

## Pendente / limites honestos

- **Download**: continua EM BREVE até existir URL pública real (variável já
  pronta; ver `meteMarchaRelease.ts`). Nada publicado em loja.
- **Pro comercial**: os gates do Pro no app estão desligados por padrão e os
  limites são provisórios (ver `pro_gates.dart` do app). O card mostra o selo
  e a vitrine Pro como recursos do produto, **sem** prometer compra disponível,
  preço ou ativação imediata.
- **Ranking/pódio**: o app explicitamente não tem ranking punitivo. Na demo, a
  “semana do squad” é leitura fictícia de sessões concluídas, rotulada como
  demonstração — não é um recurso prometido do app. Feed 24h, reações e
  vitrine opt-in são recursos reais.
- **Média móvel**: o app tem linha de média no comparativo por exercício; a
  demo desenha a média móvel de 3 sessões como leitura visual. Os fatos do
  acordeão descrevem o recurso sem prometer além.
- **IA**: insight da demo é fictício e rotulado. No app, insights/fadiga/platô
  são leituras locais do progresso e a geração por IA é sob solicitação, com
  cota — o acordeão do card diz exatamente isso.
- **Commit/deploy**: alterações na branch `feat/mete-marcha-demo`, integradas
  ao `main` para deploy na Vercel. Capturas e vídeo ficaram como evidência
  local (não versionados) em `docs/provas-mete-marcha-2026-12-15/` (2,7 MB).
