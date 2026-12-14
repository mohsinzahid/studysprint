"use client";

import { useActionState, useEffect, useRef } from "react";
import { addCardAction, type FormState } from "@/app/actions";

export function AddCardForm({ deckId }: { deckId: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    addCardAction.bind(null, deckId),
    {},
  );
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!pending && !state.error) formRef.current?.reset();
  }, [state, pending]);

  return (
    <form ref={formRef} action={action}
      className="flex flex-col gap-3 rounded-md border border-ink/10 bg-card/60 p-4">
      <h2 className="text-lg font-bold">Add a card</h2>
      <div className="flex flex-col gap-1">
        <label htmlFor="front" className="field-label">Front (question)</label>
        <input id="front" name="front" className="field" />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="back" className="field-label">Back (answer)</label>
        <input id="back" name="back" className="field" />
      </div>
      {state.error && <p role="alert" className="text-sm font-bold text-danger">{state.error}</p>}
      <button disabled={pending} className="btn-primary self-start">
        {pending ? "Saving…" : "Add card"}
      </button>
    </form>
  );
}
