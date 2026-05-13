# Apollo Server Lesson Project

This is a minimal Apollo Server plus TypeScript project for learning GraphQL fundamentals.

## Scripts

- `pnpm install` installs dependencies
- `pnpm dev` starts the server in watch mode
- `pnpm build` compiles TypeScript to `dist`
- `pnpm start` runs the compiled server

The development server runs at `http://localhost:4000/` and opens Apollo Sandbox in the browser.

## Example query

```graphql
query GetBooks {
  books {
    id
    title
    author
  }
}
```

## Single book query

```graphql
query GetBook {
  book(id: "1") {
    id
    title
    author
  }
}
```