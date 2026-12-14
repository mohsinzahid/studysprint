"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { recordAnswerAction } from "@/app/actions";

type StudyCard = { id: string; front: string; back: string };

// One pass through a fixed queue. Each answer is saved before moving on.
export function StudySession({ cards }: { cards: StudyCard[] }) {
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [error, setError] = useState<string>();
  const [pending, startTransition] = useTransition();

  // Re-fetch the queue (new box order) and restart, in one transition.
  function studyAgain() {
    startTransition(() => {
      router.refresh();
      setIndex(0);
      setRevealed(false);
      setCorrectCount(0);
    });
  }

  if (index >= cards.length) {
    return (
      <div className="flex flex-col items-center gap-4 py-10 text-center">
        <p className="text-2xl font-semibold">Done: {correctCount} of {cards.length} correct</p>
        <button onClick={studyAgain} disabled={pending} className="rounded bg-black px-4 py-2 text-white">
          Study again
        </button>
      </div>
    );
  }

  const card = cards[index];

  function answer(correct: boolean) {
    setError(undefined);
    startTransition(async () => {
      const result = await recordAnswerAction(card.id, correct);
      if (result.error) return setError(result.error);
      if (correct) setCorrectCount((n) => n + 1);
      setRevealed(false);
      setIndex((i) => i + 1);
    });
  }

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm text-gray-500">Card {index + 1} of {cards.length}</p>
      <div className="flex min-h-48 flex-col items-center justify-center gap-4 rounded border p-6 text-center">
        <p className="text-xl font-medium">{card.front}</p>
        {revealed && <p className="text-xl text-gray-700">{card.back}</p>}
      </div>
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      {!revealed ? (
        <button onClick={() => setRevealed(true)} className="rounded bg-black px-4 py-2 text-white">
          Show answer
        </button>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <button disabled={pending} onClick={() => answer(false)}
            className="rounded border px-4 py-2 disabled:opacity-50">Missed it</button>
          <button disabled={pending} onClick={() => answer(true)}
            className="rounded bg-black px-4 py-2 text-white disabled:opacity-50">Got it</button>
        </div>
      )}
    </div>
  );
}
