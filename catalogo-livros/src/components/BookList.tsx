import type { Book } from "../types/book";
import { BookItem } from "./BookItem";

interface BookListProps {
  books: Book[];
  onDelete: (id: string) => Promise<void> | void;
  onToggleStatus?: (book: Book) => Promise<void> | void;
  deletingId?: string | null;
  updatingId?: string | null;
}

export function BookList({
  books,
  onDelete,
  onToggleStatus,
  deletingId = null,
  updatingId = null,
}: BookListProps) {
  return (
    <section className="card">
      <h2>Catálogo</h2>

      {books.length === 0 ? (
        <p className="muted">Nenhum livro cadastrado ainda.</p>
      ) : (
        <ul className="list">
          {books.map((book) => (
            <BookItem
              key={book._id}
              book={book}
              onDelete={onDelete}
              onToggleStatus={onToggleStatus}
              deleting={deletingId === book._id}
              updating={updatingId === book._id}
            />
          ))}
        </ul>
      )}
    </section>
  );
}