# cartada-page

Site institucional da **CARTADA — Sistemas e Tecnologia**.

## Stack

- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vite.dev/)
- [Motion](https://motion.dev/)

## Pré-requisitos

- Node.js
- npm

## Instalação e uso

```bash
# Instalar dependências
npm install

# Rodar servidor de desenvolvimento
npm run dev

# Gerar build de produção (checagem TypeScript + Vite)
npm run build

# Visualizar build de produção localmente
npm run preview
```

## Estrutura do projeto

```text
├── docs/legacy/          # Versão HTML legada de referência
├── public/               # Arquivos estáticos (favicon)
├── src/
│   ├── components/       # Seções e componentes da página (Hero, Services, Projects, Process, ContactForm, etc.)
│   ├── context/          # Contextos React
│   ├── data/             # Conteúdo e dados estruturados
│   ├── hooks/            # Hooks customizados
│   ├── lib/              # Utilitários (mailto, configurações de motion)
│   ├── styles/           # Estilos globais
│   ├── App.tsx           # Composição principal da página
│   └── main.tsx          # Ponto de entrada da aplicação
├── index.html
├── package.json
└── vite.config.ts
```
