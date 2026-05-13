import { ApolloServer } from '@apollo/server';
import { ApolloServerPluginLandingPageDisabled } from '@apollo/server/plugin/disabled';
import { startStandaloneServer } from '@apollo/server/standalone';
import { bookResolvers, bookTypeDefs } from './modules/books/index.js';

const server = new ApolloServer({
  typeDefs: bookTypeDefs,
  resolvers: bookResolvers,
  plugins: [ApolloServerPluginLandingPageDisabled()]
});

const { url } = await startStandaloneServer(server, {
  listen: { port: 4000 }
});

console.log(`Apollo Server ready at ${url}`);