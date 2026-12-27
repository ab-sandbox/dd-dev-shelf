import { useState, type FormEvent } from "react";
import type { CreateBookDto } from "../types/book";

interface BookFormProps {
  onSubmit: (book: CreateBookDto) => Promise<void>;
}

type FieldErrors = {
  title?: string;
  author?: string;
};

export function BookForm({ onSubmit }: BookFormProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedTitle = title.trim();
    const trimmedAuthor = author.trim();

    const nextErrors: FieldErrors = {};
    if (!trimmedTitle) {
      nextErrors.title = "Title is required.";
    }
    if (!trimmedAuthor) {
      nextErrors.author = "Author is required.";
    }

    if (nextErrors.title || nextErrors.author) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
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
    <form className="book-form" onSubmit={handleSubmit} noValidate>
      <div className="book-form__fields">
        <label className="field">
          <span className="field__label">Title</span>
          <input
            className={`field__input${errors.title ? " field__input--invalid" : ""}`}
            type="text"
            name="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="e.g. The Pragmatic Programmer"
            autoComplete="off"
            aria-invalid={errors.title ? true : undefined}
          />
          {errors.title ? (
            <span className="field__error" role="alert">
              {errors.title}
            </span>
          ) : null}
        </label>

        <label className="field">
          <span className="field__label">Author</span>
          <input
            className={`field__input${errors.author ? " field__input--invalid" : ""}`}
            type="text"
            name="author"
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
            placeholder="e.g. Andrew Hunt"
            autoComplete="off"
            aria-invalid={errors.author ? true : undefined}
          />
          {errors.author ? (
            <span className="field__error" role="alert">
              {errors.author}
            </span>
          ) : null}
        </label>
      </div>

      <button className="button" type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Adding…" : "Add book"}
      </button>
    </form>
  );
}
