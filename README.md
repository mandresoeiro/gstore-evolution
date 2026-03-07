# 🚀 GStore Evolution | Master-Blueprint

Este projeto é uma plataforma de e-commerce de alta performance baseada em **Monorepo**. Originado no curso **Formação Dev**, ele serve como meu laboratório pessoal para práticas de arquitetura, design e infraestrutura escalável.

---

## 🧠 Guia de Fixação Mental (Master-Blueprint)

Este roteiro é o meu padrão de tarefas críticas para garantir que o ambiente suba sem erros.

### 🧱 Peças do Lego
* **Docker (O Prédio):** Isola o banco PostgreSQL na porta **5433**.
* **Prisma (O Arquiteto):** Traduz TypeScript para SQL. O `migrate` desenha e o `seed` abastece.
* **Turbo (O Gerente):** Orquestra o build e o cache entre `@gstore/core`, `frontend` e `backend`.

### 🛠️ Ritual de Inicialização (Do Zero ao Run)
1. **Instalar:** `npm install` na raiz.
2. **Subir Banco:** `docker compose up -d` (Verificar luz verde no Docker Desktop).
3. **Build do Coração:** `npm run build` na raiz (Gera o `@gstore/core`).
4. **Sincronizar DB (em `apps/backend`):** - `npx prisma migrate dev --name init`
   - `npx prisma db seed`

---

## 🏗️ Estrutura do Monorepo (Turborepo)

Este projeto utiliza **Turborepo** para gerenciar as dependências e o build:

### Apps e Packages
- `apps/frontend`: Aplicação [Next.js](https://nextjs.org/) (Interface do Usuário).
- `apps/backend`: API [NestJS](https://nestjs.com/) (Regras de Negócio).
- `packages/core`: Lógica de domínio e modelos compartilhados.
- `@repo/eslint-config`: Configurações de padronização de código.
- `@repo/typescript-config`: Configurações globais de TypeScript.

### Comandos Úteis
- **Build Geral:** `npm run build` (na raiz).
- **Desenvolvimento:** `npm run dev` (roda front e back simultaneamente).
- **Limpeza de Cache:** `npx turbo clean`.

---

## 🎨 Minhas Personalizações
- [x] Configuração de porta customizada (5433).
- [x] Integração completa Docker + Prisma.
- [ ] Customização de Layout (Tailwind CSS) - *Em andamento*.

---

## 🛡️ O que sobe no Git? (.gitignore)
- **NÃO SOBE:** `.env` (Segurança), `node_modules` (Peso), `.next/dist` (Builds).
- **SOBE:** `src/`, `docker-compose.yml`, `schema.prisma`.
