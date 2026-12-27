import type { Book } from "../types/book";

interface BookListProps {
  books: Book[];
}

export function BookList({ books }: BookListProps) {
  if (books.length === 0) {
    return (
      <p className="book-list__empty">
        No books yet. Add your first book using the form above.
      </p>
    );
  }

  return (
    <ul className="book-list">
      {books.map((book) => (
        <li className="book-card" key={book.id}>
          <h3 className="book-card__title">{book.title}</h3>
          <p className="book-card__author">{book.author}</p>
        </li>
      ))}
    </ul>
  );
}
