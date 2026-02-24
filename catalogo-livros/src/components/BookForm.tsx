import { useMemo, useState } from "react";
import type { BookStatus, CreateBookDTO } from "../types/book";

interface BookFormProps {
  onAdd: (dto: CreateBookDTO) => Promise<void> | void;
  isSubmitting?: boolean;
}

export function BookForm({ onAdd, isSubmitting = false }: BookFormProps) {
  const [title, setTitle] = useState<string>("");
  const [author, setAuthor] = useState<string>("");
  const [status, setStatus] = useState<BookStatus>("Não lido");
  const [error, setError] = useState<string | null>(null);

  const canSubmit = useMemo(() => {
    return title.trim().length > 0 && author.trim().length > 0 && !isSubmitting;
  }, [title, author, isSubmitting]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const dto: CreateBookDTO = {
      title: title.trim(),
      author: author.trim(),
      status,
    };

    if (!dto.title || !dto.author) {
      setError("Preencha título e autor.");
      return;
    }

    try {
      await onAdd(dto);
      setTitle("");
      setAuthor("");
      setStatus("Não lido");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Erro ao adicionar livro.");
    }
  }

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>Adicionar livro</h2>

      <div className="grid">
        <label className="field">
          <span>Título</span>
          <input
            value={title}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setTitle(e.target.value)}
            placeholder="Ex: Dom Casmurro"
            autoComplete="off"
          />
        </label>

        <label className="field">
          <span>Autor</span>
          <input
            value={author}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAuthor(e.target.value)}
            placeholder="Ex: Machado de Assis"
            autoComplete="off"
          />
        </label>

        <label className="field">
          <span>Status</span>
          <select
            value={status}
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              setStatus(e.target.value as BookStatus)
            }
          >
            <option value="Não lido">Não lido</option>
            <option value="Lido">Lido</option>
          </select>
        </label>
      </div>

      {error && <p className="error">{error}</p>}

      <button className="btn primary" type="submit" disabled={!canSubmit}>
        {isSubmitting ? "Adicionando..." : "Adicionar"}
      </button>
    </form>
  );
}