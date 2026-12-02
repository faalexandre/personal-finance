# Finanças Pessoal

Aplicação web responsiva para registar despesas pessoais e acompanhar o orçamento mensal em kwanzas (AOA).

## Funcionalidades

- Painel com total gasto no mês, orçamento restante e percentagem utilizada.
- Gráfico de despesas por categoria.
- Registo de despesas com valor, categoria, data e descrição.
- Lista de despesas ordenada da mais recente para a mais antiga, com opção para eliminar.
- Definição do orçamento mensal.
- Persistência das despesas e do orçamento no `localStorage` do navegador.

## Frameworks utilizadas

- React 19
- React Router 7
- Vite 8
- Tailwind CSS 4
- daisyUI 5
- Recharts 3
- Context API
- TypeScript 6

## Requisitos

- Node.js e npm compatíveis com Vite 8

## Começar

Na pasta do projeto, instale as dependências e inicie o servidor de desenvolvimento:

```bash
npm install
npm run dev
```

O Vite apresentará no terminal o endereço local da aplicação.

## Comandos

```bash
npm run dev      # Inicia o servidor de desenvolvimento
npm run build    # Verifica os tipos e cria a versão de produção em dist/
npm run lint     # Executa o ESLint
npm run preview  # Pré-visualiza a versão criada em dist/
```

Execute `npm run build` antes de `npm run preview`.

## Navegação

- `/` — Painel
- `/expenses` — Despesas
- `/settings` — Definições do orçamento

Como a aplicação usa `BrowserRouter`, configure o alojamento de produção para encaminhar rotas desconhecidas para `index.html`. Isso permite abrir ou atualizar diretamente páginas como `/expenses` e `/settings`.

## Dados e privacidade

Os dados são guardados apenas no armazenamento local do navegador, na chave `personal-finance-dashboard-v1`. O orçamento inicial é de 2 000,00 AOA. Os dados não são sincronizados entre navegadores ou dispositivos; limpar os dados do site no navegador também os remove.

## Estrutura do projeto

```text
src/
├── components/
│   ├── dashboard/   # Resumos, orçamento e gráfico
│   ├── expenses/    # Formulário e lista de despesas
│   ├── layout/      # Navegação e estrutura partilhada
│   └── settings/    # Formulário de orçamento
├── context/         # Estado global e hook useApp
├── hooks/           # Hooks reutilizáveis
├── pages/           # Painel, despesas e definições
├── types/           # Tipos de despesas e orçamento
├── utils/           # Formatação e persistência local
├── App.tsx          # Rotas
├── index.css        # Tema e estilos globais
└── main.tsx         # Ponto de entrada
```
