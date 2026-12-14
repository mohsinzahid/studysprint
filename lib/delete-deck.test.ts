import { describe, expect, it } from "vitest";
import { createDeckService } from "./deck-service";
import { createMemoryStorage } from "./memory-storage";

async function deckWithCards(service: ReturnType<typeof createDeckService>, name: string, count: number) {
  const deck = await service.createDeck(name);
  if (!deck.ok) throw new Error("setup failed");
  for (let i = 1; i <= count; i++) await service.addCard(deck.value.id, `${name} Q${i}`, `A${i}`);
  return deck.value.id;
}

describe("deleteDeck", () => {
  it("A18: removes the deck and its 3 cards; other decks are unaffected", async () => {
    const service = createDeckService(createMemoryStorage());
    const doomed = await deckWithCards(service, "Old topic", 3);
    const kept = await deckWithCards(service, "Keep me", 2);

    await service.deleteDeck(doomed);

    expect(await service.getDeck(doomed)).toBeNull();
    expect(await service.getStudyQueue(doomed)).toEqual([]);
    expect((await service.listDecks()).map((d) => d.name)).toEqual(["Keep me"]);
    expect((await service.getDeck(kept))?.cards).toHaveLength(2);
  });

  it("does nothing for a deck that does not exist", async () => {
    const service = createDeckService(createMemoryStorage());
    await deckWithCards(service, "Keep me", 1);
    await expect(service.deleteDeck("no-such-deck")).resolves.toBeUndefined();
    expect(await service.listDecks()).toHaveLength(1);
  });
});
