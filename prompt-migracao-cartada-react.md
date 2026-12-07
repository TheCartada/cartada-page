# Prompt revisado — Migração da landing CARTADA para React + TypeScript + Vite

> Fonte: análise do arquivo `CARTADA___Sistemas_e_Tecnologia.html` (legacy.html) em 06/12/2026.
> Uso: colar no OpenCode, na raiz da pasta do projeto, com o `legacy.html` presente.
> Atualizado 06/12/2026: domínio mantido por ora por decisão do usuário; taste-skill NÃO instalada, não exigir.

---

Você vai migrar a landing page institucional da CARTADA a partir do arquivo legacy.html (na raiz desta pasta, manter como referência em docs/legacy/, não apagar) para React + TypeScript com Vite.

## SETUP

Node 20+, npm, Vite + React + TypeScript (react-ts). Antes de escrever código, use as skills já instaladas no projeto, em `.agents/skills/`: impeccable, frontend-design e web-animation-framer-motion. NÃO exija taste-skill — ela não está instalada (só existem essas 3 pastas em `.agents/skills/`) e não deve travar a migração. Use modo de refinamento, nunca redesign completo.

## DOMÍNIO / E-MAIL — DECISÃO DO USUÁRIO (06/12/2026)

Manter por ora o `CONTACT_EMAIL` como está: `contato@thecartada.com.br`. É provisório, até mudarmos de domínio. Não trocar por outro e-mail por conta própria e não bloquear a migração por isso. Centralizar o e-mail em um único lugar (`src/data/content.ts`, lendo `VITE_CONTACT_EMAIL` quando existir) para a troca futura ser em um só ponto, e deixar um comentário `TODO: trocar e-mail ao trocar de domínio` no código. Aviso registrado: cartada.com.br está registrado desde 17/10/2010 e não resolve, então esse e-mail não pode ser o final no lançamento — só mantido nesta versão.

## REGRAS ESTRICTAS DE ESCOPO

1. Identidade intocável: preserve a paleta (#17191C, #F6F4EF, #A3231F, #D9443A, #ECE9E2), o suporte a light-dark() (tema claro/escuro via sistema, sem toggle salvo decisão contrária), as fontes Archivo e IBM Plex Mono, o grid até 1240px e o tom técnico/sóbrio.
2. Proibido clichês de IA: sem gradientes roxos, glassmorphism exagerado, sombras coloridas, ícones genéricos de terceiros, seções inventadas (depoimentos falsos, FAQ, preços) e sem alterar o copy original — exceto deixar em content.ts a variante "A decisão certa, no momento certo." como flag, sem ativar sem decisão.
3. Escopo mantido: landing institucional de página única, com formulário de contato, sem login.

## ARQUITETURA

- Separe TODOS os dados estáticos e copy em src/data/content.ts bem tipado: services, steps, tipos, valeteSequence, CONTACT\_EMAIL, nav, hero, footer e links.
- Componentes: src/components/CartadaMark.tsx (SVG do losango de 4 cartas com props size, variant e className, sem duplicação), src/components/DiamondBullet.tsx, Navbar, Hero (com board geométrico), Services, Projects (com ValeteTerminal isolado), Process, ContactForm e Footer.
- Crie src/lib/mailto.ts (função pura, com limite de tamanho e encodeURIComponent) e src/hooks/useLocalStorageForm.ts (chave cartada-pedido:v1, debounce 300ms).
- ContactForm: estado controlado, validação por campo no blur e no submit, aria-invalid e aria-describedby por campo, contador na descrição, persistência automática no localStorage, pré-seleção reativa de "Ferramentas e automação com IA" ao clicar em "Quero algo assim" (com scroll e foco no select), e fluxo mailto + copiar isolado para receber endpoint de API no futuro. Não limpar o storage até envio/cópia confirmado.

## ANIMAÇÕES — motion/react, só refinamento

Instale motion (motion/react) e envolva o app com <MotionConfig reducedMotion="user">. Use só opacity + transform, duração 0,4 a 0,6s, ease [0.22, 1, 0.36, 1]:

1. Hero: entrada sutil do texto e reveal das linhas do board com motion.path e pathLength.
2. Scroll reveal contido: opacity + deslocamento vertical leve, viewport={{ once: true, amount: 0.2 }} nos cards de Serviços e etapas.
3. Terminal do Valete: transição fluida entre estados, destaque nas cartas Dev ♥ e QA ♠ ao alternar, aria-live="polite" só no estado, pause com IntersectionObserver e visibilitychange, cleanup correto do setInterval em useEffect.
4. Micro-interações: transição limpa entre formulário e card "Pedido pronto para envio", feedback visual claro no botão de cópia.
5. Menu mobile acessível e discreto < 900px: botão com aria-expanded e aria-controls, fecha em link, Esc e clique fora, devolve foco ao botão. Não esconder a nav sem substituto.

## ACESSIBILIDADE, SEO E PERFORMANCE

Preserve focus-visible, scroll-padding-top 76px e aspect-ratio 1/1 do board. Adicione skip link, meta description e Open Graph em pt-BR, favicon com o losango, e ::selection com fundo vermelho. Não introduza layout shift.

## DESIGN — REFINAMENTO, NÃO REDESIGN

- Botão vermelho: criar tokens --btn-red e --btn-red-hover por tema (hoje o #A3231F é fixo, mesmo no dark).
- Serviços: manter o sistema de losango, sem ícone genérico, mas variar preenchimento/orientação por card. Hover sóbrio: borda vermelha e translateY(-2px).
- Board: revelar linhas com pathLength, sem escalar o SVG inteiro.
- Rodapé: deixar placeholder estruturado para CNPJ, e-mail real e links, sem publicar dado falso.

## FLUXO

1. Apresente brevemente a árvore de arquivos planejada.
2. Crie a estrutura e implemente os códigos limpos.
3. Execute npm run build (com tsc -b) e npm run preview para teste de fumaça.
4. Entregue checklist de aceite: build sem erro de TS, visual comparado com legacy.html em 360px, 900px e 1240px, light e dark, menu mobile funcionando, formulário validando por campo, localStorage persistindo, mailto e copiar funcionando, e terminal pausando fora da viewport.

---