# Desafio Tecnico - Desenvolvedor Front-End

Mini painel administrativo desenvolvido para atender ao desafio proposto, com foco em organizacao de codigo, tipagem forte, validacao de formulario, separacao de responsabilidades e experiencia de uso.

O projeto foi construido com `React`, `TypeScript`, `React Hook Form`, `Zod`, `Tailwind CSS` e testes end-to-end com `Cypress`.

## Objetivo do desafio

Construir um mini-painel administrativo com:

- tela de listagem de registros
- tela de cadastro e edicao
- busca em tempo real
- filtro por status
- formulario validado
- dados em memoria com camada separada dos componentes

## O que foi entregue

### Tela 1 - Listagem

- Listagem de registros em interface responsiva
- Tabela no desktop e cards no mobile
- Busca por nome em tempo real
- Filtro por status: `Todos`, `Ativo` e `Inativo`
- Botao `Novo registro` para abrir o formulario
- Botao de editar em cada item da lista
- Contadores de total, ativos e inativos
- Feedback de quantidade de resultados filtrados

### Tela 2 - Formulario de cadastro / edicao

- Modal reutilizavel para criacao e edicao
- Campo `Nome` obrigatorio
- Campo `E-mail` obrigatorio e com validacao de formato
- Campo `Telefone` com mascara `(00) 00000-0000`
- Campo `Status` com opcoes `Ativo` e `Inativo`
- Campo adicional `Empresa`
- Ao salvar, o modal e fechado
- Ao salvar, a listagem e atualizada
- Ao salvar, uma mensagem de sucesso e exibida
- Ao editar, o formulario e aberto com os dados do item selecionado

## Requisitos atendidos

### React + TypeScript

Aplicacao desenvolvida com `React 19` e `TypeScript`, com tipagem para registros, filtros, formulario e camada de dados.

### React Hook Form + Zod

O formulario utiliza `React Hook Form` para controle de estado e `Zod` para validacoes declarativas, com mensagens de erro na interface.

Validacoes implementadas:

- nome com minimo de 3 caracteres
- e-mail obrigatorio e valido
- telefone no formato `(00) 00000-0000`
- empresa com minimo de 2 caracteres
- status restrito aos valores permitidos

### Estilizacao livre

Foi utilizada uma interface moderna com `Tailwind CSS`, priorizando:

- boa hierarquia visual
- contraste e legibilidade
- responsividade
- consistencia entre listagem, filtros e formulario

### Dados em memoria com camada separada

Os dados ficam em memoria, conforme permitido no desafio, mas a estrutura foi separada para facilitar evolucao futura para API real.

Separacao adotada:

- `src/data`: massa inicial de dados
- `src/services`: regras de leitura e salvamento
- `src/hooks`: integracao da UI com a camada de dados
- `src/components`: componentes de interface
- `src/schemas`: validacoes
- `src/types`: contratos e tipos compartilhados

### README com instrucoes de execucao

Este README documenta:

- como instalar e rodar o projeto
- scripts disponiveis
- estrutura de pastas
- cobertura do desafio
- como executar os testes E2E

## Diferenciais implementados

- Responsividade mobile
- Feedback visual de carregamento
- Feedback visual de erro
- Feedback visual de sucesso
- Arquitetura de pastas pensando em escalabilidade
- Testes E2E com `Cypress`

## Stack utilizada

- `React 19`
- `TypeScript`
- `Vite`
- `React Hook Form`
- `Zod`
- `Tailwind CSS`
- `Cypress`

## Como instalar e rodar

### 1. Instalar dependencias

```bash
npm install
```

### 2. Rodar em ambiente de desenvolvimento

```bash
npm run dev
```

Aplicacao disponivel em:

`http://localhost:5173`

## Scripts disponiveis

```bash
npm run dev
npm run dev:e2e
npm run build
npm run lint
npm run preview
npm run cy:open
npm run cy:run
npm run test:e2e
```

### Descricao dos scripts

- `npm run dev`: sobe a aplicacao em modo desenvolvimento
- `npm run cy:open`: abre o Cypress em modo interativo
- `npm run cy:run`: executa os testes Cypress em modo headless (execução de testes automatizados em segundo plano)
- `npm run test:e2e`: sobe a aplicacao e executa os testes E2E automaticamente

## Testes E2E com Cypress

Os testes end-to-end foram adicionados como diferencial tecnico para validar os principais fluxos da aplicacao.

### Cenarios cobertos

- busca por nome em tempo real
- filtro por status
- validacao do formulario com campos obrigatorios
- criacao de novo registro
- edicao de registro existente

Por padrao, os testes usam:

`http://127.0.0.1:4173`

## Estrutura do projeto

```txt
cypress/
  e2e/
    records.cy.ts
  support/
    e2e.ts
src/
  components/
    RecordFormModal.tsx
    RecordsTable.tsx
    StatusBadge.tsx
  data/
    seedRecords.ts
  hooks/
    useRecords.ts
  schemas/
    recordSchema.ts
  services/
    recordsService.ts
  types/
    record.ts
  utils/
    format.ts
  App.tsx
```

## Observacoes

- O projeto utiliza dados em memoria, conforme permitido no desafio.
- Os registros iniciais sao carregados a partir de uma massa local.
- O salvamento simula comportamento assincrono para representar um fluxo mais proximo de uma API real.
- A camada de dados foi separada dos componentes para facilitar evolucao futura para uma integracao com backend.
