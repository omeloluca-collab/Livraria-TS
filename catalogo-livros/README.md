# Catálogo de Livros (React + TypeScript + CrudCrud)

Aplicação em React com TypeScript que lista, adiciona e remove livros usando uma API real do crudcrud.com.

## Funcionalidades
- Listar livros (GET)
- Adicionar livro (POST)
- Remover livro (DELETE)
- (Opcional) Alternar status "Lido/Não lido" (PUT)

## Como rodar
1. Instale as dependências:
   ```bash
   npm install

   Crie um arquivo .env na raiz (use .env.example como modelo) e configure:

VITE_CRUDCRUD_BOOKS_URL=https://crudcrud.com/api/SEU_TOKEN_AQUI/books

Rode o projeto:

npm run dev