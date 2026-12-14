import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { deckService } from "@/lib/server";
import { StudySession } from "./study-session";

async function Study({ params }: { params: Promise<{ id: string }> }) {
  await connection();
  const { id } = await params;
  const service = deckService();
  const deck = await service.getDeck(id);
  if (!deck) notFound();
  const queue = await service.getStudyQueue(id);
  const cards = queue.map(({ id, front, back }) => ({ id, front, back }));

  return (
    <>
      <Link href={`/decks/${deck.id}`} className="self-start text-sm font-bold text-accent hover:underline">← {deck.name}</Link>
      <h1 className="text-2xl font-extrabold tracking-tight break-words">Study: {deck.name}</h1>
      {cards.length === 0
        ? <div className="flex flex-col items-start gap-3">
              <p className="text-muted">This deck has no cards yet.</p>
              <Link href={`/decks/${deck.id}`} className="btn-outline">Add cards</Link>
            </div>
        : <StudySession cards={cards} />}
    </>
  );
}

export default function StudyPage({ params }: PageProps<"/decks/[id]/study">) {
  return (
    <main className="mx-auto flex w-full max-w-xl flex-col gap-6 px-5 py-8">
      <Suspense fallback={<p className="text-muted">Loading cards…</p>}>
        <Study params={params} />
      </Suspense>
    </main>
  );
}
