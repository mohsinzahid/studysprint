import { beforeEach, describe, expect, it } from "vitest";
import { createDeckService } from "./deck-service";
import { createMemoryStorage } from "./memory-storage";

let service: ReturnType<typeof createDeckService>;

beforeEach(() => {
  service = createDeckService(createMemoryStorage());
});

describe("createDeck", () => {
  it("A1: rejects an empty name and saves nothing", async () => {
    const result = await service.createDeck("");
    expect(result).toEqual({ ok: false, error: "Deck name is required." });
    expect(await service.listDecks()).toEqual([]);
  });

  it("A1: treats a name of only spaces as empty", async () => {
    const result = await service.createDeck("   ");
    expect(result).toEqual({ ok: false, error: "Deck name is required." });
  });

  it("A2: rejects an 81-character name", async () => {
    const result = await service.createDeck("a".repeat(81));
    expect(result).toEqual({
      ok: false,
      error: "Deck name must be 80 characters or fewer.",
    });
  });

  it("A3: saves an 80-character name", async () => {
    const result = await service.createDeck("a".repeat(80));
    expect(result.ok).toBe(true);
    expect((await service.listDecks()).map((d) => d.name)).toEqual(["a".repeat(80)]);
  });

  it("trims spaces around the name before saving", async () => {
    await service.createDeck("  Biology  ");
    expect((await service.listDecks())[0].name).toBe("Biology");
  });
});

describe("listDecks", () => {
  it("lists every created deck", async () => {
    await service.createDeck("French");
    await service.createDeck("Biology");
    const names = (await service.listDecks()).map((d) => d.name);
    expect(names).toEqual(expect.arrayContaining(["French", "Biology"]));
    expect(names).toHaveLength(2);
  });
});
