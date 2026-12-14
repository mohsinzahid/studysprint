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
      <div className="index-card flex aspect-[5/3] flex-col items-center justify-center gap-6 p-6 text-center">
        <p className="text-3xl font-extrabold">Done: {correctCount} of {cards.length} correct</p>
        <button onClick={studyAgain} disabled={pending} className="btn-primary">Study again</button>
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

  const face = "flip-face index-card absolute inset-0 flex flex-col p-5 sm:p-8";

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-3 text-sm font-bold text-muted">
        <span>Card {index + 1} of {cards.length}</span>
        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-rule" aria-hidden>
          <div className="h-full bg-accent transition-[width]" style={{ width: `${(index / cards.length) * 100}%` }} />
        </div>
      </div>

      <div className="flip">
        <div className="flip-inner aspect-[5/3] min-h-56 w-full" data-flipped={revealed}>
          <section className={face} aria-hidden={revealed}>
            <p className="text-sm font-bold text-muted">Question</p>
            <p className="m-auto text-center text-2xl leading-snug font-bold break-words sm:text-3xl">{card.front}</p>
          </section>
          <section className={`${face} flip-back`} aria-hidden={!revealed}>
            <p className="truncate text-sm font-bold text-muted">{card.front}</p>
            <p className="m-auto text-center text-2xl leading-snug font-bold break-words text-accent sm:text-3xl">
              {card.back}
            </p>
          </section>
        </div>
      </div>

      {error && <p role="alert" className="text-sm font-bold text-danger">{error}</p>}

      {!revealed ? (
        <button onClick={() => setRevealed(true)} className="btn-primary min-h-14 text-lg">
          Show answer
        </button>
      ) : (
        <div className="grid grid-cols-2 gap-3">
          <button disabled={pending} onClick={() => answer(false)} className="btn-outline min-h-14 text-lg">
            Missed it
          </button>
          <button disabled={pending} onClick={() => answer(true)} className="btn-primary min-h-14 text-lg">
            Got it
          </button>
        </div>
      )}
    </div>
  );
}
