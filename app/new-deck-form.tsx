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
      <label htmlFor="name" className="field-label">New deck</label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input id="name" name="name" placeholder="e.g. French verbs" className="field flex-1"
          aria-invalid={!!state.error} aria-describedby={state.error ? "name-error" : undefined} />
        <button disabled={pending} className="btn-primary">
          {pending ? "Creating…" : "Create deck"}
        </button>
      </div>
      {state.error && <p id="name-error" role="alert" className="text-sm font-bold text-danger">{state.error}</p>}
    </form>
  );
}
