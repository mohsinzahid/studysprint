import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { deckService } from "@/lib/server";
import { NewDeckForm } from "./new-deck-form";

async function DeckList() {
  await connection();
  const decks = await deckService().listDecks();
  if (decks.length === 0) {
    return <p className="text-muted">No decks yet. Name your first one above to get started.</p>;
  }
  return (
    <ul className="flex flex-col gap-3">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link
            href={`/decks/${deck.id}`}
            className="block rounded-md border-l-4 border-accent bg-card px-4 py-3 text-lg font-bold shadow-sm transition-colors hover:bg-rule/40 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-10 px-5 py-10 sm:py-14">
      <header className="flex flex-col gap-2">
        <h1 className="text-4xl font-extrabold tracking-tight text-accent">StudySprint</h1>
        <p className="text-muted">Make a deck, add cards, and study the hard ones first.</p>
      </header>
      <NewDeckForm />
      <section className="flex flex-col gap-4">
        <h2 className="text-xl font-bold">Your decks</h2>
        <Suspense fallback={<p className="text-muted">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}
