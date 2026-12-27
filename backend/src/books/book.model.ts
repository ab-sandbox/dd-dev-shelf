export interface Book {
  id: string;
  title: string;
  author: string;
}

export type CreateBookDto = Omit<Book, 'id'>;
