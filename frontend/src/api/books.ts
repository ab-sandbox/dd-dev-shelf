import type { Book, CreateBookDto } from "../types/book";

const BOOKS_URL = "/api/books";

export async function fetchBooks(): Promise<Book[]> {
  const response = await fetch(BOOKS_URL);

  if (!response.ok) {
    throw new Error(`Failed to load books (HTTP ${response.status})`);
  }

  return response.json() as Promise<Book[]>;
}

export async function createBook(dto: CreateBookDto): Promise<Book> {
  const response = await fetch(BOOKS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dto),
  });

  if (!response.ok) {
    throw new Error(`Failed to add the book (HTTP ${response.status})`);
  }

  return response.json() as Promise<Book>;
}
