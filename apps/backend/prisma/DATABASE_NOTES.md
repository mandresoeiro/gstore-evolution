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


🔑 Desvendando a DATABASE_URL
Imagine que essa linha é um endereço de correio muito específico:

postgresql://postgres:postgres@localhost:5433/gam3rstore

postgresql://: Diz qual é o tipo de transporte (Caminhão, Avião ou, no nosso caso, o banco Postgres).

postgres:postgres: É o Usuário e a Senha. Como se fosse o cadeado da caixa.

localhost:5433: Diz em qual "casa" (seu computador) e em qual "janela" (porta 5433) o banco está ouvindo.

/gam3rstore: É o nome da pasta específica dentro do banco onde guardamos os Legos da sua loja.


📝 Sugestão para o seu DATABASE_NOTES.md
Escreva isso lá para nunca mais esquecer:

O Coração da Conexão:
O arquivo schema.prisma é a planta da casa, mas o arquivo .env é a energia elétrica. Sem a DATABASE_URL correta, o Prisma Studio fica no escuro e não consegue mostrar nada. A porta 5433 é onde o meu Docker está "escutando" o banco.


🎨 Desafio de Designer para seu Estudo
Que tal deixar o visual mais profissional? No seu DATABASE_NOTES.md, anote esta ideia para praticar:

Ícones Dinâmicos: Em vez de apenas o texto "Processador", você pode criar uma lógica que diz: se a chave for "processador", desenhe um ícone de chip.

Destaque: Se a especificação for "garantia", coloque uma cor diferente (como o seu Emerald) para chamar a atenção do comprador.
