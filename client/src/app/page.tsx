import { BooksPanel } from "@/components/books-panel";
import { CreateBookPanel } from "@/components/create-book-panel";

export default function Home() {
  return (
    <main className="app-shell">
      <div className="app-container">
        <section className="hero-card">
          <p className="eyebrow">
            Apollo Client
          </p>
          <h1 className="hero-title">
            Next.js client for your GraphQL contract
          </h1>
          <p className="hero-copy">
            This frontend talks to the Apollo Server running in the backend app and demonstrates both a query and a mutation against the schema you built.
          </p>
        </section>

        <section className="panel-grid">
          <BooksPanel />
          <CreateBookPanel />
        </section>
      </div>
    </main>
  );
}
