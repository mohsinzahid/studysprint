import type { Card } from "./types";

export const MIN_BOX = 1;
export const MAX_BOX = 5;

// Correct: up one box, capped at 5. Wrong: back to box 1.
export function nextBox(box: number, correct: boolean): number {
  return correct ? Math.min(box + 1, MAX_BOX) : MIN_BOX;
}

// Lowest box first; within a box, oldest first; id breaks exact ties.
export function studyOrder(cards: Card[]): Card[] {
  return [...cards].sort(
    (a, b) =>
      a.box - b.box ||
      a.created_at.localeCompare(b.created_at) ||
      a.id.localeCompare(b.id),
  );
}
