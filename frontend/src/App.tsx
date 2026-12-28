import { useEffect, useState } from "react";
import { createBook, fetchBooks } from "./api/books";
import { BookForm } from "./components/BookForm";
import { BookList } from "./components/BookList";
import type { Book, CreateBookDto } from "./types/book";
import "./App.css";

type LoadResult = { ok: true; books: Book[] } | { ok: false; error: string };

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }
  return "Something went wrong. Please try again.";
}

async function loadBooks(): Promise<LoadResult> {
  try {
    return { ok: true, books: await fetchBooks() };
  } catch (error) {
    return { ok: false, error: getErrorMessage(error) };
  }
}

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let isActive = true;

    async function load() {
      const result = await loadBooks();
      if (!isActive) {
        return;
      }

      if (result.ok) {
        setBooks(result.books);
        setLoadError(null);
      } else {
        setLoadError(result.error);
      }
      setIsLoading(false);
    }

    void load();

    return () => {
      isActive = false;
    };
  }, []);

  async function handleRetry() {
    setIsLoading(true);
    setLoadError(null);

    const result = await loadBooks();
    if (result.ok) {
      setBooks(result.books);
      setLoadError(null);
    } else {
      setLoadError(result.error);
    }
    setIsLoading(false);
  }

  async function handleAddBook(book: CreateBookDto) {
    const created = await createBook(book);
    setBooks((current) => [...current, created]);
  }

  function renderCatalog() {
    if (isLoading) {
      return <p className="book-list__status">Loading books…</p>;
    }

    if (loadError) {
      return (
        <div className="book-list__error" role="alert">
          <p className="book-list__error-text">{loadError}</p>
          <button
            className="button button--secondary"
            type="button"
            onClick={handleRetry}
          >
            Retry
          </button>
        </div>
      );
    }

    return <BookList books={books} />;
  }

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">DevShelf</h1>
        <p className="app__subtitle">Your personal book catalog</p>
      </header>

      <main className="app__main">
        <section className="panel">
          <h2 className="panel__title">Add a book</h2>
          <BookForm onSubmit={handleAddBook} />
        </section>

        <section className="panel">
          <h2 className="panel__title">Catalog</h2>
          {renderCatalog()}
        </section>
      </main>
    </div>
  );
}

export default App;
