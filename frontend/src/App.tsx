import { useEffect, useState } from "react";
import { createBook, fetchBooks } from "./api/books";
import { BookForm } from "./components/BookForm";
import { BookList } from "./components/BookList";
import type { Book, CreateBookDto } from "./types/book";
import "./App.css";

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isActive = true;

    async function loadBooks() {
      try {
        const data = await fetchBooks();
        if (isActive) {
          setBooks(data);
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    }

    void loadBooks();

    return () => {
      isActive = false;
    };
  }, []);

  async function handleAddBook(book: CreateBookDto) {
    const created = await createBook(book);
    setBooks((current) => [...current, created]);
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
          {isLoading ? (
            <p className="book-list__status">Loading books…</p>
          ) : (
            <BookList books={books} />
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
