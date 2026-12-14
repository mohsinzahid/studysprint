import type { Result } from "./types";

export const DECK_NAME_MAX = 80;
export const CARD_SIDE_MAX = 200;

// Trims the value, then checks it is present and not too long.
function requiredText(raw: string, label: string, max: number): Result<string> {
  const value = raw.trim();
  if (value === "") return { ok: false, error: `${label} is required.` };
  if (value.length > max) return { ok: false, error: `${label} must be ${max} characters or fewer.` };
  return { ok: true, value };
}

export function validateDeckName(raw: string): Result<string> {
  return requiredText(raw, "Deck name", DECK_NAME_MAX);
}

export function validateCard(front: string, back: string): Result<{ front: string; back: string }> {
  const f = requiredText(front, "Front", CARD_SIDE_MAX);
  if (!f.ok) return f;
  const b = requiredText(back, "Back", CARD_SIDE_MAX);
  if (!b.ok) return b;
  return { ok: true, value: { front: f.value, back: b.value } };
}
