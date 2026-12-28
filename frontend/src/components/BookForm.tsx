import { useState, type FormEvent } from "react";
import type { CreateBookDto } from "../types/book";

interface BookFormProps {
  onSubmit: (book: CreateBookDto) => Promise<void>;
}

interface BookFormProps {
  onSubmit: (book: CreateBookDto) => Promise<void>;
  disabled: boolean;
}

type FieldErrors = {
  title?: string;
  author?: string;
};

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return "Something went wrong. Please try again.";
}

export function BookForm({ onSubmit, disabled }: BookFormProps) {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (disabled || isSubmitting) {
      return;
    }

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
    setSubmitError(null);
    setIsSubmitting(true);
    try {
      await onSubmit({ title: trimmedTitle, author: trimmedAuthor });
      setTitle("");
      setAuthor("");
    } catch (error) {
      setSubmitError(getErrorMessage(error));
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

      {submitError ? (
        <p className="book-form__error" role="alert">
          {submitError}
        </p>
      ) : null}

      <button
        className="button"
        type="submit"
        disabled={disabled || isSubmitting}
      >
        {isSubmitting ? "Adding…" : "Add book"}
      </button>
    </form>
  );
}
