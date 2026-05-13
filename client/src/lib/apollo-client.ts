"use client";

import { ApolloClient, HttpLink, InMemoryCache } from "@apollo/client";

const graphqlEndpoint =
  process.env.NEXT_PUBLIC_GRAPHQL_ENDPOINT ?? "http://localhost:4000/";

export const apolloClient = new ApolloClient({
  cache: new InMemoryCache(),
  link: new HttpLink({
    uri: graphqlEndpoint,
  }),
});