"use client";

import { useActionState, useEffect, useRef } from "react";
import { createDeckAction, type FormState } from "./actions";

export function NewDeckForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(createDeckAction, {});
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (!pending && !state.error) formRef.current?.reset();
  }, [state, pending]);

  return (
    <form ref={formRef} action={action} className="flex flex-col gap-2">
      <label htmlFor="name" className="text-sm font-medium">New deck</label>
      <div className="flex gap-2">
        <input id="name" name="name" placeholder="e.g. French verbs"
          className="flex-1 rounded border px-3 py-2" />
        <button disabled={pending} className="rounded bg-black px-4 py-2 text-white disabled:opacity-50">
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {state.error && <p role="alert" className="text-sm text-red-600">{state.error}</p>}
    </form>
  );
}
