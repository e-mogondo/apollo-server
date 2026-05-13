"use client";

import { ApolloProvider } from "@apollo/client";
import type { ReactNode } from "react";
import { apolloClient } from "@/lib/apollo-client";

type ApolloWrapperProps = {
  children: ReactNode;
};

export function ApolloWrapper({ children }: ApolloWrapperProps) {
  return <ApolloProvider client={apolloClient}>{children}</ApolloProvider>;
}