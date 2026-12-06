export type DiamondPosition = 'top' | 'right' | 'bottom' | 'left' | 'none'
export type MarkVariant = 'brand' | 'mono' | 'accent' | 'outline'

export type NavItem = { href: string; label: string }

export type Service = {
  title: string
  description: string
  mark: { variant: MarkVariant; accent: DiamondPosition; rotated?: boolean }
}

export type Step = { title: string; description: string }

export type ValeteState = {
  state: string
  attempt: number
  dev: string
  qa: string
  active: 'dev' | 'qa' | null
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

/**
 * TODO: trocar e-mail ao trocar de domínio.
 * O domínio cartada.com.br está registrado desde 17/10/2010, mas não resolve.
 * Este e-mail é provisório e não pode ser o final no lançamento.
 * Pode ser sobrescrito por VITE_CONTACT_EMAIL sem mexer no código.
 */
export const CONTACT_EMAIL =
  (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || 'contato@cartada.com.br'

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
    description:
      'Sistemas desenhados para o seu processo, não o contrário. Do levantamento de requisitos à entrega em produção.',
    mark: { variant: 'brand', accent: 'right' },
  },
  {
    title: 'Sistemas empresariais',
    description:
      'Gestão, financeiro, estoque, atendimento e integrações com o ERP que você já usa.',
    mark: { variant: 'mono', accent: 'right' },
  },
  {
    title: 'Automação de processos',
    description:
      'Fluxos que eliminam planilhas e retrabalho, com aprovações, registros e auditoria.',
    mark: { variant: 'accent', accent: 'top' },
  },
  {
    title: 'Aplicações web, desktop e mobile',
    description: 'Interfaces claras para quem opera todos os dias, em qualquer dispositivo.',
    mark: { variant: 'outline', accent: 'right', rotated: true },
  },
  {
    title: 'APIs e infraestrutura',
    description:
      'Backends, integrações, filas, bancos de dados e ambientes de nuvem preparados para crescer.',
    mark: { variant: 'mono', accent: 'bottom' },
  },
  {
    title: 'Consultoria técnica',
    description:
      'Arquitetura, revisão de código, ferramentas para desenvolvedores e apoio a equipes internas.',
    mark: { variant: 'accent', accent: 'left', rotated: true },
  },
]

export const projects = {
  title: 'Cartada Projects',
  description:
    'Produtos que a CARTADA constrói e mantém. Eles nascem dos problemas que resolvemos no dia a dia de engenharia e servem de prova do nosso jeito de construir software.',
  feature: {
    tags: ['Projeto 01', 'Go · CLI', 'v1.1.3'],
    name: 'Valete',
    summary:
      'Orquestrador de agentes de IA em dois papéis, Dev e QA, que trabalham por troca de arquivos até a entrega ser aprovada.',
    facts: [
      {
        strong: 'Dev implementa, QA revisa.',
        text: 'O QA lê o resumo, inspeciona arquivos e testes e aprova ou devolve com os problemas listados.',
        accent: false,
      },
      {
        strong: 'Não chama modelo diretamente.',
        text: 'Quem fala com o modelo são adaptadores, hoje para Antigravity (agy) e Claude Code.',
        accent: false,
      },
      {
        strong: 'Memória de QA por projeto.',
        text: 'O QA lembra entregas anteriores e cobra regressões; o Dev começa limpo a cada tarefa.',
        accent: false,
      },
      {
        strong: 'Painel interativo no terminal,',
        text: 'com cartas por papel, telemetria, cota e o diff final da tarefa.',
        accent: true,
      },
    ],
    flow: ['IDLE', 'RUNNING', 'WAITING', 'COMPLETED'],
    flowLabel: 'Estados de uma tarefa',
    githubLabel: 'Ver no GitHub',
    githubHref: 'https://github.com/janGustavo/valete',
    ctaLabel: 'Quero algo assim',
    ctaTipo: 'Ferramentas e automação com IA',
  },
  nextSlots: [
    { label: 'Projeto 02', text: 'Em desenvolvimento.' },
    {
      label: 'Seu projeto',
      text: 'O próximo sistema da lista pode ser o da sua empresa.',
      linkLabel: 'Converse com a gente.',
    },
  ] as ProjectSlot[],
}

export const terminal = {
  ariaLabel: 'Exemplo do painel do Valete no terminal, com as cartas Dev e QA',
  command: [
    '$ valete run --goal "implementar o parser e os testes" \\',
    '    --dev claude --qa agy --tui',
  ],
  labels: { tarefa: 'tarefa', tentativa: 'tentativa', estado: 'estado' },
  task: 't-0142',
  attemptTotal: 3,
  cards: {
    dev: { name: 'Dev', suit: '♥' },
    qa: { name: 'QA', suit: '♠' },
  },
}

export const valeteSequence: ValeteState[] = [
  {
    state: 'RUNNING',
    attempt: 1,
    dev: 'implementando…',
    qa: 'aguardando brief.md',
    active: 'dev',
  },
  { state: 'WAITING', attempt: 1, dev: 'brief.md gravado', qa: 'revisando testes…', active: 'qa' },
  {
    state: 'RUNNING',
    attempt: 2,
    dev: 'corrigindo 2 problemas',
    qa: 'status: failed',
    active: 'dev',
  },
  { state: 'WAITING', attempt: 2, dev: 'brief.md gravado', qa: 'revisando testes…', active: 'qa' },
  { state: 'COMPLETED', attempt: 2, dev: 'entregue', qa: 'status: passed', active: null },
]

export const process = {
  title: 'Como trabalhamos',
  description:
    'Cada projeto passa pelas mesmas quatro etapas, com entregáveis e critérios de aceite definidos antes de qualquer linha de código.',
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
    'Conte o que sua empresa precisa resolver. Respondemos com perguntas técnicas, não com um orçamento genérico. A primeira conversa é sem compromisso.',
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
  cnpj: 'CNPJ: a publicar',
  emailLabel: 'E-mail',
  linksLabel: 'Links',
  links: [
    { label: 'GitHub', href: 'https://github.com/janGustavo', external: true },
    { label: 'Valete', href: 'https://github.com/janGustavo/valete', external: true },
  ] satisfies FooterLink[],
}
