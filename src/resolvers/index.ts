import { books, createBook, type CreateBookInput } from '../data/books.js';

export const resolvers = {
  Query: {
    books: () => books,
    book: (_parent: unknown, args: { id: string }) => {
      return books.find((book) => book.id === args.id) ?? null;
    }
  },
  Mutation: {
    createBook: (_parent: unknown, args: { input: CreateBookInput }) => {
      return createBook(args.input);
    }
  }
};