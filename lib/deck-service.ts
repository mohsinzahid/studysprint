import type { Storage } from "./storage";
import type { Deck, Result } from "./types";

export const DECK_NAME_MAX = 80;

export function validateDeckName(raw: string): Result<string> {
  const name = raw.trim();
  if (name === "") return { ok: false, error: "Deck name is required." };
  if (name.length > DECK_NAME_MAX) {
    return { ok: false, error: `Deck name must be ${DECK_NAME_MAX} characters or fewer.` };
  }
  return { ok: true, value: name };
}

// All app logic lives here. Validation errors are returned, never thrown.
export function createDeckService(storage: Storage) {
  return {
    async createDeck(rawName: string): Promise<Result<Deck>> {
      const name = validateDeckName(rawName);
      if (!name.ok) return name;
      return { ok: true, value: await storage.insertDeck(name.value) };
    },

    async listDecks(): Promise<Deck[]> {
      return storage.listDecks();
    },
  };
}
