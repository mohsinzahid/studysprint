"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { deckService } from "@/lib/server";

export type FormState = { error?: string };

const text = (formData: FormData, key: string) => String(formData.get(key) ?? "");

export async function createDeckAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const result = await deckService().createDeck(text(formData, "name"));
  if (!result.ok) return { error: result.error };
  revalidatePath("/");
  return {};
}

export async function addCardAction(
  deckId: string,
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const result = await deckService().addCard(deckId, text(formData, "front"), text(formData, "back"));
  if (!result.ok) return { error: result.error };
  revalidatePath(`/decks/${deckId}`);
  return {};
}

export async function deleteCardAction(deckId: string, cardId: string): Promise<void> {
  await deckService().deleteCard(cardId);
  revalidatePath(`/decks/${deckId}`);
}

export async function recordAnswerAction(cardId: string, correct: boolean): Promise<{ error?: string }> {
  const result = await deckService().recordAnswer(cardId, correct);
  return result.ok ? {} : { error: result.error };
}

export async function deleteDeckAction(deckId: string): Promise<void> {
  await deckService().deleteDeck(deckId);
  revalidatePath("/");
  redirect("/");
}
