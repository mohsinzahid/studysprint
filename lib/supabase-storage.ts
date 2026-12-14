import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import type { Storage } from "./storage";
import type { Card, Deck } from "./types";

// Server-only Storage backed by Supabase. Uses the secret key, so this file
// must never be imported from a client component.
function client(): SupabaseClient {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("SUPABASE_URL and SUPABASE_SECRET_KEY must be set");
  return createClient(url, key, { auth: { persistSession: false } });
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function check<T>(res: { data: T; error: { message: string } | null }): T {
  if (res.error) throw new Error(res.error.message);
  return res.data;
}

export function createSupabaseStorage(): Storage {
  const db = client();
  return {
    async insertDeck(name) {
      return check(await db.from("decks").insert({ name }).select().single()) as Deck;
    },
    async listDecks() {
      return check(await db.from("decks").select().order("created_at")) as Deck[];
    },
    async getDeck(id) {
      if (!UUID.test(id)) return null;
      return check(await db.from("decks").select().eq("id", id).maybeSingle()) as Deck | null;
    },
    async deleteDeck(id) {
      if (!UUID.test(id)) return;
      check(await db.from("decks").delete().eq("id", id));
    },
    async insertCard(deckId, front, back) {
      const res = await db.from("cards").insert({ deck_id: deckId, front, back }).select().single();
      return check(res) as Card;
    },
    async listCards(deckId) {
      const res = await db.from("cards").select().eq("deck_id", deckId).order("created_at");
      return check(res) as Card[];
    },
    async getCard(id) {
      if (!UUID.test(id)) return null;
      return check(await db.from("cards").select().eq("id", id).maybeSingle()) as Card | null;
    },
    async updateCardBox(id, box) {
      check(await db.from("cards").update({ box }).eq("id", id));
    },
    async deleteCard(id) {
      check(await db.from("cards").delete().eq("id", id));
    },
  };
}
