import type { Storage } from "./storage";
import type { Card, Deck, Result } from "./types";
import { nextBox, studyOrder } from "./leitner";
import { validateCard, validateDeckName } from "./validation";

export type DeckWithCards = Deck & { cards: Card[] };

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

    async getDeck(deckId: string): Promise<DeckWithCards | null> {
      const deck = await storage.getDeck(deckId);
      if (!deck) return null;
      return { ...deck, cards: await storage.listCards(deckId) };
    },

    async addCard(deckId: string, front: string, back: string): Promise<Result<Card>> {
      const card = validateCard(front, back);
      if (!card.ok) return card;
      if (!(await storage.getDeck(deckId))) return { ok: false, error: "Deck not found." };
      return { ok: true, value: await storage.insertCard(deckId, card.value.front, card.value.back) };
    },

    // Cards go with the deck (in-memory: explicit; Supabase: on delete cascade).
    async deleteDeck(deckId: string): Promise<void> {
      await storage.deleteDeck(deckId);
    },

    async deleteCard(cardId: string): Promise<void> {
      await storage.deleteCard(cardId);
    },

    // The order is fixed when a session starts; answers change boxes for next time.
    async getStudyQueue(deckId: string): Promise<Card[]> {
      return studyOrder(await storage.listCards(deckId));
    },

    async recordAnswer(cardId: string, correct: boolean): Promise<Result<number>> {
      const card = await storage.getCard(cardId);
      if (!card) return { ok: false, error: "Card not found." };
      const box = nextBox(card.box, correct);
      await storage.updateCardBox(cardId, box);
      return { ok: true, value: box };
    },
  };
}
