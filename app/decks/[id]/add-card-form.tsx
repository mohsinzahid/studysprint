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
    <form ref={formRef} action={action} className="flex flex-col gap-2">
      <label htmlFor="front" className="text-sm font-medium">Front (question)</label>
      <input id="front" name="front" className="rounded border px-3 py-2" />
      <label htmlFor="back" className="text-sm font-medium">Back (answer)</label>
      <input id="back" name="back" className="rounded border px-3 py-2" />
      {state.error && <p role="alert" className="text-sm text-red-600">{state.error}</p>}
      <button disabled={pending} className="self-start rounded bg-black px-4 py-2 text-white disabled:opacity-50">
        {pending ? "Saving…" : "Add card"}
      </button>
    </form>
  );
}
