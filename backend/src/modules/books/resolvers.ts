import { type CreateBookInput } from './data.js';
import { createBook, getBookById, listBooks } from './service.js';

export const bookResolvers = {
  Query: {
    books: () => listBooks(),
    book: (_parent: unknown, args: { id: string }) => {
      return getBookById(args.id);
    }
  },
  Mutation: {
    createBook: (_parent: unknown, args: { input: CreateBookInput }) => {
      return createBook(args.input);
    }
  }
};