"use client";

import { useState } from "react";
import { deleteDeckAction } from "@/app/actions";

// Two-step delete: the first click only asks "Are you sure?".
export function DeleteDeck({ deckId, cardCount }: { deckId: string; cardCount: number }) {
  const [confirming, setConfirming] = useState(false);

  if (!confirming) {
    return (
      <button onClick={() => setConfirming(true)}
        className="btn self-start border-2 border-danger/40 text-danger hover:bg-danger/5">
        Delete deck
      </button>
    );
  }

  return (
    <form action={deleteDeckAction.bind(null, deckId)} role="alertdialog" aria-labelledby="confirm-delete"
      className="flex flex-col gap-3 rounded-md border-2 border-danger/40 bg-card p-4">
      <p id="confirm-delete" className="font-bold">
        Are you sure? This deletes the deck and {cardCount === 1 ? "its 1 card" : `all ${cardCount} cards`}.
      </p>
      <div className="flex gap-3">
        <button className="btn bg-danger text-white hover:bg-danger/90">Yes, delete</button>
        <button type="button" onClick={() => setConfirming(false)} className="btn-outline">Cancel</button>
      </div>
    </form>
  );
}
