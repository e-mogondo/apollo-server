import { books, type Book, type CreateBookInput } from './data.js';

export function listBooks(): Book[] {
  return books;
}

export function getBookById(id: string): Book | null {
  return books.find((book) => book.id === id) ?? null;
}

export function createBook(input: CreateBookInput): Book {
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