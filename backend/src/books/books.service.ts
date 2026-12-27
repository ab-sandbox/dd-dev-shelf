import { Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { Book } from './book.model.js';

@Injectable()
export class BooksService {
  private readonly books: Book[] = [];

  findAll(): Book[] {
    return this.books;
  }

  create(title: string, author: string): Book {
    const book: Book = {
      id: randomUUID(),
      title,
      author,
    };

    this.books.push(book);

    return book;
  }
}
