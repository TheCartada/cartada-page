import { RVC_RELEASE_FALLBACK } from '../lib/rvcRelease'
import {
  METE_MARCHA_DOWNLOAD_LABEL,
  METE_MARCHA_DOWNLOAD_PENDING_LABEL,
  METE_MARCHA_DOWNLOAD_PENDING_NOTE,
  METE_MARCHA_DOWNLOAD_URL,
  METE_MARCHA_VERSION,
} from '../lib/meteMarchaRelease'

export type DiamondPosition = 'top' | 'right' | 'bottom' | 'left' | 'none'
export type MarkVariant = 'brand' | 'mono' | 'accent' | 'outline'

export type NavItem = { href: string; label: string }

export type Service = {
  title: string
  problem: string
  audience: string
  actionLabel: string
  ctaTipo: string
  technicalSummary: string
  technicalItems: string[]
}

export type Step = { title: string; description: string }

export type ValeteCardStatus = 'IDLE' | 'RUNNING' | 'FAILED' | 'COMPLETED'

export type ValeteLogTone = 'text' | 'tool' | 'thinking' | 'mark' | 'error' | 'strong'

export type ValeteLogLine = {
  text: string
  tone: ValeteLogTone
}

export type ValeteCardFrame = {
  state: ValeteCardStatus
  liveTokens?: string
  elapsed: string
  logs: ValeteLogLine[]
  model: string
  effort: string
  quota: string
  tokens: string
  attempts: number
  recentNote: string
}

export type ValeteDiffLine = {
  kind: 'head' | 'hunk' | 'add' | 'del' | 'ctx'
  text: string
}

export type ValeteState = {
  state: 'RUNNING' | 'WAITING' | 'COMPLETED'
  headerStatus: string
  attempt: number
  totalTime: string
  active: 'dev' | 'qa'
  dev: ValeteCardFrame
  qa: ValeteCardFrame
  devResultLine: string
  diff: ValeteDiffLine[]
}

export type ContactValues = {
  nome: string
  empresa: string
  email: string
  tel: string
  tipo: string
  prazo: string
  desc: string
}

export type FieldName = keyof ContactValues

export type FooterLink = { label: string; href: string; external?: boolean }

export type ProjectSlot = { label: string; text: string; linkLabel?: string }

export type ProjectFeatureFact = {
  strong: string
  text: string
}

export type ProjectFeature = {
  id: 'cronflow' | 'valete' | 'rvc' | 'alameda' | 'metemarcha'
  stack: string
  reference: string
  name: string
  simulationLabel: string
  problem: string
  audience: string
  summary: string
  facts: ProjectFeatureFact[]
  flow: string[]
  flowLabel: string
  endState: string
  externalLabel?: string
  externalHref?: string
  /** A second link, to download the program. */
  downloadLabel?: string
  downloadHref?: string
  /** Shown as a prepared disabled download button while downloadHref is not published yet. */
  downloadPendingLabel?: string
  downloadPendingNote?: string
  /** Âncora própria e compartilhável do card (ex.: #mete-marcha). */
  anchorId?: string
  /** Ícone oficial do produto, exibido ao lado do título. */
  iconSrc?: string
  iconAlt?: string
  /** Selo discreto do plano pago do produto (ex.: Pro dourado do Mete Marcha). */
  proLabel?: string
  /** Link externo secundário em texto discreto, fora dos botões principais. */
  externalQuiet?: boolean
  /** Chips visíveis de recursos, logo abaixo do resumo. */
  highlights?: string[]
  ctaLabel: string
  ctaTipo: string
}

export type RvcScreenId = 'idle' | 'analyzing' | 'ready' | 'saved'

export type RvcStageItem = {
  label: string
  status: 'done' | 'doing' | 'todo'
  percent?: string
}

export type RvcFindingItem = {
  ok: boolean
  text: string
}

export type MeteMarchaScreenId =
  | 'treino'
  | 'conquista'
  | 'grafico'
  | 'ia'
  | 'squad'
  | 'concluido'

export type MeteMarchaMedalTone = 'OURO' | 'PRATA' | 'BRONZE' | 'BLOQUEADA'

export type MeteMarchaAchievementState = 'desbloqueada' | 'progresso' | 'bloqueada'

export type MeteMarchaSetEntry = {
  serie: number
  weight: number
  reps: number
}

export type MeteMarchaExercise = {
  id: string
  name: string
  muscle: string
  equipment: string
  restSeconds: number
  targetSets: number
  defaultWeight: number
  defaultReps: number
  weightStep: number
  initialSets: MeteMarchaSetEntry[]
  previousSets: MeteMarchaSetEntry[]
  previousMax1RM: number
}

export type MeteMarchaAchievement = {
  id: string
  title: string
  description: string
  /** Maior medalha já desbloqueada nesta conquista (BLOQUEADA = nenhuma ainda). */
  tier: MeteMarchaMedalTone
  state: MeteMarchaAchievementState
  progressLabel: string
  nextLabel: string
  percent: number
}

export type MeteMarchaChartSession = {
  label: string
  load: number
  reps: number
}

export type MeteMarchaWeekVolume = {
  label: string
  volume: number
}

export type MeteMarchaSquadMember = {
  name: string
  initials: string
  sessions: number
  pro: boolean
  you?: boolean
}

export type MeteMarchaReaction = {
  id: string
  label: string
  count: number
}

export type CronKanbanColumnId = 'scheduled' | 'executing' | 'success' | 'failed'

export type CronJobItem = {
  id: string
  name: string
  method: 'GET' | 'POST' | 'PUT'
  url: string
  schedule: string
  column: CronKanbanColumnId
  nextRun: string
  chained?: boolean
  alertStatus: 'ok' | 'error' | 'none'
  retryLabel?: string
  latencyMs?: number
}

export type CronStreamTone = 'info' | 'worker' | 'dispatch' | 'success' | 'failed'

export type CronStreamStep = {
  time: string
  tone: CronStreamTone
  text: string
  detail: string
}

export type CronSequenceFrame = {
  label: string
  statusBadge: string
  activeWorkers: string
  jobs: CronJobItem[]
  selectedJobId: string
  streamElapsed: string
  streamStatus: string
  streamSteps: CronStreamStep[]
  responsePreview: string
}

export type CronMetricBucket = {
  time: string
  volume: number
  success: number
  failed: number
  latencyMs: number
}

export type CronActivityRow = {
  job: string
  url: string
  status: 'success' | 'failed' | 'executing'
  when: string
  duration: string
  attempt: number
}

/**
 * TODO: trocar e-mail ao trocar de domínio.
 * O domínio cartada.com.br está registrado desde 17/10/2010, mas não resolve.
 * Este e-mail é provisório e não pode ser o final no lançamento.
 * Pode ser sobrescrito por VITE_CONTACT_EMAIL sem mexer no código.
 */
export const CONTACT_EMAIL =
  (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || 'contato@thecartada.com.br'

export const nav: NavItem[] = [
  { href: '#servicos', label: 'Serviços' },
  { href: '#projetos', label: 'Cartada Projects' },
  { href: '#processo', label: 'Como trabalhamos' },
  { href: '#contato', label: 'Contato' },
]

export const navCta = 'Pedir consultoria'

export const brand = {
  name: 'CARTADA',
  tagline: 'Sistemas e Tecnologia',
  homeLabel: 'CARTADA, início',
}

export const a11y = {
  skipLink: 'Pular para o conteúdo',
  navLabel: 'Seções',
  openMenu: 'Abrir menu',
  closeMenu: 'Fechar menu',
  boardLabel: 'Losango de quatro cartas da CARTADA',
}

export const hero = {
  kicker: 'Sistemas e tecnologia',
  title: 'A jogada certa, no momento certo.',
  /**
   * Variante estudada, mantida desligada.
   * Não ativar sem decisão explícita do usuário.
   */
  titleAlternative: 'A decisão certa, no momento certo.',
  useAlternativeTitle: false,
  lead: 'A CARTADA projeta, constrói e mantém software para empresas que dependem de tecnologia para operar: sistemas sob medida, plataformas, automação de processos e infraestrutura. Com engenharia, prazo e responsabilidade.',
  ctaPrimary: 'Pedir consultoria',
  ctaSecondary: 'Ver nossos projetos',
  flowBoard: {
    label: 'Fluxo de entrega',
    caption: 'Do primeiro diagnóstico ao sistema em produção',
    linkLabel: 'Ver etapas detalhadas',
    steps: [
      {
        stage: '01 · Diagnóstico',
        title: 'Escopo antes do código',
        detail: 'Mapeamos o processo, gargalos e integrações com sistemas que você já usa.',
        output: 'Entregável: escopo escrito, prazo e critérios de aceite',
      },
      {
        stage: '02 · Construção',
        title: 'Entregas curtas e revisadas',
        detail: 'Desenvolvimento em marcos verificáveis, com testes e acesso ao andamento.',
        output: 'Entregável: software versionado e validado por etapa',
      },
      {
        stage: '03 · Operação',
        title: 'Implantação e continuidade',
        detail: 'Entrada em produção assistida, treinamento da equipe e sustentação.',
        output: 'Entregável: sistema estável operando no dia a dia',
      },
    ],
  },
  areas: [
    { label: 'Sob medida', text: 'Software para o seu processo' },
    { label: 'Empresarial', text: 'Sistemas de gestão e integração' },
    { label: 'Produtos', text: 'Plataformas e ferramentas próprias' },
    { label: 'Base', text: 'APIs, infraestrutura e baixo nível' },
  ],
}

export const servicesIntro = {
  title: 'Engenharia de software do diagnóstico à operação.',
  description:
    'Atendemos da empresa que precisa organizar o primeiro sistema à equipe de tecnologia que precisa de reforço em arquitetura. Em todos os casos, o mesmo rigor.',
}

export const services: Service[] = [
  {
    title: 'Software sob encomenda',
    problem:
      'Quando ferramentas prontas obrigam sua equipe a adaptar a operação em vez de apoiar o processo real.',
    audience: 'Empresas com regras próprias de negócio, atendimento ou operação crítica.',
    actionLabel: 'Discutir sistema sob medida',
    ctaTipo: 'Sistema sob medida',
    technicalSummary: 'Detalhes técnicos e entregáveis',
    technicalItems: [
      'Levantamento de requisitos, escopo escrito e critérios de aceite.',
      'Arquitetura sob medida, testes automatizados e entrega em produção.',
    ],
  },
  {
    title: 'Sistemas empresariais',
    problem:
      'Dados espalhados entre financeiro, estoque, atendimento e ERP gerando retrabalho e divergência.',
    audience: 'Empresas que precisam unificar rotinas internas ou estender o ERP atual.',
    actionLabel: 'Conversar sobre gestão e ERP',
    ctaTipo: 'Sistema de gestão / ERP',
    technicalSummary: 'Detalhes técnicos e entregáveis',
    technicalItems: [
      'Módulos de gestão, financeiro, estoque, compras e atendimento.',
      'Integrações bidirecionais com o ERP e bancos de dados já em uso.',
    ],
  },
  {
    title: 'Automação de processos',
    problem:
      'Planilhas manuais, aprovações por mensagem e tarefas repetitivas sem rastro de quem fez o quê.',
    audience: 'Equipes operacionais e administrativas que perdem horas em conferência manual.',
    actionLabel: 'Mapear automação',
    ctaTipo: 'Automação de processos',
    technicalSummary: 'Detalhes técnicos e entregáveis',
    technicalItems: [
      'Fluxos com aprovações, alertas, retentativas e histórico auditável.',
      'Orquestração de tarefas agendadas, webhooks e integrações entre sistemas.',
    ],
  },
  {
    title: 'Aplicações web, desktop e mobile',
    problem:
      'Sistemas internos lentos ou confusos que atrasam quem opera todos os dias no escritório ou em campo.',
    audience: 'Operações que precisam de interface clara no navegador, desktop ou celular.',
    actionLabel: 'Planejar aplicação',
    ctaTipo: 'Aplicativo web ou mobile',
    technicalSummary: 'Detalhes técnicos e entregáveis',
    technicalItems: [
      'Interfaces responsivas em React/TypeScript, apps mobile e utilitários desktop.',
      'Foco em velocidade de uso diário, acessibilidade e estabilidade.',
    ],
  },
  {
    title: 'APIs e infraestrutura',
    problem:
      'Integrações frágeis, lentidão em horários de pico ou ambientes difíceis de manter e escalar.',
    audience: 'Empresas e times de produto que precisam de base técnica confiável para crescer.',
    actionLabel: 'Avaliar arquitetura e APIs',
    ctaTipo: 'APIs e integrações',
    technicalSummary: 'Detalhes técnicos e entregáveis',
    technicalItems: [
      'Backends em Go/TypeScript, filas assíncronas, bancos relacionais e cache.',
      'Observabilidade, deploy previsível e ambientes em nuvem organizados.',
    ],
  },
  {
    title: 'Consultoria técnica',
    problem:
      'Decisões de arquitetura travadas, gargalos em código legado ou falta de padrão no time interno.',
    audience: 'Equipes de tecnologia que precisam de diagnóstico independente e reforço técnico.',
    actionLabel: 'Agendar diagnóstico técnico',
    ctaTipo: 'Consultoria técnica',
    technicalSummary: 'Detalhes técnicos e entregáveis',
    technicalItems: [
      'Revisão de arquitetura, código, desempenho e segurança operacional.',
      'Ferramentas internas para desenvolvedores e acompanhamento de entregas.',
    ],
  },
]

export const projects = {
  title: 'Cartada Projects',
  description:
    'Produtos próprios que a CARTADA constrói e mantém para resolver problemas reais de engenharia. Os painéis ao lado são demonstrações simuladas com dados fictícios — ainda não publicamos estudos de caso de clientes aqui.',
  specsSummary: 'Especificações técnicas e arquitetura',
  features: [
    {
      id: 'cronflow',
      stack: 'Go, React e SaaS',
      reference: 'cronflow.thecartada.com.br',
      name: 'CronFlow',
      simulationLabel: 'Demonstração simulada',
      problem:
        'Rotinas agendadas e webhooks que falham em silêncio, sem histórico claro nem retentativa automática.',
      audience: 'Equipes de engenharia e operações que dependem de jobs HTTP e integrações recorrentes.',
      summary:
        'Agenda, executa e encadeia tarefas HTTP e webhooks com acompanhamento visual, retentativas automáticas e alertas de falha.',
      facts: [
        {
          strong: 'Três processos independentes em Go.',
          text: 'API REST, Scheduler em ciclos de 30s com lock distribuído no Redis e Workers concorrentes via Asynq.',
        },
        {
          strong: 'Retentativas e pipelines encadeadas.',
          text: 'Até 3 retentativas com espera crescente (15s → 30s → 60s) em falhas HTTP e disparo sequencial entre jobs em workflows.',
        },
        {
          strong: 'Proteção ativa contra SSRF e validação.',
          text: 'Bloqueio de IPs privados com checagem em redirects, API keys em SHA-256 e regras de validação da resposta.',
        },
        {
          strong: 'Painel web em tempo real,',
          text: 'com quadro Kanban de tarefas, stream de execução ao vivo e telemetria de latência e falhas.',
        },
      ],
      flow: ['DRAFT', 'SCHEDULED', 'EXECUTING', 'SUCCESS'],
      flowLabel: 'Estados de um job no Kanban do CronFlow',
      endState: 'SUCCESS',
      externalLabel: 'Testar o CronFlow',
      externalHref: 'https://cronflow.thecartada.com.br/',
      ctaLabel: 'Quero algo assim',
      ctaTipo: 'Automação de processos',
    },
    {
      id: 'valete',
      stack: 'Go e CLI',
      reference: 'v1.1.3',
      name: 'Valete',
      simulationLabel: 'Demonstração simulada',
      problem:
        'Agentes de IA que alteram código sem revisão independente, deixando regressões para o time descobrir depois.',
      audience: 'Times de desenvolvimento que usam agentes de código e querem revisão automatizada antes do aceite.',
      summary:
        'Coordena dois agentes com papéis separados — um implementa e o outro revisa arquivos e testes — até a entrega passar nos critérios.',
      facts: [
        {
          strong: 'Dev implementa, QA revisa.',
          text: 'O QA lê o resumo, inspeciona arquivos e testes e aprova ou devolve com os problemas listados.',
        },
        {
          strong: 'Não chama modelo diretamente.',
          text: 'Quem fala com o modelo são adaptadores, hoje para Antigravity (agy) e Claude Code.',
        },
        {
          strong: 'Memória de QA por projeto.',
          text: 'O QA lembra entregas anteriores e cobra regressões; o Dev começa limpo a cada tarefa.',
        },
        {
          strong: 'Painel interativo no terminal,',
          text: 'com cartas por papel, telemetria, cota e o diff final da tarefa.',
        },
      ],
      flow: ['IDLE', 'RUNNING', 'WAITING', 'COMPLETED'],
      flowLabel: 'Estados de uma tarefa',
      endState: 'COMPLETED',
      // Site do Valete ainda em construção; URL provisória.
      externalLabel: 'Conhecer o Valete',
      externalHref: 'https://valete.thecartada.com.br/',
      ctaLabel: 'Quero algo assim',
      ctaTipo: 'Ferramentas e automação com IA',
    },
    {
      id: 'rvc',
      stack: 'Zig, CLI e desktop',
      reference: RVC_RELEASE_FALLBACK,
      name: 'RVC',
      simulationLabel: 'Demonstração simulada',
      problem:
        'Gravações de vídeo MP4/MOV interrompidas por queda de energia ou bateria que não abrem em nenhum player.',
      audience: 'Produtoras, criadores e equipes que precisam recuperar vídeos corrompidos sem enviar arquivos para a nuvem.',
      summary:
        'Diagnostica e reconstrói arquivos MP4 e MOV corrompidos diretamente no computador, preservando o arquivo original intacto.',
      facts: [
        {
          strong: 'Escrito em Zig puro.',
          text: 'Núcleo BMFF, H.264/HEVC e AAC usando apenas a biblioteca padrão, sem dependências ocultas nem envio para a nuvem.',
        },
        {
          strong: 'Recupera com ou sem índice.',
          text: 'Corrige mdat truncado, fecha gravações cortadas até no meio do índice e reconstrói vídeo (inclusive só de quadros-chave) e áudio AAC-LC quadro a quadro.',
        },
        {
          strong: 'Aproveita pistas da própria gravação.',
          text: 'Lê caixas hoov e moof de iPhones para preservar orientação e ritmo exato de quadros sem exigir arquivo de referência.',
        },
        {
          strong: 'CLI e janela nativa em Raylib + FFmpeg,',
          text: 'com diagnóstico gratuito, linha do tempo, pré-visualização local e conferência após salvar.',
        },
        {
          strong: 'Instalador próprio, também em Zig.',
          text: 'Reconhece o computador (x86_64 ou ARM64) e instala como qualquer programa no Windows e no Linux: menu, pesquisa e "Abrir com" para MP4 e MOV.',
        },
      ],
      flow: ['ARQUIVO', 'ANÁLISE', 'DIAGNÓSTICO', 'REPARADO'],
      flowLabel: 'Etapas de reparo de um vídeo no RVC',
      endState: 'REPARADO',
      externalLabel: 'Testar o RVC',
      externalHref: 'https://rvc.thecartada.com.br/',
      downloadLabel: 'Baixar o instalador',
      downloadHref: 'https://rvc.thecartada.com.br/#downloads',
      ctaLabel: 'Quero algo assim',
      ctaTipo: 'Sistema sob medida',
    },
    {
      id: 'alameda',
      stack: 'HTML, CSS e JavaScript puro',
      reference: 'thecartada.github.io/loja-roupas-masculina',
      name: 'Alameda — Loja de Roupas Masculinas',
      simulationLabel: 'Demonstração — dados fictícios',
      problem:
        'Loja pequena que vende pelo Instagram e perde pedido em conversa solta no direct, sem preço e tamanho à vista.',
      audience:
        'Lojas de roupa e pequenos comércios que vendem pelo Instagram e fecham o pedido no WhatsApp.',
      summary:
        'Loja de roupas masculinas que vende pelo Instagram: link na bio, catálogo com foto e pedido direto no WhatsApp, sem carrinho e sem checkout.',
      facts: [
        {
          strong: 'Pedido já vem montado.',
          text: 'O botão de cada peça monta a mensagem com a peça, o tamanho escolhido e campos para nome e endereço. Nesta demonstração, o botão mostra essa mensagem em vez de abrir o WhatsApp, porque os dados são fictícios.',
        },
        {
          strong: 'Preço, tamanho e medidas em texto,',
          text: 'com tabela de medidas em centímetros, nunca escondidos em imagem ou PDF.',
        },
        {
          strong: 'Funciona sem JavaScript.',
          text: 'Sem JS a página continua completa: fotos, preços, tamanhos e contato.',
        },
        {
          strong: 'Template reutilizável.',
          text: 'Os dados da loja ficam num único arquivo: trocar nome, produtos e contato não exige mexer no layout.',
        },
      ],
      flow: ['INSTAGRAM', 'CATÁLOGO', 'TAMANHO', 'WHATSAPP'],
      flowLabel: 'Caminho do cliente na loja',
      endState: 'WHATSAPP',
      externalLabel: 'Ver demonstração da loja Alameda',
      externalHref: 'https://thecartada.github.io/loja-roupas-masculina/',
      ctaLabel: 'Quero uma loja assim',
      ctaTipo: 'Aplicativo web ou mobile',
    },
    {
      id: 'metemarcha',
      stack: 'Flutter, Android e API em Go',
      reference: `${METE_MARCHA_VERSION} · Android`,
      name: 'Mete Marcha',
      simulationLabel: 'Demonstração simulada',
      problem:
        'Treino anotado em caderno ou planilha, descanso cronometrado no olho e evolução de carga que se perde entre uma semana e outra.',
      audience:
        'Quem treina musculação e quer registrar séries, descanso e evolução no celular, com ou sem grupo de treino.',
      summary:
        'Treino offline no Android: registra séries, cronometra o descanso e mostra a evolução de carga e volume. Desbloqueia conquistas em bronze, prata e ouro, combina com o squad, sugere ajustes a partir do histórico e tem o Pro dourado para a vitrine de conquistas — sem conta para treinar.',
      facts: [
        {
          strong: 'Funciona sem conta e sem internet.',
          text: 'Treinos, séries, medidas e peso ficam no SQLite do aparelho (Drift), com backup local automático (as 3 cópias mais recentes) e exportação só quando o usuário pede.',
        },
        {
          strong: 'Descanso que não some da tela.',
          text: 'Banner integrado com ajustes rápidos (-30s/-15s/+15s/+30s), painel flutuante no Android, lembretes locais e serviço em primeiro plano mantendo a sessão viva.',
        },
        {
          strong: 'Evolução visível, conquista por conquista.',
          text: 'Gráfico por exercício com carga máxima, 1RM estimado, PR e linha de média, além do volume semanal. São 13 conquistas em bronze, prata e ouro, com o progresso de cada meta sempre à vista.',
        },
        {
          strong: 'Squad com feed de 24h e vitrine Pro opt-in.',
          text: 'Com conta, o relatório do treino vira story de 24 horas com reações. A vitrine dourada do Pro só aparece quando o usuário ativa e mostra conquistas e sequência — sem peso, medidas nem data exata de terceiros.',
        },
        {
          strong: 'IA sob demanda, sem promessa mirabolante.',
          text: 'Insights locais de fadiga e platô no progresso e treino gerado por IA só quando solicitado, com cota por plano. É sugestão a partir do histórico: não é diagnóstico médico nem resultado garantido. Sem analytics, sem SDK de anúncio e sem localização.',
        },
      ],
      flow: ['TREINO', 'OURO', 'GRÁFICO', 'SQUAD', 'CONCLUÍDO'],
      flowLabel: 'Percurso mostrado na demonstração do Mete Marcha',
      endState: 'CONCLUÍDO',
      anchorId: 'mete-marcha',
      iconSrc: '/projects/mete-marcha-icon.png',
      iconAlt: 'Ícone oficial do Mete Marcha',
      proLabel: 'Pro',
      externalLabel: 'Política de privacidade do Mete Marcha',
      externalHref: '/mete-marcha/privacidade',
      externalQuiet: true,
      highlights: [
        'Offline · sem conta',
        '13 conquistas',
        'Gráfico de 1RM e PR',
        'Squad · feed 24h',
        'IA sob demanda',
        'Pro dourado',
      ],
      downloadLabel: METE_MARCHA_DOWNLOAD_LABEL,
      downloadHref: METE_MARCHA_DOWNLOAD_URL || undefined,
      downloadPendingLabel: METE_MARCHA_DOWNLOAD_PENDING_LABEL,
      downloadPendingNote: METE_MARCHA_DOWNLOAD_PENDING_NOTE,
      ctaLabel: 'Quero um app assim',
      ctaTipo: 'Aplicativo web ou mobile',
    },
  ] satisfies ProjectFeature[],
  nextSlots: [
    {
      label: 'Estudos de caso',
      text: 'Espaço reservado para o primeiro estudo de caso real de cliente — publicaremos aqui somente entregas verificáveis e autorizadas.',
    },
    {
      label: 'Seu projeto',
      text: 'O próximo sistema construído sob medida pode ser o da sua empresa.',
      linkLabel: 'Converse com a gente.',
    },
  ] as ProjectSlot[],
}

export const rvcPreview = {
  ariaLabel:
    'Réplica interativa da janela do RVC, com telas de início, análise, diagnóstico e vídeo salvo',
  version: RVC_RELEASE_FALLBACK.replace(/^v/, ''),
  privacyNote: 'Nada é enviado · tudo roda no seu PC',
  fileName: 'IMG_4821_cortado.mp4',
  savedPath: '~/Vídeos/IMG_4821_cortado_repaired.mp4',
  duration: '14:32',
  chips: ['índice perdido', 'iPhone · HEVC'],
  idleChips: ['MP4', 'MOV', 'H.264 / H.265 + AAC'],
  howSteps: [
    {
      title: 'Solte o vídeo',
      body: 'Arraste o arquivo que não abre, ou clique para escolher.',
    },
    {
      title: 'Veja o que volta',
      body: 'Mostramos quanto dá para recuperar. O original nunca é alterado.',
    },
    {
      title: 'Exporte',
      body: 'Um vídeo novo é salvo ao lado do original, já conferido.',
    },
  ],
  analyzingStages: [
    { label: 'Lendo o arquivo', status: 'done' },
    { label: 'Identificando a câmera', status: 'done' },
    { label: 'Localizando o vídeo', status: 'doing', percent: '78%' },
    { label: 'Localizando o áudio', status: 'todo' },
  ] satisfies RvcStageItem[],
  findings: [
    { ok: true, text: 'Vídeo H.265 (HEVC) recuperado quadro a quadro' },
    { ok: true, text: 'Áudio AAC-LC 48 kHz sincronizado por trecho' },
    { ok: true, text: 'Configurações lidas das caixas hoov do próprio vídeo' },
  ] satisfies RvcFindingItem[],
  statTiles: [
    { label: 'IMAGENS', value: '26.140' },
    { label: 'RESOLUÇÃO', value: '1920×1080' },
    { label: 'SOM', value: 'AAC 48 kHz' },
    { label: 'ARQUIVO NOVO', value: '184 MB' },
  ],
  previewStamps: ['0:24', '4:50', '9:18', '14:12'],
  screens: [
    { id: 'idle', label: 'Início', status: 'Pronto', statusTone: 'green' as const },
    { id: 'analyzing', label: 'Análise', status: 'Trabalhando', statusTone: 'accent' as const },
    {
      id: 'ready',
      label: 'Diagnóstico',
      status: 'Pronto para reparar',
      statusTone: 'accent' as const,
    },
    { id: 'saved', label: 'Salvo', status: 'Vídeo salvo', statusTone: 'green' as const },
  ] as const,
}

export const meteMarchaPreview = {
  ariaLabel:
    'Réplica interativa do app Mete Marcha com sessão de treino, conquista de ouro, gráfico de evolução, insight de IA, squad e resumo concluído usando dados fictícios',
  demoNote: 'Dados fictícios',
  workoutName: 'Treino A · Peito e Tríceps',
  initialSessionSeconds: 42 * 60 + 18,
  initialRestSeconds: 85,
  previousSessionVolume: 1420,
  exercises: [
    {
      id: 'supino-inclinado',
      name: 'Supino inclinado com halteres',
      muscle: 'PEITO',
      equipment: 'Halteres',
      restSeconds: 90,
      targetSets: 4,
      defaultWeight: 32,
      defaultReps: 10,
      weightStep: 2,
      initialSets: [{ serie: 1, weight: 30, reps: 10 }],
      previousSets: [
        { serie: 1, weight: 30, reps: 10 },
        { serie: 2, weight: 30, reps: 9 },
      ],
      previousMax1RM: 40.0,
    },
    {
      id: 'supino-reto',
      name: 'Supino reto com barra',
      muscle: 'PEITO',
      equipment: 'Barra',
      restSeconds: 90,
      targetSets: 4,
      defaultWeight: 70,
      defaultReps: 8,
      weightStep: 2.5,
      initialSets: [
        { serie: 1, weight: 65, reps: 10 },
        { serie: 2, weight: 70, reps: 8 },
      ],
      previousSets: [
        { serie: 1, weight: 65, reps: 10 },
        { serie: 2, weight: 67.5, reps: 8 },
      ],
      previousMax1RM: 86.7,
    },
    {
      id: 'triceps-polia',
      name: 'Tríceps na polia',
      muscle: 'TRÍCEPS',
      equipment: 'Polia',
      restSeconds: 60,
      targetSets: 3,
      defaultWeight: 25,
      defaultReps: 12,
      weightStep: 2.5,
      initialSets: [],
      previousSets: [
        { serie: 1, weight: 22.5, reps: 12 },
        { serie: 2, weight: 25, reps: 11 },
      ],
      previousMax1RM: 34.2,
    },
  ] satisfies MeteMarchaExercise[],
  achievementsSummary: {
    /** Depois do ouro da cena de conquista: 2 → 3 de 13, o mesmo número em todas as cenas. */
    unlockedBefore: 2,
    unlocked: 3,
    total: 13,
    streak: '4 sem',
    bestStreak: '6 sem',
    days: '18',
  },
  achievements: [
    {
      id: 'supino',
      title: 'Monstro do Supino',
      description: 'Força máxima estimada no supino',
      tier: 'OURO',
      state: 'desbloqueada',
      progressLabel: '140 de 140 kg',
      nextLabel: 'META DE OURO ATINGIDA',
      percent: 100,
    },
    {
      id: 'agachamento',
      title: 'Rei do Agachamento',
      description: '1RM estimado no agachamento',
      tier: 'PRATA',
      state: 'desbloqueada',
      progressLabel: '120 de 160 kg',
      nextLabel: 'PRÓX. OURO',
      percent: 75,
    },
    {
      id: 'ritmo',
      title: 'Ritmo constante',
      description: 'Semana com treino concluído',
      tier: 'PRATA',
      state: 'desbloqueada',
      progressLabel: '6 de 12 semanas',
      nextLabel: 'PRÓX. OURO',
      percent: 50,
    },
    {
      id: 'consistencia',
      title: 'Consistência de Aço',
      description: 'Complete sessões de treino',
      tier: 'BLOQUEADA',
      state: 'progresso',
      progressLabel: '7 de 10 treinos',
      nextLabel: 'PRÓX. BRONZE',
      percent: 70,
    },
    {
      id: 'abdomen',
      title: 'É pra Trincar',
      description: 'Séries de abdômen concluídas',
      tier: 'BLOQUEADA',
      state: 'bloqueada',
      progressLabel: '0 de 30 séries',
      nextLabel: 'PRÓX. BRONZE',
      percent: 0,
    },
  ] satisfies MeteMarchaAchievement[],
  chart: {
    exercise: 'Supino reto com barra',
    sessions: [
      { label: 'S1', load: 62.5, reps: 10 },
      { label: 'S2', load: 65, reps: 9 },
      { label: 'S3', load: 67.5, reps: 9 },
      { label: 'S4', load: 67.5, reps: 8 },
      { label: 'S5', load: 70, reps: 8 },
      { label: 'S6', load: 72.5, reps: 8 },
      { label: 'S7', load: 72.5, reps: 7 },
      { label: 'S8', load: 75, reps: 6 },
    ] satisfies MeteMarchaChartSession[],
    weeklyVolume: [
      { label: 'S1', volume: 7800 },
      { label: 'S2', volume: 8450 },
      { label: 'S3', volume: 8900 },
      { label: 'S4', volume: 8650 },
      { label: 'S5', volume: 9200 },
      { label: 'S6', volume: 9750 },
      { label: 'S7', volume: 10100 },
      { label: 'S8', volume: 10900 },
    ] satisfies MeteMarchaWeekVolume[],
  },
  insight: {
    title: 'Sugestão da IA',
    exercise: 'Tríceps na polia',
    body: 'Mesma carga há 3 sessões (25 kg). Busque +1 rep na última série antes de subir — ou repita com os 60 s completos.',
    evidence: ['25 × 12', '25 × 11', '25 × 12'],
    source: 'A partir das suas últimas sessões deste exercício',
    disclaimer: 'Sugestão para você avaliar — não é diagnóstico médico nem resultado garantido.',
    applyLabel: 'Anotar meta',
    appliedLabel: 'Meta anotada',
    dismissLabel: 'Dispensar',
    dismissedLabel: 'Insight dispensado nesta demonstração.',
    fatigue: {
      tag: 'FADIGA · LEITURA LOCAL',
      body: 'Volume em alta sem queda nas séries. Fadiga em atenção: descanso como está.',
      chips: ['RPE médio 7,4', 'Volume +12%'],
      source: 'Leitura automática do progresso · exemplo',
    },
  },
  squad: {
    name: 'Squad Madrugada',
    podium: [
      { name: 'Marina', initials: 'M', sessions: 5, pro: true },
      { name: 'Você', initials: 'V', sessions: 4, pro: true, you: true },
      { name: 'Theo', initials: 'T', sessions: 4, pro: false },
    ] satisfies MeteMarchaSquadMember[],
    feedPost: {
      author: 'Marina',
      initials: 'M',
      when: 'há 2h',
      pro: true,
      caption: 'Treino A fechado · peito e tríceps.',
      meta: 'Treino A · 5 exercícios · 38 min',
    },
    reactions: [
      { id: 'clap', label: 'Boa série', count: 3 },
      { id: 'fire', label: 'Força', count: 2 },
      { id: 'heart', label: 'Foco', count: 1 },
    ] satisfies MeteMarchaReaction[],
    publishedNote: 'Seu relatório entrou no feed · visível por 24h · exemplo',
    showcase: {
      name: 'Você',
      initials: 'V',
      achievements: '3/13',
      streak: '4 sem',
      highlightTitle: 'Monstro do Supino',
      highlightTier: 'OURO',
      note: 'Sem peso, medidas, datas — só você ativa.',
    },
  },
  screens: [
    {
      id: 'treino',
      label: 'Treino',
      status: 'Sessão em andamento',
      statusTone: 'accent' as const,
      caption: 'Salva a série, inicia o descanso e continua funcionando offline.',
    },
    {
      id: 'conquista',
      label: 'Ouro',
      status: 'Nova conquista de ouro',
      statusTone: 'accent' as const,
      caption: 'Ao bater a meta, a medalha de ouro desbloqueia — bronze, prata e ouro.',
    },
    {
      id: 'grafico',
      label: 'Gráfico',
      status: 'Evolução por exercício',
      statusTone: 'green' as const,
      caption: 'Carga, 1RM estimado e PR por exercício, com o volume da semana logo abaixo.',
    },
    {
      id: 'ia',
      label: 'IA',
      status: 'Insight do histórico',
      statusTone: 'green' as const,
      caption: 'A IA sugere um ajuste a partir das suas sessões. Sugestão sua, não prescrição.',
    },
    {
      id: 'squad',
      label: 'Squad',
      status: 'Feed 24h · vitrine opt-in',
      statusTone: 'green' as const,
      caption: 'Feed de 24h com reações e a semana do squad; a vitrine Pro dourada só para quem ativa.',
    },
    {
      id: 'concluido',
      label: 'Concluído',
      status: 'Salvo no aparelho',
      statusTone: 'green' as const,
      caption: 'Resumo com volume acima da sessão anterior e a conquista recém-desbloqueada.',
    },
  ] satisfies {
    id: MeteMarchaScreenId
    label: string
    status: string
    statusTone: 'accent' | 'green'
    caption: string
  }[],
}

export const cronflowPreview = {
  ariaLabel:
    'Réplica interativa da interface web do CronFlow, com quadro Kanban de tarefas, telemetria e stream de execução ao vivo',
  workspace: 'Produção SaaS',
  planBadge: 'PRO',
  columns: [
    { id: 'scheduled', title: 'Scheduled' },
    { id: 'executing', title: 'Executing' },
    { id: 'success', title: 'Success' },
    { id: 'failed', title: 'Failed' },
  ] as const,
  kpis: [
    { label: 'Volume (24h)', value: '1.482', note: '99,1% sucesso', tone: 'indigo' as const },
    { label: 'Sucessos', value: '1.469', note: 'HTTP < 400', tone: 'emerald' as const },
    { label: 'Latência Média', value: '118ms', note: 'pico 310ms', tone: 'purple' as const },
    { label: 'Workers Asynq', value: '50', note: 'lock Redis ativo', tone: 'cyan' as const },
  ],
  buckets: [
    { time: '14:00', volume: 185, success: 184, failed: 1, latencyMs: 112 },
    { time: '14:30', volume: 210, success: 210, failed: 0, latencyMs: 108 },
    { time: '15:00', volume: 240, success: 237, failed: 3, latencyMs: 134 },
    { time: '15:30', volume: 196, success: 192, failed: 4, latencyMs: 148 },
    { time: '16:00', volume: 224, success: 224, failed: 0, latencyMs: 114 },
    { time: '16:30', volume: 268, success: 266, failed: 2, latencyMs: 109 },
  ] satisfies CronMetricBucket[],
  recentActivity: [
    {
      job: 'Sync Cobrança Pix',
      url: 'POST /v1/billing/reconcile',
      status: 'success',
      when: '16:45:12',
      duration: '118ms',
      attempt: 1,
    },
    {
      job: 'Relatório Diário ERP',
      url: 'POST /v1/reports/daily',
      status: 'success',
      when: '16:42:00',
      duration: '164ms',
      attempt: 1,
    },
    {
      job: 'Webhook Nota Fiscal',
      url: 'POST /v1/fiscal/emit',
      status: 'failed',
      when: '16:40:09',
      duration: '308ms',
      attempt: 2,
    },
  ] satisfies CronActivityRow[],
}

export const cronflowSequence: CronSequenceFrame[] = [
  {
    label: 'Tick do Scheduler (30s)',
    statusBadge: 'Scheduler 30s · Lock Redis',
    activeWorkers: '4/50 goroutines',
    selectedJobId: 'j-billing',
    streamElapsed: '00:00.00',
    streamStatus: 'AGENDADO',
    jobs: [
      {
        id: 'j-billing',
        name: 'Sync Cobrança Pix',
        method: 'POST',
        url: 'https://api.empresa.com.br/v1/billing/reconcile',
        schedule: 'A cada 5 min',
        column: 'scheduled',
        nextRun: 'Próxima: 16:45',
        chained: true,
        alertStatus: 'ok',
      },
      {
        id: 'j-erp',
        name: 'Relatório Diário ERP',
        method: 'POST',
        url: 'https://erp.interno.dev/hooks/daily-close',
        schedule: 'Todo dia às 18:00',
        column: 'success',
        nextRun: 'Próxima: 18:00',
        alertStatus: 'ok',
        latencyMs: 164,
      },
      {
        id: 'j-cleanup',
        name: 'Purge Sessões Expiradas',
        method: 'GET',
        url: 'https://auth.app.dev/internal/purge',
        schedule: 'A cada 15 min',
        column: 'scheduled',
        nextRun: 'Próxima: 16:50',
        alertStatus: 'none',
      },
      {
        id: 'j-fiscal',
        name: 'Webhook Nota Fiscal',
        method: 'POST',
        url: 'https://sefaz-gw.parceiro.io/v2/nfe',
        schedule: 'A cada 10 min',
        column: 'failed',
        nextRun: 'Retentativa 2/3',
        retryLabel: 'Backoff 30s',
        alertStatus: 'error',
      },
    ],
    streamSteps: [
      {
        time: '16:45:00.012',
        tone: 'info',
        text: '📡 [Scheduler] Tick 30s • 1 job elegível (next_run_at <= NOW)',
        detail: 'Lock distribuído Redis adquirido · Enfileirado em asynq:default',
      },
    ],
    responsePreview: 'Aguardando disparo do Worker Asynq…',
  },
  {
    label: 'Execução HTTP ao Vivo',
    statusBadge: 'Worker executando · SSRF ativo',
    activeWorkers: '12/50 goroutines',
    selectedJobId: 'j-billing',
    streamElapsed: '00:00.084',
    streamStatus: 'EXECUTANDO',
    jobs: [
      {
        id: 'j-billing',
        name: 'Sync Cobrança Pix',
        method: 'POST',
        url: 'https://api.empresa.com.br/v1/billing/reconcile',
        schedule: 'A cada 5 min',
        column: 'executing',
        nextRun: 'Executando ao vivo...',
        chained: true,
        alertStatus: 'ok',
      },
      {
        id: 'j-erp',
        name: 'Relatório Diário ERP',
        method: 'POST',
        url: 'https://erp.interno.dev/hooks/daily-close',
        schedule: 'Todo dia às 18:00',
        column: 'success',
        nextRun: 'Próxima: 18:00',
        alertStatus: 'ok',
        latencyMs: 164,
      },
      {
        id: 'j-cleanup',
        name: 'Purge Sessões Expiradas',
        method: 'GET',
        url: 'https://auth.app.dev/internal/purge',
        schedule: 'A cada 15 min',
        column: 'scheduled',
        nextRun: 'Próxima: 16:50',
        alertStatus: 'none',
      },
      {
        id: 'j-fiscal',
        name: 'Webhook Nota Fiscal',
        method: 'POST',
        url: 'https://sefaz-gw.parceiro.io/v2/nfe',
        schedule: 'A cada 10 min',
        column: 'failed',
        nextRun: 'Retentativa 2/3',
        retryLabel: 'Backoff 30s',
        alertStatus: 'error',
      },
    ],
    streamSteps: [
      {
        time: '16:45:00.012',
        tone: 'info',
        text: '📡 [Scheduler/API] Enfileirando "Sync Cobrança Pix"',
        detail: 'Queue: asynq:default • Schedule: */5 * * * * • Timezone: America/Sao_Paulo',
      },
      {
        time: '16:45:00.038',
        tone: 'worker',
        text: '⚡ [Worker Engine] Goroutine alocada · Lock Redis (ttl: 40s)',
        detail: 'DNS Lookup verificado · IP público válido (SSRF Filter: ACTIVE)',
      },
      {
        time: '16:45:00.064',
        tone: 'dispatch',
        text: '🌐 [HTTP Client] POST https://api.empresa.com.br/v1/billing/reconcile',
        detail: 'Timeout: 30s · Assinatura HMAC-SHA256 anexada',
      },
    ],
    responsePreview: 'Aguardando resposta HTTP do destino…',
  },
  {
    label: 'Retry Exponencial + Alerta',
    statusBadge: 'Falha 502 · Backoff 30s',
    activeWorkers: '8/50 goroutines',
    selectedJobId: 'j-fiscal',
    streamElapsed: '00:00.308',
    streamStatus: 'FALHOU (2/3)',
    jobs: [
      {
        id: 'j-billing',
        name: 'Sync Cobrança Pix',
        method: 'POST',
        url: 'https://api.empresa.com.br/v1/billing/reconcile',
        schedule: 'A cada 5 min',
        column: 'success',
        nextRun: 'Próxima: 16:50',
        chained: true,
        alertStatus: 'ok',
        latencyMs: 118,
      },
      {
        id: 'j-erp',
        name: 'Relatório Diário ERP',
        method: 'POST',
        url: 'https://erp.interno.dev/hooks/daily-close',
        schedule: 'Todo dia às 18:00',
        column: 'success',
        nextRun: 'Próxima: 18:00',
        alertStatus: 'ok',
        latencyMs: 164,
      },
      {
        id: 'j-cleanup',
        name: 'Purge Sessões Expiradas',
        method: 'GET',
        url: 'https://auth.app.dev/internal/purge',
        schedule: 'A cada 15 min',
        column: 'scheduled',
        nextRun: 'Próxima: 16:50',
        alertStatus: 'none',
      },
      {
        id: 'j-fiscal',
        name: 'Webhook Nota Fiscal',
        method: 'POST',
        url: 'https://sefaz-gw.parceiro.io/v2/nfe',
        schedule: 'A cada 10 min',
        column: 'failed',
        nextRun: 'Retentativa 2/3 · 30s',
        retryLabel: 'Backoff 15s → 30s → 60s',
        alertStatus: 'error',
      },
    ],
    streamSteps: [
      {
        time: '16:45:10.014',
        tone: 'dispatch',
        text: '🌐 [HTTP Client] POST https://sefaz-gw.parceiro.io/v2/nfe',
        detail: 'Tentativa 2/3 · Timeout: 30s · SSRF Filter: ACTIVE',
      },
      {
        time: '16:45:10.322',
        tone: 'failed',
        text: '⚠️ [HTTP Erro] Status 502 Bad Gateway em 308ms',
        detail: 'Backoff agendado para +30s · Próximo job da pipeline bloqueado',
      },
    ],
    responsePreview: 'HTTP 502 · {"error":"upstream_timeout"} · Retentativa automática em 30s',
  },
  {
    label: '200 OK · Pipeline Encadeada',
    statusBadge: '200 OK · Próximo job disparado',
    activeWorkers: '6/50 goroutines',
    selectedJobId: 'j-billing',
    streamElapsed: '00:00.118',
    streamStatus: 'SUCESSO',
    jobs: [
      {
        id: 'j-billing',
        name: 'Sync Cobrança Pix',
        method: 'POST',
        url: 'https://api.empresa.com.br/v1/billing/reconcile',
        schedule: 'A cada 5 min',
        column: 'success',
        nextRun: 'Próxima: 16:50',
        chained: true,
        alertStatus: 'ok',
        latencyMs: 118,
      },
      {
        id: 'j-erp',
        name: 'Relatório Diário ERP',
        method: 'POST',
        url: 'https://erp.interno.dev/hooks/daily-close',
        schedule: 'Todo dia às 18:00',
        column: 'executing',
        nextRun: 'Encadeado via next_job_id',
        alertStatus: 'ok',
      },
      {
        id: 'j-cleanup',
        name: 'Purge Sessões Expiradas',
        method: 'GET',
        url: 'https://auth.app.dev/internal/purge',
        schedule: 'A cada 15 min',
        column: 'scheduled',
        nextRun: 'Próxima: 16:50',
        alertStatus: 'none',
      },
      {
        id: 'j-fiscal',
        name: 'Webhook Nota Fiscal',
        method: 'POST',
        url: 'https://sefaz-gw.parceiro.io/v2/nfe',
        schedule: 'A cada 10 min',
        column: 'failed',
        nextRun: 'Alerta enviado (Discord)',
        alertStatus: 'error',
      },
    ],
    streamSteps: [
      {
        time: '16:45:00.064',
        tone: 'dispatch',
        text: '🌐 [HTTP Client] POST https://api.empresa.com.br/v1/billing/reconcile',
        detail: 'DNS verificado · SSRF Filter: ACTIVE',
      },
      {
        time: '16:45:00.182',
        tone: 'success',
        text: '🎉 [HTTP Resposta] Status 200 OK recebido em 118ms',
        detail: 'Validação $.ok == true aprovada · Próximo job (Relatório Diário ERP) enfileirado',
      },
    ],
    responsePreview: 'HTTP 200 OK · {"ok":true,"reconciled":42} · Chained → Relatório Diário ERP',
  },
]

export const terminal = {
  ariaLabel: 'Réplica interativa da interface do Valete no terminal, com cartas Dev e QA e Central do Projeto',
  task: 'implementar o parser e os testes',
  taskId: 't-0142',
  attemptTotal: 3,
  version: 'Valete 1.1.3',
  tagline: 'orquestra Dev ↔ QA',
  projectPath: '~/projetos/cartada-core',
  cards: {
    dev: { name: 'DEV', adapter: 'CLAUDE', suit: '♥' },
    qa: { name: 'QA', adapter: 'AGY', suit: '♠' },
  },
  hub: {
    title: 'central do projeto',
    profile: 'desempenho',
    profilesSaved: '(salvos: economico, desempenho)',
    qaMemory: '3 entrega(s) na memória do QA',
    tasks: '12 registrada(s)',
    devLine: 'claude (claude-sonnet-4-6)',
    qaLine: 'agy (gemini-4-hydrogen-medium)',
    actions: [
      { key: 'n', symbol: '▶', label: 'Iniciar nova tarefa agora', view: 'run' as const, note: '' },
      {
        key: 'c',
        symbol: '≡',
        label: 'Contextos: Projeto, Dev ♥ e QA ♠',
        view: null,
        note: '✦ Projeto (context.md) · ♥ Dev (dev-context.md) · ♠ QA (qa-context.md)',
      },
      {
        key: 'p',
        symbol: '⇄',
        label: 'Perfis e modelos',
        view: null,
        note: 'Perfil ativo: desempenho · Dev claude-sonnet-4-6 ↔ QA gemini-4-hydrogen-medium',
      },
      {
        key: '?',
        symbol: '?',
        label: 'Guia rápido de uso',
        view: null,
        note: '1. Dev grava brief.md → 2. QA inspeciona arquivos e testes → 3. Aprova ou devolve report.md',
      },
    ],
  },
}

export const valeteSequence: ValeteState[] = [
  {
    state: 'RUNNING',
    headerStatus: 'DEV ♥ trabalhando',
    attempt: 1,
    totalTime: '00:04',
    active: 'dev',
    dev: {
      state: 'RUNNING',
      liveTokens: '1.4k tok',
      elapsed: '00:04',
      logs: [
        { text: '── tentativa 1 ──', tone: 'mark' },
        { text: '· pensando · ~420', tone: 'thinking' },
        { text: 'editou parser.go e parser_test.go', tone: 'tool' },
      ],
      model: 'claude-sonnet-4-6',
      effort: 'médio',
      quota: 'Claude/GPT 5h 88% · 7d 94%',
      tokens: '1420 (cache 680)',
      attempts: 1,
      recentNote: 'escrevendo lexer e casos de teste iniciais',
    },
    qa: {
      state: 'IDLE',
      elapsed: '00:00',
      logs: [{ text: 'espera o Dev terminar o turno…', tone: 'mark' }],
      model: 'gemini-4-hydrogen-medium',
      effort: 'médio',
      quota: 'Gemini 5h 94% · 7d 98%',
      tokens: '0',
      attempts: 0,
      recentNote: '—',
    },
    devResultLine: 'turno 1 em andamento · escrevendo brief.md…',
    diff: [{ kind: 'ctx', text: 'Aguardando brief.md para inspecionar o diff do git.' }],
  },
  {
    state: 'WAITING',
    headerStatus: 'QA ♠ trabalhando',
    attempt: 1,
    totalTime: '00:09',
    active: 'qa',
    dev: {
      state: 'COMPLETED',
      elapsed: '00:06',
      logs: [
        { text: '── tentativa 1 ──', tone: 'mark' },
        { text: 'Parser implementado com testes unitários.', tone: 'text' },
        { text: '✓ turno concluído · 1840 tokens', tone: 'mark' },
      ],
      model: 'claude-sonnet-4-6',
      effort: 'médio',
      quota: 'Claude/GPT 5h 87% · 7d 94%',
      tokens: '1840 (cache 890)',
      attempts: 1,
      recentNote: 'brief.md gravado em .valete/tasks/t-0142',
    },
    qa: {
      state: 'RUNNING',
      liveTokens: '640 tok',
      elapsed: '00:03',
      logs: [
        { text: '── tentativa 1 ──', tone: 'mark' },
        { text: '· pensando · ~280', tone: 'thinking' },
        { text: 'rodou go test ./...', tone: 'tool' },
      ],
      model: 'gemini-4-hydrogen-medium',
      effort: 'médio',
      quota: 'Gemini 5h 93% · 7d 98%',
      tokens: '640',
      attempts: 1,
      recentNote: 'validando brief.md e cobertura de casos de borda',
    },
    devResultLine: 'Parser implementado e registrado em brief.md.',
    diff: [
      { kind: 'head', text: '+++ b/parser.go' },
      { kind: 'hunk', text: '@@ -12,4 +12,8 @@ func ParseTokens(src []byte) ([]Token, error) {' },
      { kind: 'add', text: '+     return scanStream(bytes.NewReader(src))' },
    ],
  },
  {
    state: 'RUNNING',
    headerStatus: 'DEV ♥ trabalhando',
    attempt: 2,
    totalTime: '00:13',
    active: 'dev',
    dev: {
      state: 'RUNNING',
      liveTokens: '2.1k tok',
      elapsed: '00:04',
      logs: [
        { text: '── tentativa 2 ──', tone: 'mark' },
        { text: '· pensando · ~510', tone: 'thinking' },
        { text: 'corrigindo guarda de EOF em parser.go', tone: 'tool' },
      ],
      model: 'claude-sonnet-4-6',
      effort: 'médio',
      quota: 'Claude/GPT 5h 85% · 7d 93%',
      tokens: '2140 (cache 1020)',
      attempts: 2,
      recentNote: 'QA reprovou tentativa 1: faltou tratar entrada vazia',
    },
    qa: {
      state: 'FAILED',
      elapsed: '00:04',
      logs: [
        { text: '── tentativa 1 ──', tone: 'mark' },
        { text: '✗ QA reprovou (2 itens em report.md)', tone: 'error' },
        { text: 'status: failed · aguardando nova tentativa', tone: 'mark' },
      ],
      model: 'gemini-4-hydrogen-medium',
      effort: 'médio',
      quota: 'Gemini 5h 92% · 7d 97%',
      tokens: '780',
      attempts: 1,
      recentNote: 'TestParseEmptyInput retornou nil sem erro',
    },
    devResultLine: 'QA reprovou a tentativa 1; corrigindo 2 itens de report.md.',
    diff: [
      { kind: 'head', text: '--- a/report.md (tentativa 1)' },
      { kind: 'del', text: '- ParseTokens(nil) retornou nil em vez de ErrEmptyInput' },
      { kind: 'ctx', text: '  Dev aplicando correção e adicionando teste de regressão' },
    ],
  },
  {
    state: 'WAITING',
    headerStatus: 'QA ♠ trabalhando',
    attempt: 2,
    totalTime: '00:19',
    active: 'qa',
    dev: {
      state: 'COMPLETED',
      elapsed: '00:07',
      logs: [
        { text: '── tentativa 2 ──', tone: 'mark' },
        { text: 'Entrada vazia e EOF tratados com testes.', tone: 'text' },
        { text: '✓ turno concluído · 2410 tokens', tone: 'mark' },
      ],
      model: 'claude-sonnet-4-6',
      effort: 'médio',
      quota: 'Claude/GPT 5h 84% · 7d 93%',
      tokens: '2410 (cache 1120)',
      attempts: 2,
      recentNote: 'brief.md atualizado com os novos testes',
    },
    qa: {
      state: 'RUNNING',
      liveTokens: '920 tok',
      elapsed: '00:03',
      logs: [
        { text: '── tentativa 2 ──', tone: 'mark' },
        { text: '· pensando · ~190', tone: 'thinking' },
        { text: 'rodou go test ./... (14/14 ok)', tone: 'tool' },
      ],
      model: 'gemini-4-hydrogen-medium',
      effort: 'médio',
      quota: 'Gemini 5h 91% · 7d 97%',
      tokens: '920',
      attempts: 2,
      recentNote: 'validando correções da tentativa 2',
    },
    devResultLine: 'Guarda de entrada vazia + 3 testes novos gravados em brief.md.',
    diff: [
      { kind: 'head', text: '+++ b/parser.go' },
      { kind: 'hunk', text: '@@ -12,4 +12,7 @@ func ParseTokens(src []byte) ([]Token, error) {' },
      { kind: 'add', text: '+     if len(src) == 0 { return nil, ErrEmptyInput }' },
    ],
  },
  {
    state: 'COMPLETED',
    headerStatus: 'COMPLETED',
    attempt: 2,
    totalTime: '00:22',
    active: 'qa',
    dev: {
      state: 'COMPLETED',
      elapsed: '00:07',
      logs: [
        { text: '── tentativa 2 ──', tone: 'mark' },
        { text: 'Parser e 14 testes unitários entregues.', tone: 'text' },
        { text: '✓ turno concluído · 2410 tokens', tone: 'mark' },
      ],
      model: 'claude-sonnet-4-6',
      effort: 'médio',
      quota: 'Claude/GPT 5h 84% · 7d 93%',
      tokens: '2410 (cache 1120)',
      attempts: 2,
      recentNote: 'entregue e aprovado na tentativa 2',
    },
    qa: {
      state: 'COMPLETED',
      elapsed: '00:05',
      logs: [
        { text: '── tentativa 2 ──', tone: 'mark' },
        { text: 'status: passed · 14/14 testes ok', tone: 'text' },
        { text: '✓ turno concluído · 920 tokens', tone: 'mark' },
      ],
      model: 'gemini-4-hydrogen-medium',
      effort: 'médio',
      quota: 'Gemini 5h 91% · 7d 97%',
      tokens: '920',
      attempts: 2,
      recentNote: 'memória do QA atualizada para próximas tarefas',
    },
    devResultLine: 'Parser concluído com guarda de EOF e 14/14 testes aprovados.',
    diff: [
      { kind: 'head', text: '@@ -12,5 +12,8 @@ func ParseTokens(src []byte) ([]Token, error) {' },
      { kind: 'add', text: '+     if len(src) == 0 { return nil, ErrEmptyInput }' },
      { kind: 'del', text: '-     return parseLegacy(src)' },
    ],
  },
]

export const process = {
  title: 'Como trabalhamos',
  description:
    'Cada projeto da CARTADA segue quatro etapas com entregáveis e critérios de aceite definidos antes de qualquer linha de código: Diagnóstico do processo e sistemas atuais, Arquitetura e cronograma das entregas, Construção em ciclos curtos revisados e Operação com implantação, treinamento e suporte contínuo.',
  steps: [
    {
      title: 'Diagnóstico',
      description:
        'Entendemos o processo, as pessoas e os sistemas que já existem. O resultado é um escopo escrito.',
    },
    {
      title: 'Arquitetura',
      description:
        'Definimos a solução, as integrações, o cronograma e os critérios de aceite de cada entrega.',
    },
    {
      title: 'Construção',
      description:
        'Entregas curtas e revisadas, com acesso ao andamento durante todo o projeto.',
    },
    {
      title: 'Operação',
      description:
        'Implantação, treinamento e suporte contínuo depois que o sistema entra no ar.',
    },
  ] satisfies Step[],
}

export const contact = {
  kicker: 'Pedir consultoria',
  title: 'Precisa de um sistema? Comece por uma conversa.',
  description:
    'Conte o que sua empresa precisa resolver. A CARTADA analisa o processo, os gargalos e as integrações necessárias e responde em até 2 dias úteis com perguntas técnicas — não com um orçamento genérico. A primeira conversa é sem compromisso e antecede qualquer proposta com escopo, prazo e critérios de aceite.',
  points: [
    'Retorno em até 2 dias úteis',
    'Diagnóstico inicial antes de qualquer proposta',
    'Proposta com escopo, prazo e critérios de aceite',
  ],
  emailPrefix: 'Prefere escrever direto?',
  form: {
    nome: { label: 'Nome', error: 'Informe seu nome.' },
    empresa: { label: 'Empresa' },
    email: { label: 'E-mail', error: 'Informe um e-mail válido.' },
    tel: { label: 'WhatsApp ou telefone', hint: 'opcional' },
    tipo: { label: 'O que você precisa', error: 'Escolha o tipo de projeto.' },
    prazo: { label: 'Prazo desejado' },
    desc: {
      label: 'Conte sobre o projeto',
      placeholder:
        'Qual processo ou problema o sistema deve resolver? Quem vai usar? Já existe algum sistema hoje?',
      error: 'Descreva o projeto com pelo menos 15 caracteres.',
      helper: 'Mínimo de 15 caracteres.',
      counter: (length: number) => `${length} caracteres`,
    },
    submit: 'Pedir consultoria',
    privacy: 'Usamos seus dados só para responder a este contato.',
    consentPrefix: 'Li e concordo com a',
    consentLink: 'Política de Privacidade',
    consentSuffix: 'para que a CARTADA responda a este contato.',
    consentError: 'Confirme o consentimento com a Política de Privacidade para continuar.',
    summaryError: 'Preencha os campos destacados para continuar.',
  },
  done: {
    title: 'Pedido pronto para envio.',
    description:
      'Envie a mensagem abaixo pelo seu e-mail. Se o botão não abrir seu programa de e-mail, copie o texto e mande para',
    mailButton: 'Enviar por e-mail',
    copyButton: 'Copiar mensagem',
    copiedButton: 'Copiado',
    copyErrorButton: 'Selecione e copie o texto acima',
    editButton: 'Editar pedido',
  },
}

export const tipos = [
  'Sistema sob medida',
  'Sistema de gestão / ERP',
  'Automação de processos',
  'Aplicativo web ou mobile',
  'APIs e integrações',
  'Ferramentas e automação com IA',
  'Consultoria técnica',
  'Outro',
]

export const prazos = [
  'Ainda não sei',
  'Até 1 mês',
  '1 a 3 meses',
  '3 a 6 meses',
  'Mais de 6 meses',
]

export const initialContactValues: ContactValues = {
  nome: '',
  empresa: '',
  email: '',
  tel: '',
  tipo: tipos[0],
  prazo: prazos[0],
  desc: '',
}

export const formLimits = {
  descMin: 15,
  storageKey: 'cartada-pedido:v1',
  debounceMs: 300,
  mailtoMaxChars: 1800,
}

export const footer = {
  tagline: 'Sistemas e Tecnologia',
  copyright: (year: number) => `© ${year} CARTADA · Brasil`,
  /**
   * Placeholders estruturados: publicar apenas dados reais.
   * TODO: preencher CNPJ, e-mail definitivo e links oficiais antes do lançamento.
   */
  /** Vazio = linha oculta no rodapé. Preencher com o CNPJ real quando existir. */
  cnpj: '',
  emailLabel: 'E-mail',
  linksLabel: 'Links',
  privacyLabel: 'Política de Privacidade',
  links: [
    { label: 'GitHub', href: 'https://github.com/TheCartada', external: true },
    { label: 'CronFlow', href: 'https://cronflow.thecartada.com.br/', external: true },
    { label: 'Valete', href: 'https://valete.thecartada.com.br/', external: true },
    { label: 'RVC', href: 'https://rvc.thecartada.com.br/', external: true },
    { label: 'Mete Marcha', href: '#mete-marcha' },
    { label: 'Privacidade — Mete Marcha', href: '/mete-marcha/privacidade' },
  ] satisfies FooterLink[],
}

export const privacyPolicy = {
  kicker: 'CARTADA · Privacidade',
  title: 'Política de Privacidade',
  closeLabel: 'Fechar política de privacidade',
  sections: [
    {
      heading: 'Dados informados no formulário',
      body: 'Coletamos apenas os dados que você preenche voluntariamente no pedido de consultoria: nome, empresa (opcional), e-mail, WhatsApp ou telefone (opcional), tipo de projeto, prazo desejado e descrição do projeto.',
    },
    {
      heading: 'Como o rascunho funciona',
      body: 'Enquanto você escreve, um rascunho temporário fica salvo somente no navegador (localStorage) para evitar perda do texto. O site não envia seus dados automaticamente a servidores de terceiros nem a listas de marketing.',
    },
    {
      heading: 'Finalidade exclusiva',
      body: 'Quando você confirma e envia a mensagem por e-mail, usamos essas informações exclusivamente para analisar sua demanda, responder com perguntas técnicas e elaborar diagnóstico ou proposta.',
    },
    {
      heading: 'Seus direitos (LGPD)',
      body: 'Você pode solicitar confirmação de tratamento, correção ou exclusão das mensagens trocadas conosco a qualquer momento pelo canal oficial de e-mail.',
    },
  ],
  contactPrefix: 'Dúvidas ou solicitações sobre seus dados:',
}
