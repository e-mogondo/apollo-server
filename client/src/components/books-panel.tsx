"use client";

import { useQuery } from "@apollo/client";
import { GET_BOOKS, type GetBooksData } from "@/features/books/graphql";

export function BooksPanel() {
  const { data, loading, error } = useQuery<GetBooksData>(GET_BOOKS);

  return (
    <section className="panel panel-light">
      <div className="panel-header">
        <div>
          <p className="eyebrow">
            Query
          </p>
          <h2 className="panel-title">books</h2>
        </div>
        <span className="pill">
          {data?.books.length ?? 0} results
        </span>
      </div>

      {loading ? <p className="panel-note">Loading books from GraphQL...</p> : null}

      {error ? (
        <p className="message message-error">{error.message}</p>
      ) : null}

      <ul className="book-list">
        {data?.books.map((book) => (
          <li key={book.id} className="book-item">
            <p className="book-title">{book.title}</p>
            <p className="book-author">{book.author}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}