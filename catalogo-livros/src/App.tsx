import { useEffect, useMemo, useState } from "react";
import type { Book, CreateBookDTO } from "./types/book";
import { BookForm } from "./components/BookForm";
import { BookList } from "./components/BookList";
import { createBook, deleteBook, listBooks, updateBookStatus } from "./services/bookService";

export default function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loadingList, setLoadingList] = useState<boolean>(true);
  const [loadingAdd, setLoadingAdd] = useState<boolean>(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const sortedBooks = useMemo(() => {
    return [...books].sort((a, b) => a.title.localeCompare(b.title));
  }, [books]);

  useEffect(() => {
    let mounted = true;

    async function load() {
      setLoadingList(true);
      setError(null);
      try {
        const data = await listBooks();
        if (mounted) setBooks(data);
      } catch (err) {
        if (mounted) setError(err instanceof Error ? err.message : "Erro ao carregar livros.");
      } finally {
        if (mounted) setLoadingList(false);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, []);

  async function handleAdd(dto: CreateBookDTO) {
    setLoadingAdd(true);
    setError(null);
    try {
      const created = await createBook(dto);
      setBooks((prev) => [...prev, created]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao adicionar livro.");
      throw err;
    } finally {
      setLoadingAdd(false);
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    setError(null);

    // otimista (remove da UI e volta se der erro)
    const snapshot = books;
    setBooks((prev) => prev.filter((b) => b._id !== id));

    try {
      await deleteBook(id);
    } catch (err) {
      setBooks(snapshot);
      setError(err instanceof Error ? err.message : "Erro ao remover livro.");
    } finally {
      setDeletingId(null);
    }
  }

  // Opcional: alternar status via PUT
  async function handleToggleStatus(book: Book) {
    setUpdatingId(book._id);
    setError(null);

    const nextStatus = book.status === "Lido" ? "Não lido" : "Lido";

    // otimista
    setBooks((prev) =>
      prev.map((b) => (b._id === book._id ? { ...b, status: nextStatus } : b))
    );

    try {
      await updateBookStatus(book, nextStatus);
    } catch (err) {
      // rollback
      setBooks((prev) =>
        prev.map((b) => (b._id === book._id ? { ...b, status: book.status } : b))
      );
      setError(err instanceof Error ? err.message : "Erro ao atualizar status.");
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Catálogo de Livros</h1>
        <p className="muted">React + TypeScript + CRUD (crudcrud.com)</p>
      </header>

      {error && <div className="alert">{error}</div>}

      <div className="layout">
        <BookForm onAdd={handleAdd} isSubmitting={loadingAdd} />

        <div>
          {loadingList ? (
            <section className="card">
              <h2>Catálogo</h2>
              <p className="muted">Carregando...</p>
            </section>
          ) : (
            <BookList
              books={sortedBooks}
              onDelete={handleDelete}
              onToggleStatus={handleToggleStatus} // remova esta linha se não quiser o opcional
              deletingId={deletingId}
              updatingId={updatingId}
            />
          )}
        </div>
      </div>

      <footer className="footer muted">
      </footer>
    </div>
  );
}