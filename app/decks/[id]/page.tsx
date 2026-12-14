import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { deleteCardAction } from "@/app/actions";
import { deckService } from "@/lib/server";
import { AddCardForm } from "./add-card-form";

async function DeckDetail({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const deck = await deckService().getDeck(id);
  if (!deck) notFound();

  return (
    <>
      <div className="flex items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">{deck.name}</h1>
        <Link href={`/decks/${deck.id}/study`} className="rounded bg-black px-4 py-2 text-white">
          Study
        </Link>
      </div>
      <AddCardForm deckId={deck.id} />
      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-semibold">Cards ({deck.cards.length})</h2>
        {deck.cards.length === 0 && <p className="text-gray-500">No cards yet. Add your first one above.</p>}
        <ul className="flex flex-col gap-2">
          {deck.cards.map((card) => (
            <li key={card.id} className="flex items-start justify-between gap-4 rounded border px-4 py-3">
              <div>
                <p className="font-medium">{card.front}</p>
                <p className="text-gray-600">{card.back}</p>
              </div>
              <form action={deleteCardAction.bind(null, deck.id, card.id)}>
                <button className="text-sm text-red-600 hover:underline">Delete</button>
              </form>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default function DeckPage({ params }: PageProps<"/decks/[id]">) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-8 p-6">
      <Link href="/" className="text-sm text-gray-600 hover:underline">← All decks</Link>
      <Suspense fallback={<p className="text-gray-500">Loading deck…</p>}>
        <DeckDetail params={params} />
      </Suspense>
    </main>
  );
}
