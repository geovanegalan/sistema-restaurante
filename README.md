# 🍽️ Gourmet Reserve

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white) ![NodeJS](https://img.shields.io/badge/node.js-6DA55F.svg?style=for-the-badge&logo=node.js&logoColor=white) ![Fastify](https://img.shields.io/badge/Fastify-000000?style=flat&logo=fastify&logoColor=white) ![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=flat&logo=prisma&logoColor=white) ![React](https://img.shields.io/badge/React-61DAFB?style=flat&logo=react&logoColor=black) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=flat&logo=tailwindcss&logoColor=white) ![JWT](https://img.shields.io/badge/JWT-black?style=flat&logo=jsonwebtokens) ![Status](https://img.shields.io/badge/Status-Em%20Desenvolvimento-yellow)

Sistema de reservas de restaurante, construído do zero até o deploy, como projeto de estudo e portfólio.

---

## 📋 Sobre o projeto

Desafio: [Sistema de Reservas de Restaurante](#https://racoelho.com.br/listas/desafios/sistema-de-reservas-de-restaurante)

O Gourmet Reserve é um sistema para gerenciamento de reservas em restaurantes: cadastro e autenticação de usuários, controle de mesas e criação, cancelamento e conclusão de reservas, com áreas distintas para clientes e administradores.

O projeto nasceu de um desafio do zero ao deploy, com o objetivo de sedimentar conceitos de backend, frontend, banco de dados e boas práticas de arquitetura de software — indo além do básico de CRUD, entrando em tópicos como transações de banco de dados, prevenção de condições de corrida e autorização baseada em papéis.

O progresso completo (feito e pendente) está na seção [Roadmap](#-roadmap).

> ⚠️ **Observação:** o frontend está sendo construído em etapas — primeiro o esqueleto visual de todas as telas, depois a lógica de integração com a API. Algumas telas podem ainda não ter funcionalidade completa.

---

## ✨ Funcionalidades

- Autenticação de usuários com JWT e autorização por papel (cliente / admin)
- Cadastro, listagem, atualização e remoção de usuários
- Cadastro e gerenciamento de mesas, com desativação (soft delete) em vez de exclusão permanente quando já existe histórico de reservas vinculado
- Criação de reservas com verificação atômica de disponibilidade da mesa (sem condição de corrida)
- Cancelamento e conclusão de reservas como ações de negócio específicas, sincronizando automaticamente o status da mesa
- Reservas visíveis apenas ao próprio cliente dono ou a um administrador
- Validação de dados de entrada com Zod em toda a API
- Proteção de rotas via middlewares de autenticação e autorização

---

## 🏗️ Decisões arquiteturais

Construir esse projeto foi, em boa parte, um exercício de arquitetura e tomada de decisão. Algumas escolhas ao longo do caminho:

- **Arquitetura em camadas** (`routes` → `controllers` → `services` → `repositories`): cada camada com uma responsabilidade única, e cada uma conhecendo apenas a camada imediatamente abaixo. Isso permite, por exemplo, trocar o banco de dados sem alterar nada fora dos repositories.
- **Status de mesa sem controle por horário (por enquanto)**: uma mesa suporta uma única reserva ativa por vez, sem verificação de faixa de horário — decisão consciente para entregar o MVP dentro do prazo, com o controle por horário mapeado como evolução futura.
- **Ações de negócio nomeadas em vez de update genérico**: cancelar e concluir uma reserva são funções específicas (`cancelReservation`, `completeReservation`), não um único `update` decidindo o comportamento a partir de quais campos vieram preenchidos — evita uma função sobrecarregada de validações que não fazem sentido em todos os casos.
- **Consistência via transações de banco de dados**: alterações que precisam acontecer em conjunto (ex: mudar o status da reserva e liberar a mesa) usam `$transaction` do Prisma, garantindo que tudo aconteça ou nada aconteça.
- **Prevenção de condição de corrida em operações concorrentes**: a verificação de disponibilidade de uma mesa acontece como parte da própria instrução de escrita no banco (`updateMany` com condição no `where`), não como uma leitura seguida de uma escrita separada — evitando que duas requisições simultâneas reservem a mesma mesa.
- **Senhas nunca armazenadas em texto puro**: hash com bcrypt antes de qualquer gravação, com proteção redundante e proposital contra vazamento do campo de senha (tanto na consulta ao banco quanto no tipo de retorno das funções).
- **Enums em português, identificadores em inglês**: nomes de tabelas e colunas em inglês (convenção do ecossistema), mas os valores de status em português, já que o sistema é destinado a um restaurante real, sem necessidade de suporte a múltiplos idiomas.

---

## 🎓 Aprendizados

- **Migração de Express para Fastify**, com validação de schema integrada via Zod, incluindo os detalhes de tipagem (type providers) que essa integração exige.
- **Modelagem de dados relacional com Prisma**, incluindo relações, enums e o fluxo de migrations.
- **Transações de banco de dados e condições de corrida**: entender por que uma verificação seguida de uma escrita separada não é segura sob concorrência, e como resolver isso com operações atômicas.
- **Autenticação e autorização com JWT**: a diferença entre "quem é você" (autenticação) e "o que você pode fazer" (autorização), aplicada via middlewares (`preHandler`) do Fastify.
- **Separação de responsabilidades entre camadas**, e reconhecer quando uma camada adicional (como um service) realmente agrega valor ou é só repetição desnecessária.
- **React do zero**: componentes, props, state, formulários controlados, roteamento e proteção de rotas no client-side.
- **CORS, variáveis de ambiente no front e no back, e comunicação entre dois processos separados** (frontend e backend rodando em portas diferentes).
- Este projeto ainda está em andamento — a lista de pendências conscientes está documentada no roadmap abaixo, como parte real do processo de aprendizado.

---

## 🛠️ Tecnologias utilizadas

**Backend**

- Node.js + TypeScript
- Fastify
- Zod (validação de dados via `fastify-type-provider-zod`)
- Prisma + SQLite
- Autenticação JWT (`@fastify/jwt`)
- bcrypt

**Frontend**

- React + TypeScript (Vite)
- Tailwind CSS
- React Router
- React Hook Form + Zod
- Sonner (notificações)

---

## 🚀 Guia de instalação e uso

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 20.19+ ou 22.12+)
- [Git](https://git-scm.com/)

### Passo a passo

1. Clone o repositório:

```bash
git clone https://github.com/SEU_USUARIO/gourmet-reserve.git
cd gourmet-reserve
```

2. Configure e inicie o backend:

```bash
cd backend
npm install
```

Crie um arquivo `.env` dentro da pasta `backend` com o seguinte conteúdo:

```
DATABASE_URL="file:./dev.db"
JWT_SECRET=sua_chave_secreta_aqui
```

Rode as migrations e inicie o servidor:

```bash
npx prisma migrate dev
npm run dev
```

3. Em outro terminal, configure e inicie o frontend:

```bash
cd frontend
npm install
```

Crie um arquivo `.env` dentro da pasta `frontend` com o seguinte conteúdo:

```
VITE_API_URL=http://localhost:3333
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

4. Acesse o front-end pela URL informada pelo Vite (geralmente `http://localhost:5173`) e crie uma conta pela tela de cadastro.

---

## 📁 Estrutura de pastas

```
gourmet-reserve/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma      → modelagem do banco de dados
│   │   └── migrations/        → histórico de migrations
│   └── src/
│       ├── routes/            → endpoints da API e schemas de validação
│       ├── controllers/       → ponte entre requisição HTTP e regra de negócio
│       ├── services/          → regras de negócio
│       ├── repositories/      → acesso ao banco de dados (Prisma)
│       ├── schemas/           → schemas Zod e tipos derivados
│       ├── middlewares/       → autenticação e autorização
│       ├── lib/                → configuração compartilhada (ex: Prisma Client)
│       └── server.ts           → ponto de entrada da aplicação
│
└── frontend/
    └── src/
        ├── pages/              → telas completas da aplicação
        ├── components/          → componentes de UI reutilizáveis
        ├── services/            → comunicação com a API
        ├── routes/              → configuração de navegação (React Router)
        └── main.tsx              → ponto de entrada da aplicação
```

---

## 🗺️ Roadmap

### Backend

- [ ] Tratamento de erros centralizado (classes de erro customizadas + error handler global)
- [ ] Respostas 404 específicas para atualização/remoção de recursos inexistentes
- [ ] Documentação da API com Swagger
- [ ] Refresh tokens
- [ ] Migração do token de autenticação para cookie httpOnly
- [ ] Controle de disponibilidade de mesa por horário (timeslot)
- [ ] Testes unitários (meta de 70-80% de cobertura)
- [ ] Observabilidade e logging estruturado

### Frontend

- [ ] Telas de mesas, reservas e painel administrativo
- [ ] Integração completa da lógica de reservar, cancelar e concluir
- [ ] Cache de requisições para evitar buscas redundantes

### Geral

- [ ] Deploy do backend, banco de dados e frontend

---

## 📄 Licença

Este projeto é de caráter pessoal e educacional. Sinta-se à vontade para explorar o código como referência de estudo, mas seu uso comercial não é autorizado.

---

## 👤 Autor

**Geovane Galan**

Estudante de Sistemas para Internet (UTFPR - Guarapuava)

[GitHub](https://github.com/geovanegalan) • [LinkedIn](https://www.linkedin.com/in/geovanegalan/)
