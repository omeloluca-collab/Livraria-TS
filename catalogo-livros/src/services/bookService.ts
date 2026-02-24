import type { Book, CreateBookDTO, BookStatus } from "../types/book";

const BOOKS_URL = import.meta.env.VITE_CRUDCRUD_BOOKS_URL as string;

function assertEnv() {
  if (!BOOKS_URL) {
    throw new Error(
      "Variável VITE_CRUDCRUD_BOOKS_URL não configurada. Crie um .env com a URL do crudcrud + /books."
    );
  }
}

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Erro HTTP ${res.status} ${res.statusText} ${text ? `- ${text}` : ""}`);
  }
  // crudcrud em DELETE pode voltar vazio; aqui só parseia quando necessário
  const contentType = res.headers.get("content-type") || "";
  if (contentType.includes("application/json")) {
    return (await res.json()) as T;
  }
  return undefined as T;
}

export async function listBooks(): Promise<Book[]> {
  assertEnv();
  const res = await fetch(BOOKS_URL, { method: "GET" });
  return handleResponse<Book[]>(res);
}

export async function createBook(dto: CreateBookDTO): Promise<Book> {
  assertEnv();
  const res = await fetch(BOOKS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dto),
  });
  return handleResponse<Book>(res);
}

export async function deleteBook(id: string): Promise<void> {
  assertEnv();
  const res = await fetch(`${BOOKS_URL}/${id}`, { method: "DELETE" });
  await handleResponse<void>(res);
}

/**
 * PUT no crudcrud normalmente exige o objeto inteiro SEM o _id
 */
export async function updateBookStatus(book: Book, nextStatus: BookStatus): Promise<void> {
  assertEnv();
  const payload: CreateBookDTO = {
    title: book.title,
    author: book.author,
    status: nextStatus,
  };

  const res = await fetch(`${BOOKS_URL}/${book._id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  await handleResponse<void>(res);
}