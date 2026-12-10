---
version: alpha
name: CARTADA — Sistemas e Tecnologia
description: Sistema visual editorial-técnico com metáfora de cartas e tabuleiro, paleta alternada grafite e papel quente, acento vermelho carta e tipografia Archivo + IBM Plex Mono.
---

# DESIGN.md — CARTADA

## Overview

A CARTADA projeta, constrói e mantém software sob medida, sistemas empresariais, automação de processos, plataformas próprias e infraestrutura para empresas que dependem de tecnologia para operar.

A interface tem caráter **sóbrio, institucional e técnico**, sem estética genérica de SaaS colorido nem fotografia de banco. A identidade se apoia na metáfora discreta de **cartas e tabuleiro**: losangos geométricos (`CartadaMark` de 4 cartas), grades sutis, cantoneiras de enquadramento, réguas de progresso e réplicas interativas construídas em HTML/CSS com tipografia monoespaçada.

O tom visual alterna **faixas escuras em grafite** (cabeçalho, hero, contato e rodapé) com **faixas claras em papel quente e pedra** (serviços, projetos e processo), criando ritmo claro entre decisão/ação (escuro) e leitura/evidência (claro).

## Colors

A paleta preserva a combinação original de grafite quase preto, papel quente/creme, cartões brancos, acento vermelho vivo e verde reservado exclusivamente para estados de sucesso e confirmação.

- **Grafite (`#17191C`) e Grafite Profundo (`#0F1113`):** Superfícies de ancoragem institucional (barra fixa, hero, contato, rodapé e terminais/réplicas).
- **Papel Quente (`#F6F4EF`), Branco (`#FFFFFF`) e Pedra (`#ECE9E2`):** Superfícies de leitura para serviços, cartões de projeto e processo.
- **Tinta (`#17191C`) e Cinza Suave (`#4A4E55`):** Hierarquia tipográfica em superfícies claras. No modo escuro e em faixas grafite, o texto secundário usa `#CFCBC3` (corpo) e `#A9ADB3` (metadados) — nunca cinza abaixo de contraste AA (4.5:1) sobre `#ECE9E2` ou `#17191C`.
- **Vermelho Carta (`#A3231F` em claro / `#D9443A` em escuro):** Acento exclusivo para ação primária, losango ativo, foco de teclado e estado final de destaque. Não usar como fundo decorativo em blocos grandes.
- **Verde Sucesso (`#1E7A46` em claro / `#38B76C` em escuro):** Exclusivo para estados semânticos de sucesso, confirmação e aprovação em réplicas ou feedback de formulário.

```yaml
colors:
  primary: "#17191C"
  secondary: "#4A4E55"
  tertiary: "#A3231F"
  neutral: "#F6F4EF"
  light:
    background: "#F6F4EF"
    paper: "#FFFFFF"
    stone: "#ECE9E2"
    ink: "#17191C"
    soft: "#4A4E55"
    line: "#D9D6CF"
    accent: "#A3231F"
    accentHover: "#871B18"
    accentInk: "#FFFFFF"
    success: "#1E7A46"
    error: "#A3231F"
  dark:
    background: "#121417"
    surface: "#17191C"
    surfaceDeep: "#0F1113"
    paper: "#1B1E22"
    input: "#1F2226"
    ink: "#F6F4EF"
    body: "#CFCBC3"
    soft: "#A9ADB3"
    line: "#33373D"
    lineStrong: "#3A3E44"
    accent: "#D9443A"
    accentButton: "#B72A25"
    accentHover: "#D9443A"
    accentInk: "#FFFFFF"
    success: "#38B76C"
    error: "#F08A82"
```

## Typography

Duas famílias carregadas via Google Fonts, sem exceções:

- **Archivo (variable `wdth 62..125`, `wght 300..800`):** Títulos grandes e firmes (peso 600–700, tracking negativo, entrelinha compacta) e texto corrido de alta legibilidade (`16px/1.6`).
- **IBM Plex Mono (`wght 400;500`):** Exclusiva para rótulos técnicos, eyebrows/kickers, metadados de projeto, badges de status ("Demonstração simulada"), comandos de terminal e réplicas interativas.

Regras de leitura:
- Evitar paredes de texto técnico na primeira leitura: especificações, versões e detalhes de arquitetura vão para camada secundária (`<details>` ou painel expansível).
- Garantir `text-wrap: balance` em títulos `h1`, `h2` e `h3`.

```yaml
typography:
  display:
    fontFamily: Archivo
    fontSize: 64px
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: -0.025em
  h2:
    fontFamily: Archivo
    fontSize: 44px
    fontWeight: 600
    lineHeight: 1.06
    letterSpacing: -0.015em
  h3:
    fontFamily: Archivo
    fontSize: 22px
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: -0.01em
  lead:
    fontFamily: Archivo
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  body:
    fontFamily: Archivo
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0em
  bodySm:
    fontFamily: Archivo
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
  labelMono:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: 0.04em
  codeDemo:
    fontFamily: IBM Plex Mono
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.55
    letterSpacing: 0em
```

## Layout

O layout usa container centralizado com largura máxima controlada e ritmo vertical por faixas (`.band`) que nunca deixam faixas vazias desproporcionais em monitores largos (`1920px`).

- **Container:** `max-width: 1240px` (avaliar ampliação controlada até `1320px` apenas se necessário para equilibrar margens em `1920px`, sem esticar linhas de texto além de `60–65ch`).
- **Respiro de faixa:** `padding` vertical responsivo (`56px` a `96px`, reduzindo o excesso no hero para eliminar faixa escura vazia abaixo dos 4 pilares).
- **Grid de serviços:** 3 colunas no desktop (`> 900px`), 2 colunas no tablet (`601px–900px`), 1 coluna no mobile (`<= 600px`), separado por linhas de `1px` (`--line`) em estilo tabuleiro.
- **Grid de projetos:** 2 colunas no desktop (narrativa de valor à esquerda, réplica simulada à direita); empilhado em 1 coluna no tablet/mobile (`<= 900px`), com demos adaptadas para `360–390px` sem rolagem horizontal na página.
- **Ordem das seções (imutável):**
  1. Cabeçalho fixo escuro + Hero escuro
  2. Serviços (claro `#F6F4EF`)
  3. Cartada Projects (pedra `#ECE9E2`, cartões brancos `#FFFFFF`)
  4. Como trabalhamos (claro `#F6F4EF`)
  5. Contato (escuro `#17191C`)
  6. Rodapé (escuro `#0F1113`)

```yaml
spacing:
  xs: 8px
  sm: 12px
  md: 20px
  lg: 32px
  xl: 48px
  bandY: 88px
  bandYCompact: 56px
  containerMax: 1240px
```

## Elevation & Depth

A hierarquia é construída por **contraste de superfície e bordas de `1px`**, não por sombras pesadas ou efeitos de vidro excessivos.

- **Superfícies planas com borda nítida:** Cartões de serviço e projeto usam borda de `1px` (`--line`), com destaque de hover trocando apenas a cor da borda para `{colors.light.accent}`.
- **Cantoneiras de enquadramento (`.corner`):** Usadas exclusivamente nos cartões de destaque de Cartada Projects para reforçar a linguagem de tabuleiro/planta técnica.
- **Sombra:** Restrita à janela das réplicas interativas (`0 24px 48px -32px rgba(0, 0, 0, 0.55)`) para separá-las do cartão branco.
- **Cabeçalho fixo:** Translucidez sutil (`color-mix(in srgb, #17191C 94%, transparent)` com `backdrop-filter: blur(8px)`) e borda inferior de `1px`.

## Shapes

Geometria seca e precisa: **cantos retos (`0px`)** são a regra para botões, campos de formulário, cartões de serviço, cartões de projeto, tags e blocos estruturais.

- **Exceções documentadas:**
  - Janelas de réplica/terminal (`.term`, `.demo-window`): `6px` para diferenciar software simulado da estrutura editorial da página.
  - Cartas internas da réplica do Valete (`.card`): `8px` pela metáfora literal de carta de baralho.
  - Indicadores de controle de janela/status (pontos): `9999px` (`50%`).

```yaml
rounded:
  none: 0px
  demoWindow: 6px
  playingCard: 8px
  full: 9999px
```

## Motion & Micro-interaction

Animação serve para explicar **estado, transição e causalidade**, nunca para distrair leitura ou competir com controles.

- **Curva padrão:** `cubic-bezier(0.22, 1, 0.36, 1)` (desaceleração firme, sem bounce).
- **Redução de movimento (`prefers-reduced-motion: reduce`):** Obrigatório em CSS (`@media`) e JS (`MotionConfig reducedMotion="user"` + `useReducedMotion()`). Quando ativo, todas as simulações começam pausadas em estado estável e legível, e transições caem para duração instantânea.
- **Controle de simulações:** Toda réplica interativa mantém botão explícito de **"Pausar simulação" / "Retomar simulação"** e pausa automaticamente fora do viewport (`IntersectionObserver`) ou quando a aba está inativa (`visibilitychange`). Nenhuma animação em loop deve deslocar layout ou impedir cliques.

```yaml
motion:
  fast:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  standard:
    duration: 300ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  reveal:
    duration: 450ms
    delay: 0ms
    timingFunction: cubic-bezier(0.22, 1, 0.36, 1)
  demoTick:
    duration: 2200ms
    delay: 0ms
    timingFunction: linear
```

## Voice & Content Strategy

- **Tom:** Direto, técnico-acessível, sóbrio e verificável. Sem jargão vazio ("revolucionário", "disruptivo", "soluções 360°").
- **Ordem da informação em Serviços e Projetos:**
  1. **Problema resolvido** (o que dói na operação)
  2. **Para quem é** (perfil claro de empresa/equipe)
  3. **O que faz / Ação** (próximo passo claro para testar ou conversar)
  4. **Detalhes técnicos em camada secundária** (stack, arquitetura, retentativas, locks, versões em `<details>` ou seção recolhível)
- **Honestidade radical sobre demos e prova social:**
  - Todo projeto exibe o rótulo **"Demonstração simulada"** visível junto ao título (não escondido dentro da réplica).
  - Dados fictícios nas réplicas são claramente identificáveis como exemplo.
  - Remover ou reescrever estados que pareçam reais (ex.: trocar `"Licença ativa"` na réplica do RVC por estado claramente simulado, como `"Modo demonstração"` ou `"Ambiente simulado"`).
  - **Zero prova social inventada:** não fabricar logos de clientes, depoimentos, números de projetos entregues ou métricas comerciais. Declarar explicitamente que os produtos exibidos são próprios e reservar espaço honesto para o primeiro estudo de caso real quando existir.

## Components

Regras dos componentes centrais da página:

- **Botões (`.btn`):** Altura mínima `48px`, `border-radius: 0`, foco visível (`2px solid`, `outline-offset: 3px`). Variante primária vermelha (`btn-red`) reservada ao CTA principal (navbar, hero e envio do formulário); variante escura (`btn-ink`) para ações principais internas em superfícies claras (ex.: `"Quero algo assim"` em Cartada Projects); variante contornada (`btn-line`) para ações secundárias e links externos.
- **Cartão de Serviço (`.svc-card`):** Tipografia limpa sem ícones decorativos, título, bloco de valor estruturado (problema → para quem), detalhes técnicos recolhíveis (`<details>`) e ação contextual que leva ao `#contato` pré-selecionando o serviço correspondente.
- **Cartão de Projeto (`.feature`):** Cabeçalho com tags + badge explícito **"Demonstração simulada"** ao lado do título; resumo orientado a valor; camada secundária recolhível para especificações técnicas (Go, Redis, SSRF, Zig, Raylib, versões); CTAs existentes mantidos (link externo em nova aba com `rel="noopener noreferrer"` + `"Quero algo assim"` para `#contato`).
- **Réplica Interativa (`.demo-shell`):** Barra de controle acessível com botão `"Pausar simulação"` e seletor de etapas clicáveis; layout responsivo sem overflow horizontal em `360–390px`.
- **Formulário de Contato (`.form`):** Mantém campos atuais (`Nome*`, `Empresa`, `E-mail*`, `WhatsApp/telefone`, `O que você precisa*`, `Prazo desejado`, `Conte sobre o projeto*`), as 3 promessas laterais, e adiciona **checkbox obrigatório de consentimento** com **link para a Política de Privacidade** (página/modal dedicado acessível na mesma experiência, sem quebrar o fluxo `mailto`/cópia).

```yaml
components:
  buttonPrimary:
    background: "{colors.light.accent}"
    backgroundHover: "{colors.light.accentHover}"
    color: "{colors.light.accentInk}"
    borderRadius: "{rounded.none}"
    paddingX: "{spacing.md}"
    minHeight: 48px
  buttonInk:
    background: "{colors.light.ink}"
    color: "{colors.light.paper}"
    borderRadius: "{rounded.none}"
    paddingX: "{spacing.md}"
    minHeight: 48px
  buttonSecondary:
    background: transparent
    borderColor: currentColor
    borderRadius: "{rounded.none}"
    paddingX: "{spacing.md}"
    minHeight: 48px
  serviceCard:
    background: "{colors.light.background}"
    borderColor: "{colors.light.line}"
    borderColorHover: "{colors.light.accent}"
    borderRadius: "{rounded.none}"
    padding: "{spacing.lg}"
  projectCard:
    background: "{colors.light.paper}"
    borderColor: "{colors.light.line}"
    borderRadius: "{rounded.none}"
    padding: "{spacing.xl}"
  simulationBadge:
    font: "{typography.labelMono}"
    borderColor: "{colors.light.line}"
    color: "{colors.light.soft}"
    borderRadius: "{rounded.none}"
  demoWindow:
    background: "{colors.dark.surfaceDeep}"
    color: "{colors.dark.ink}"
    borderRadius: "{rounded.demoWindow}"
    font: "{typography.codeDemo}"
  formInput:
    background: "{colors.dark.input}"
    borderColor: "{colors.dark.lineStrong}"
    color: "{colors.dark.ink}"
    borderRadius: "{rounded.none}"
    minHeight: 48px
```

## Do's and Don'ts

### Do
- Manter paleta, tipografia (`Archivo` + `IBM Plex Mono`), tema de cartas/tabuleiro, ordem das seções e CTAs existentes.
- Ancorar o hero em conteúdo útil (fluxo visual ou produto real em destaque) mantendo os losangos como detalhe de marca, sem faixa escura vazia abaixo dos pilares.
- Colocar valor de negócio na primeira leitura e especificações técnicas em camada secundária recolhível.
- Rotular cada réplica como **"Demonstração simulada"** junto ao título do projeto.
- Garantir navegação por teclado completa, foco visível, contraste AA em todas as superfícies e leitura confortável em `360–390px` sem rolagem horizontal.
- Validar mudanças no navegador real (Playwright em desktop, tablet e mobile), conferindo texto, estados e comportamento — não apenas pixels.

### Don't
- Não inventar clientes, logos, depoimentos, selos, prêmios ou métricas comerciais.
- Não usar fotografias, ilustrações genéricas, gradientes neon, glassmorphism decorativo ou cantos arredondados em botões/cartões estruturais.
- Não deixar estados fictícios nas réplicas parecerem reais (ex.: `"Licença ativa"` no RVC).
- Não abrir a leitura de um projeto com uma parede de especificações técnicas antes de explicar o problema e para quem serve.
- Não rodar animações que ignorem `prefers-reduced-motion` ou que impeçam leitura e interação.
- Não coletar dados no formulário sem consentimento explícito e link acessível para a Política de Privacidade.
