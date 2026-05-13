import { ApolloServer } from '@apollo/server';
import { ApolloServerPluginLandingPageDisabled } from '@apollo/server/plugin/disabled';
import { startStandaloneServer } from '@apollo/server/standalone';

type Book = {
  id: string;
  title: string;
  author: string;
};

const books: Book[] = [
  { id: '1', title: 'Clean Code', author: 'Robert C. Martin' },
  { id: '2', title: 'The Pragmatic Programmer', author: 'Andrew Hunt' },
  { id: '3', title: 'Designing Data-Intensive Applications', author: 'Martin Kleppmann' }
];

const typeDefs = `#graphql
  type Book {
    id: ID!
    title: String!
    author: String!
  }

  type Query {
    books: [Book!]!
    book(id: ID!): Book
  }
`;

const resolvers = {
  Query: {
    books: () => books,
    book: (_parent: unknown, args: { id: string }) => {
      return books.find((book) => book.id === args.id) ?? null;
    }
  }
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
  plugins: [ApolloServerPluginLandingPageDisabled()]
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 }
});

console.log(`Apollo Server ready at ${url}`);