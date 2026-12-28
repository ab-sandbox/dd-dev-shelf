import type { Book, CreateBookDto } from "../types/book";

const BOOKS_URL = "/api/books";

const NETWORK_ERROR_MESSAGE =
  "Could not reach the server. Check your connection and try again.";

const INVALID_RESPONSE_MESSAGE =
  "Received an invalid response from the server.";

async function request(url: string, init?: RequestInit): Promise<Response> {
  try {
    return await fetch(url, init);
  } catch {
    throw new Error(NETWORK_ERROR_MESSAGE);
  }
}

async function parseJson<T>(response: Response): Promise<T> {
  try {
    return (await response.json()) as T;
  } catch {
    throw new Error(INVALID_RESPONSE_MESSAGE);
  }
}

export async function fetchBooks(): Promise<Book[]> {
  const response = await request(BOOKS_URL);

  if (!response.ok) {
    throw new Error(`Failed to load books (HTTP ${response.status}).`);
  }

  return parseJson<Book[]>(response);
}

export async function createBook(dto: CreateBookDto): Promise<Book> {
  const response = await request(BOOKS_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(dto),
  });

  if (!response.ok) {
    throw new Error(`Failed to add the book (HTTP ${response.status}).`);
  }

  return parseJson<Book>(response);
}
