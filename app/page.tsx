import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { deckService } from "@/lib/server";
import { NewDeckForm } from "./new-deck-form";

async function DeckList() {
  await connection();
  const decks = await deckService().listDecks();
  if (decks.length === 0) return <p className="text-gray-500">No decks yet. Create your first one above.</p>;
  return (
    <ul className="flex flex-col gap-2">
      {decks.map((deck) => (
        <li key={deck.id}>
          <Link href={`/decks/${deck.id}`} className="block rounded border px-4 py-3 hover:bg-gray-50">
            {deck.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 p-6">
      <h1 className="text-3xl font-bold">StudySprint</h1>
      <NewDeckForm />
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Your decks</h2>
        <Suspense fallback={<p className="text-gray-500">Loading decks…</p>}>
          <DeckList />
        </Suspense>
      </section>
    </main>
  );
}
