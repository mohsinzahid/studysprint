export type Deck = { id: string; name: string; created_at: string };

export type Card = {
  id: string;
  deck_id: string;
  front: string;
  back: string;
  box: number;
  created_at: string;
};

export type Result<T> = { ok: true; value: T } | { ok: false; error: string };
