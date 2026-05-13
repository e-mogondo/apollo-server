import { books } from '../data/books.js';

export const resolvers = {
  Query: {
    books: () => books,
    book: (_parent: unknown, args: { id: string }) => {
      return books.find((book) => book.id === args.id) ?? null;
    }
  }
};