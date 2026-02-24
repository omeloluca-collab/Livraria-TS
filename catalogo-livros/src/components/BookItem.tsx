import type { Book } from "../types/book";

interface BookItemProps {
  book: Book;
  onDelete: (id: string) => Promise<void> | void;
  onToggleStatus?: (book: Book) => Promise<void> | void;
  deleting?: boolean;
  updating?: boolean;
}

export function BookItem({
  book,
  onDelete,
  onToggleStatus,
  deleting = false,
  updating = false,
}: BookItemProps) {
  return (
    <li className="book">
      <div className="book__info">
        <div className="book__title">{book.title}</div>
        <div className="book__meta">
          <span className="badge">{book.status}</span>
          <span className="muted">• {book.author}</span>
        </div>
      </div>

      <div className="book__actions">
        {onToggleStatus && (
          <button
            className="btn"
            onClick={() => onToggleStatus(book)}
            disabled={updating || deleting}
            title="Alternar status"
          >
            {updating ? "..." : "Mudar"}
          </button>
        )}

        <button
          className="btn danger"
          onClick={() => onDelete(book._id)}
          disabled={deleting || updating}
          title="Remover livro"
        >
          {deleting ? "Removendo..." : "Remover"}
        </button>
      </div>
    </li>
  );
}