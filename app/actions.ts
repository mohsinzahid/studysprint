"use server";

import { revalidatePath } from "next/cache";
import { deckService } from "@/lib/server";

export type FormState = { error?: string };

export async function createDeckAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const result = await deckService().createDeck(String(formData.get("name") ?? ""));
  if (!result.ok) return { error: result.error };
  revalidatePath("/");
  return {};
}
