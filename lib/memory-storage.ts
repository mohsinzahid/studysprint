import type { Storage } from "./storage";
import type { Card, Deck } from "./types";

// In-memory Storage used by tests. Each insert gets a later created_at,
// so "oldest first" ordering is deterministic.
export function createMemoryStorage(): Storage {
  const decks: Deck[] = [];
  const cards: Card[] = [];
  let seq = 0;
  const nextId = () => `id-${++seq}`;
  const nextTime = () => new Date(Date.UTC(2026, 0, 1, 0, 0, seq)).toISOString();

  return {
    async insertDeck(name) {
      const deck = { id: nextId(), name, created_at: nextTime() };
      decks.push(deck);
      return deck;
    },
    async listDecks() {
      return [...decks];
    },
    async getDeck(id) {
      return decks.find((d) => d.id === id) ?? null;
    },
    async deleteDeck(id) {
      const i = decks.findIndex((d) => d.id === id);
      if (i >= 0) decks.splice(i, 1);
      for (let j = cards.length - 1; j >= 0; j--) {
        if (cards[j].deck_id === id) cards.splice(j, 1);
      }
    },
    async insertCard(deckId, front, back) {
      const card = { id: nextId(), deck_id: deckId, front, back, box: 1, created_at: nextTime() };
      cards.push(card);
      return card;
    },
    async listCards(deckId) {
      return cards.filter((c) => c.deck_id === deckId);
    },
    async getCard(id) {
      return cards.find((c) => c.id === id) ?? null;
    },
    async updateCardBox(id, box) {
      const card = cards.find((c) => c.id === id);
      if (card) card.box = box;
    },
    async deleteCard(id) {
      const i = cards.findIndex((c) => c.id === id);
      if (i >= 0) cards.splice(i, 1);
    },
  };
}
