import { gql } from "@apollo/client";

export const GET_BOOKS = gql`
  query GetBooks {
    books {
      id
      title
      author
    }
  }
`;

export const CREATE_BOOK = gql`
  mutation CreateBook($input: CreateBookInput!) {
    createBook(input: $input) {
      id
      title
      author
    }
  }
`;

export type Book = {
  id: string;
  title: string;
  author: string;
};

export type GetBooksData = {
  books: Book[];
};

export type CreateBookData = {
  createBook: Book;
};

export type CreateBookVariables = {
  input: {
    title: string;
    author: string;
  };
};