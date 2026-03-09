Markdown
# 📘 Guia de Estudos: Banco de Dados (Prisma Schema)

Este arquivo é o manual de instruções da "estante de Legos" (Banco de Dados) do projeto **Gam3r.Store**.

---

## 1. O Tradutor (Generator)
O **Prisma** funciona como um tradutor. Ele traduz o que escrevemos em TypeScript para a língua que o banco de dados entende.



```prisma
generator client {
  provider = "prisma-client-js"
}
2. A Estrada (Datasource)
Define o tipo de "tijolo" (PostgreSQL) e o endereço (URL) de onde o banco está construído.

Snippet de código
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
3. A Caixa de Produtos (Model Produto)
A planta baixa de como um notebook deve ser para ser aceito na loja.

Campos Principais:
id: O "RG" do produto. Gerado automaticamente (1, 2, 3...).

nome/descricao: Informações de texto básicas.

precoBase/precoPromocional: Valores numéricos com centavos (Float).

especificacoes: A "Sacola Mágica" (Json).

Snippet de código
model Produto {
  id               Int      @id @default(autoincrement())
  nome             String
  marca            String
  precoBase        Float
  especificacoes   Json // <--- Detalhes técnicos aqui
  // ... outros campos
  @@map("produtos")
}
4. O Mistério das Especificações (JSON)
Como designer, imagine que o Json é uma pasta dentro de uma gaveta. Em vez de criar uma etiqueta para cada detalhe técnico, guardamos tudo em um bloco de informação flexível.

Exemplo de como o dado vive lá dentro:

JSON
{
  "processador": "Intel i9",
  "memoria": "32GB",
  "placaVideo": "RTX 4090",
  "tela": "17 polegadas"
}
5. A Caixa de Usuários (Model Usuario)
Onde guardamos quem pode entrar na loja.

Snippet de código
model Usuario {
  id    Int    @id @default(autoincrement())
  nome  String
  email String
  senha String
  @@map("usuarios")
}
🚀 Comandos Úteis para Amanhã:
docker compose up -d (Ligar o banco)

cd apps/backend (Ir para a pasta do banco)

npx prisma studio (Ver os dados visualmente)


---

### 🎨 O que fazer agora?

Após salvar esse arquivo, você terá seu guia sempre à mão. Como você está na branch `feat/database-study`, execute o comando final para garantir que esse manual suba para o GitHub:

```bash
git add DATABASE_STUDY.md
git commit -m "docs: add database study guide"
git push origin feat/database-study
Deseja que eu te envie o conteúdo do arquivo seed.ts agora para você entender como esses notebooks "nascem" com essas especificações? Seria o próximo nível do seu estudo!
