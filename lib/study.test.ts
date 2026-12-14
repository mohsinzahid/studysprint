import { beforeEach, describe, expect, it } from "vitest";
import { createDeckService } from "./deck-service";
import { createMemoryStorage } from "./memory-storage";
import type { Storage } from "./storage";

let storage: Storage;
let service: ReturnType<typeof createDeckService>;
let deckId: string;

beforeEach(async () => {
  storage = createMemoryStorage();
  service = createDeckService(storage);
  const deck = await service.createDeck("Geography");
  if (!deck.ok) throw new Error("setup failed");
  deckId = deck.value.id;
});

// Adds a card and puts it straight into the given box.
async function cardInBox(box: number, front = `card in box ${box}`) {
  const card = await service.addCard(deckId, front, "answer");
  if (!card.ok) throw new Error("setup failed");
  await storage.updateCardBox(card.value.id, box);
  return card.value.id;
}

async function boxOf(cardId: string) {
  return (await storage.getCard(cardId))?.box;
}

describe("recordAnswer", () => {
  it("A9: Got it on a box-2 card moves it to box 3", async () => {
    const id = await cardInBox(2);
    await service.recordAnswer(id, true);
    expect(await boxOf(id)).toBe(3);
  });

  it("A10: Got it on a box-5 card leaves it in box 5", async () => {
    const id = await cardInBox(5);
    await service.recordAnswer(id, true);
    expect(await boxOf(id)).toBe(5);
  });

  it("A11: Missed it on a box-4 card sends it to box 1", async () => {
    const id = await cardInBox(4);
    await service.recordAnswer(id, false);
    expect(await boxOf(id)).toBe(1);
  });

  it("A12: Missed it on a box-1 card leaves it in box 1", async () => {
    const id = await cardInBox(1);
    await service.recordAnswer(id, false);
    expect(await boxOf(id)).toBe(1);
  });

  it("returns the new box", async () => {
    const id = await cardInBox(1);
    expect(await service.recordAnswer(id, true)).toEqual({ ok: true, value: 2 });
  });

  it("rejects an answer for a card that does not exist", async () => {
    expect(await service.recordAnswer("no-such-card", true)).toEqual({
      ok: false,
      error: "Card not found.",
    });
  });
});

describe("getStudyQueue", () => {
  it("A13: with cards in boxes 3, 1 and 2, shows box 1 first, then 2, then 3", async () => {
    await cardInBox(3);
    await cardInBox(1);
    await cardInBox(2);
    const queue = await service.getStudyQueue(deckId);
    expect(queue.map((c) => c.box)).toEqual([1, 2, 3]);
  });

  it("A14: two box-1 cards come oldest first", async () => {
    await cardInBox(1, "A (older)");
    await cardInBox(1, "B (newer)");
    const queue = await service.getStudyQueue(deckId);
    expect(queue.map((c) => c.front)).toEqual(["A (older)", "B (newer)"]);
  });

  it("A15: only contains the chosen deck's cards", async () => {
    await cardInBox(1, "mine");
    const other = await service.createDeck("History");
    if (!other.ok) throw new Error("setup failed");
    await service.addCard(other.value.id, "not mine", "answer");
    const queue = await service.getStudyQueue(deckId);
    expect(queue.map((c) => c.front)).toEqual(["mine"]);
  });

  it("A16: an empty deck gives an empty queue", async () => {
    expect(await service.getStudyQueue(deckId)).toEqual([]);
  });

  it("includes every card once, whatever its box", async () => {
    await cardInBox(5);
    await cardInBox(1);
    await cardInBox(5, "another box 5");
    expect(await service.getStudyQueue(deckId)).toHaveLength(3);
  });
});
