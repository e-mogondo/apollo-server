import { Injectable } from '@nestjs/common';
import { books, type Book, type CreateBookInput } from './data';

@Injectable()
export class BooksService {
  listBooks(): Book[] {
    return books;
  }

  getBookById(id: string): Book | null {
    return books.find((book) => book.id === id) ?? null;
  }

  createBook(input: CreateBookInput): Book {
    const title = input.title.trim();
    const author = input.author.trim();

    if (!title) {
      throw new Error('Title is required.');
    }

    if (!author) {
      throw new Error('Author is required.');
    }

    const book: Book = {
      id: String(books.length + 1),
      title,
      author
    };

    books.push(book);

    return book;
  }
}