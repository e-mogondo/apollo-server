export type Book = {
  id: string;
  title: string;
  author: string;
};

export type CreateBookInput = {
  title: string;
  author: string;
};

export const books: Book[] = [
  { id: '1', title: 'Clean Code', author: 'Robert C. Martin' },
  { id: '2', title: 'The Pragmatic Programmer', author: 'Andrew Hunt' },
  { id: '3', title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann' }
];

export function createBook(input: CreateBookInput): Book {
  const book: Book = {
    id: String(books.length + 1),
    title: input.title,
    author: input.author
  };

  books.push(book);

  return book;
}