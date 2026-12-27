import { useState, type FormEvent } from "react";
import type { CreateBookDto } from "../types/book";

interface BookFormProps {
  onSubmit: (book: CreateBookDto) => Promise<void>;
}

export function BookForm({ onSubmit }: BookFormProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedAuthor = author.trim();

    if (!trimmedTitle || !trimmedAuthor) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit({ title: trimmedTitle, author: trimmedAuthor });
      setTitle("");
      setAuthor("");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <div className="book-form__fields">
        <label className="field">
          <span className="field__label">Title</span>
          <input
            className="field__input"
            type="text"
            name="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. The Pragmatic Programmer"
            autoComplete="off"
          />
        </label>

        <label className="field">
          <span className="field__label">Author</span>
          <input
            className="field__input"
            type="text"
            name="author"
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
            placeholder="e.g. Andrew Hunt"
            autoComplete="off"
          />
        </label>
      </div>

      <button className="button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Adding…" : "Add book"}
      </button>
    </form>
  );
}
