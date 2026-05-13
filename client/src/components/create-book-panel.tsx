"use client";

import { useMutation } from "@apollo/client";
import { FormEvent, useState } from "react";
import {
  CREATE_BOOK,
  GET_BOOKS,
  type CreateBookData,
  type CreateBookVariables,
} from "@/features/books/graphql";

export function CreateBookPanel() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");

  const [createBook, { loading, error, data }] = useMutation<
    CreateBookData,
    CreateBookVariables
  >(CREATE_BOOK, {
    refetchQueries: [{ query: GET_BOOKS }],
  });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    await createBook({
      variables: {
        input: {
          title,
          author,
        },
      },
    });

    setTitle("");
    setAuthor("");
  }

  return (
    <section className="panel panel-dark">
      <p className="eyebrow eyebrow-dark">
        Mutation
      </p>
      <h2 className="panel-title panel-title-dark">createBook</h2>
      <p className="panel-copy panel-copy-dark">
        Submit a GraphQL mutation from the client and refresh the books query after the write succeeds.
      </p>

      <form className="book-form" onSubmit={handleSubmit}>
        <label className="field">
          <span className="field-label field-label-dark">Title</span>
          <input
            className="field-input field-input-dark"
            onChange={(event) => setTitle(event.target.value)}
            value={title}
          />
        </label>

        <label className="field">
          <span className="field-label field-label-dark">Author</span>
          <input
            className="field-input field-input-dark"
            onChange={(event) => setAuthor(event.target.value)}
            value={author}
          />
        </label>

        <button
          className="submit-button"
          disabled={loading}
          type="submit"
        >
          {loading ? "Creating book..." : "Create book"}
        </button>
      </form>

      {error ? (
        <p className="message message-error-dark">{error.message}</p>
      ) : null}

      {data ? (
        <p className="message message-success-dark">
          Created {data.createBook.title} by {data.createBook.author}.
        </p>
      ) : null}
    </section>
  );
}