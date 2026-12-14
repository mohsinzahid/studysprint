import type { Card, Deck } from "./types";

// The deck service talks to storage only through this interface.
// Tests use the in-memory fake; the app uses the Supabase adapter.
export interface Storage {
  insertDeck(name: string): Promise<Deck>;
  listDecks(): Promise<Deck[]>;
  getDeck(id: string): Promise<Deck | null>;
  deleteDeck(id: string): Promise<void>;
  insertCard(deckId: string, front: string, back: string): Promise<Card>;
  listCards(deckId: string): Promise<Card[]>;
  getCard(id: string): Promise<Card | null>;
  updateCardBox(id: string, box: number): Promise<void>;
  deleteCard(id: string): Promise<void>;
}
