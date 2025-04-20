# Sistema de Controle de Estoque

Sistema web desenvolvido para o processo seletivo de QA do Senai - Soluções Digitais.

## Tecnologias Utilizadas

### Backend
- Node.js com TypeScript
- Express.js para API REST
- Prisma ORM para acesso ao banco de dados
- PostgreSQL como banco de dados

### Frontend
- React com TypeScript
- Material-UI para interface
- Axios para requisições HTTP

## Funcionalidades Implementadas

### 1. Gestão de Produtos
- Cadastro de produtos com nome, descrição, preço, quantidade e categoria
- Listagem de produtos em uma tabela
- Edição de produtos existentes
- Exclusão de produtos
- Validações para evitar dados inválidos (preços/quantidades negativas)

### 2. Movimentação de Estoque
- Registro de entradas e saídas de produtos
- Validação de quantidade disponível para saídas
- Atualização automática do estoque
- Campo para registro do motivo da movimentação
- Validações para evitar movimentações inválidas

### 3. Histórico de Movimentações
- Listagem de todas as movimentações ordenadas por data
- Exibição de data/hora, produto, tipo (entrada/saída), quantidade e motivo
- Diferenciação visual entre entradas (verde) e saídas (vermelho)
- Atualização automática após cada movimentação

## Instruções de Instalação e Execução

### Pré-requisitos
- Node.js (versão 14 ou superior)
- PostgreSQL (versão 12 ou superior)
- npm ou yarn

### Backend

1. Navegue até a pasta do backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Configure o banco de dados:
- Crie um arquivo `.env` na raiz do backend com as seguintes variáveis:
```
DATABASE_URL="postgresql://seu_usuario:sua_senha@localhost:5432/nome_do_banco"
PORT=3001
```

4. Execute as migrações do banco:
```bash
npx prisma migrate dev
```

5. Inicie o servidor:
```bash
npm run dev
```

### Frontend

1. Em outro terminal, navegue até a pasta do frontend:
```bash
cd frontend
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie a aplicação:
```bash
npm start
```

A aplicação estará disponível em `http://localhost:3000`

## Funcionalidades Extras Implementadas

1. Interface responsiva e moderna usando Material-UI
2. Feedback visual para todas as ações (sucesso/erro)
3. Validações no frontend e backend
4. Botão de atualização manual para listas
5. Ordenação automática do histórico de movimentações
6. Tratamento de erros detalhado

## Frameworks e Bibliotecas Adicionais

### Backend
- `express`: Framework web minimalista
- `prisma`: ORM moderno com excelente suporte a TypeScript
- `cors`: Para permitir requisições cross-origin
- `dotenv`: Para gerenciamento de variáveis de ambiente

### Frontend
- `@mui/material`: Biblioteca de componentes React moderna e responsiva
- `@mui/icons-material`: Ícones vetoriais de alta qualidade
- `axios`: Cliente HTTP com boa integração com TypeScript
- `react-router-dom`: Para gerenciamento de rotas

## Observações

- O sistema foi desenvolvido com foco em usabilidade e manutenibilidade
- Todas as operações são validadas tanto no frontend quanto no backend
- O código está totalmente tipado com TypeScript para maior segurança
- A estrutura do projeto permite fácil extensão para novas funcionalidades 