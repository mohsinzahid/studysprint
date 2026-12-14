import { beforeEach, describe, expect, it } from "vitest";
import { createDeckService } from "./deck-service";
import { createMemoryStorage } from "./memory-storage";

let service: ReturnType<typeof createDeckService>;
let deckId: string;

beforeEach(async () => {
  service = createDeckService(createMemoryStorage());
  const deck = await service.createDeck("Geography");
  if (!deck.ok) throw new Error("setup failed");
  deckId = deck.value.id;
});

async function cardsInDeck() {
  return (await service.getDeck(deckId))?.cards ?? [];
}

describe("addCard", () => {
  it("A4: rejects an empty front and saves nothing", async () => {
    const result = await service.addCard(deckId, "", "Paris");
    expect(result).toEqual({ ok: false, error: "Front is required." });
    expect(await cardsInDeck()).toEqual([]);
  });

  it("A5: rejects a back of only spaces", async () => {
    const result = await service.addCard(deckId, "Capital of France?", "   ");
    expect(result).toEqual({ ok: false, error: "Back is required." });
  });

  it("A6: rejects a 201-character front", async () => {
    const result = await service.addCard(deckId, "a".repeat(201), "Paris");
    expect(result).toEqual({ ok: false, error: "Front must be 200 characters or fewer." });
  });

  it("A7: rejects a 201-character back", async () => {
    const result = await service.addCard(deckId, "Capital of France?", "b".repeat(201));
    expect(result).toEqual({ ok: false, error: "Back must be 200 characters or fewer." });
  });

  it("A8: saves a 200-character front and back in box 1", async () => {
    const result = await service.addCard(deckId, "a".repeat(200), "b".repeat(200));
    expect(result.ok).toBe(true);
    const cards = await cardsInDeck();
    expect(cards).toHaveLength(1);
    expect(cards[0]).toMatchObject({ front: "a".repeat(200), back: "b".repeat(200), box: 1 });
  });

  it("trims spaces around front and back", async () => {
    await service.addCard(deckId, "  Capital of France?  ", "  Paris ");
    expect((await cardsInDeck())[0]).toMatchObject({ front: "Capital of France?", back: "Paris" });
  });

  it("rejects a card for a deck that does not exist", async () => {
    const result = await service.addCard("no-such-deck", "Q", "A");
    expect(result).toEqual({ ok: false, error: "Deck not found." });
  });
});

describe("getDeck", () => {
  it("returns the deck with only its own cards", async () => {
    const other = await service.createDeck("History");
    if (!other.ok) throw new Error("setup failed");
    await service.addCard(deckId, "Capital of France?", "Paris");
    await service.addCard(other.value.id, "Year of 1066 battle?", "Hastings");
    const deck = await service.getDeck(deckId);
    expect(deck?.name).toBe("Geography");
    expect(deck?.cards.map((c) => c.front)).toEqual(["Capital of France?"]);
  });

  it("returns null for a deck that does not exist", async () => {
    expect(await service.getDeck("no-such-deck")).toBeNull();
  });
});

describe("deleteCard", () => {
  it("A17: deleting one of a deck's 2 cards leaves 1 card", async () => {
    await service.addCard(deckId, "Q1", "A1");
    await service.addCard(deckId, "Q2", "A2");
    const [first] = await cardsInDeck();
    await service.deleteCard(first.id);
    const remaining = await cardsInDeck();
    expect(remaining).toHaveLength(1);
    expect(remaining[0].front).toBe("Q2");
  });
});
