import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { deleteCardAction } from "@/app/actions";
import { deckService } from "@/lib/server";
import { AddCardForm } from "./add-card-form";
import { DeleteDeck } from "./delete-deck";

async function DeckDetail({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const deck = await deckService().getDeck(id);
  if (!deck) notFound();

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-extrabold tracking-tight break-words">{deck.name}</h1>
        <Link href={`/decks/${deck.id}/study`} className="btn-primary">Study</Link>
      </div>
      <AddCardForm deckId={deck.id} />
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-bold">Cards ({deck.cards.length})</h2>
        {deck.cards.length === 0 && <p className="text-muted">No cards yet. Add your first one above.</p>}
        <ul className="flex flex-col gap-2">
          {deck.cards.map((card) => (
            <li key={card.id}
              className="flex items-start justify-between gap-4 rounded-md bg-card px-4 py-3 shadow-sm">
              <div className="min-w-0">
                <p className="font-bold break-words">{card.front}</p>
                <p className="text-muted break-words">{card.back}</p>
              </div>
              <form action={deleteCardAction.bind(null, deck.id, card.id)}>
                <button className="min-h-11 px-2 text-sm font-bold text-danger hover:underline focus-visible:outline-2 focus-visible:outline-danger">
                  Delete
                </button>
              </form>
            </li>
          ))}
        </ul>
      </section>
      <DeleteDeck deckId={deck.id} cardCount={deck.cards.length} />
    </>
  );
}

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 px-5 py-8">
      <Link href="/" className="self-start text-sm font-bold text-accent hover:underline">← All decks</Link>
      <Suspense fallback={<p className="text-muted">Loading deck…</p>}>
        <DeckDetail params={params} />
      </Suspense>
    </main>
  );
}
