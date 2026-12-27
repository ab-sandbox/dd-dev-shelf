import { Body, Controller, Get, Post } from '@nestjs/common';
import type { Book, CreateBookDto } from './book.model.js';
import { BooksService } from './books.service.js';
import { CreateBookPipe } from './create-book.pipe.js';

@Controller('books')
export class BooksController {
  constructor(private readonly booksService: BooksService) {}

  @Get()
  findAll(): Book[] {
    return this.booksService.findAll();
  }

  @Post()
  create(@Body(CreateBookPipe) body: CreateBookDto): Book {
    return this.booksService.create(body.title, body.author);
  }
}
