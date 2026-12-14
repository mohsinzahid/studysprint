# Spec: StudySprint flashcards

Status: ready-for-agent

## Problem Statement

Maya is a student with a test coming up. She has a pile of facts to memorise and keeps re-reading the ones she already knows while the hard ones slip past. She wants a simple place to put her facts on flashcards, grouped into decks, and a study mode that keeps showing her the cards she gets wrong until she gets them right, without signing up for anything.

## Solution

StudySprint is a single-page-per-task web app with no login. Maya creates a deck, adds cards (a front and a back), and presses Study. Study mode shows one card at a time: she sees the front, reveals the back, and marks herself "Got it" or "Missed it". Each card sits in a Leitner box from 1 to 5. Getting a card right moves it up a box; missing it sends it back to box 1. Study mode always shows lower boxes first, so the cards she struggles with come up first every time. Boxes are only a sort order: there are no dates and no scheduling.

## User Stories

1. As a student, I can create a deck with a name, so that I can group cards by topic.
2. As a student, I see "Deck name is required." if I try to create a deck with an empty name, so that I don't end up with unnamed decks.
3. As a student, I see "Deck name must be 80 characters or fewer." if my deck name is too long, so that names stay readable.
4. As a student, I can see a list of all decks on the home page, so that I can pick one to work with.
5. As a student, I can open a deck and see its cards (front and back), so that I know what is in it.
6. As a student, I can add a card to a deck with a front and a back, so that I can build up my study material.
7. As a student, I see "Front is required." if I save a card with an empty front, so that every card has a question.
8. As a student, I see "Back is required." if I save a card with an empty back, so that every card has an answer.
9. As a student, I see "Front must be 200 characters or fewer." if the front is too long, so that cards stay short.
10. As a student, I see "Back must be 200 characters or fewer." if the back is too long, so that cards stay short.
11. As a student, a new card starts in box 1, so that new material is studied first.
12. As a student, I can delete a card I made by mistake, so that I can fix a wrong card by deleting and re-adding it.
13. As a student, I can press Study on a deck, so that I start a study session.
14. As a student, I see the front of one card at a time, so that I can try to recall the answer.
15. As a student, I can press "Show answer" to see the back, so that I can check myself.
16. As a student, I can press "Got it" after seeing the answer, so that the card moves up one box.
17. As a student, I can press "Missed it" after seeing the answer, so that the card goes back to box 1.
18. As a student, a card already in box 5 stays in box 5 when I get it right, so that the box never goes past 5.
19. As a student, I am shown cards from lower boxes before higher boxes, so that I practise my weakest cards first.
20. As a student, cards in the same box are shown oldest first, so that the order is predictable.
21. As a student, each card in the deck is shown exactly once per session, so that a session has a clear end.
22. As a student, I see "Done: X of Y correct" at the end of a session, so that I know how I did.
23. As a student, I can press "Study again" on the done screen, so that I can start a new session in the new box order.
24. As a student, if a deck has no cards, pressing Study shows "This deck has no cards yet.", so that I am not shown an empty session.
25. As a student, my decks, cards and boxes are still there when I come back later, so that my progress is not lost.
26. *(Stretch)* As a student, I can delete a deck after confirming "Are you sure?", so that I can remove a topic I no longer need, and all its cards are deleted with it.

## Acceptance Checks

Each of these is a testable check at the deck service seam (see Testing Decisions). Text before or after the value is trimmed; a value that is only spaces counts as empty.

| # | Given | When | Then |
|---|-------|------|------|
| A1 | — | create a deck with name `""` | error "Deck name is required."; no deck saved |
| A2 | — | create a deck with an 81-character name | error "Deck name must be 80 characters or fewer." |
| A3 | — | create a deck with an 80-character name | deck is saved |
| A4 | a deck | save a card with front `""`, back `"Paris"` | error "Front is required."; no card saved |
| A5 | a deck | save a card with front `"Capital of France?"`, back `"   "` | error "Back is required." |
| A6 | a deck | save a card with a 201-character front | error "Front must be 200 characters or fewer." |
| A7 | a deck | save a card with a 201-character back | error "Back must be 200 characters or fewer." |
| A8 | a deck | save a card with a 200-character front and back | card is saved in box 1 |
| A9 | a card in box 2 | record "Got it" | card is in box 3 |
| A10 | a card in box 5 | record "Got it" | card is still in box 5 |
| A11 | a card in box 4 | record "Missed it" | card is in box 1 |
| A12 | a card in box 1 | record "Missed it" | card is still in box 1 |
| A13 | a deck with cards in boxes 3, 1 and 2 | get the study queue | the first card is the box-1 card, then box 2, then box 3 |
| A14 | two box-1 cards, A created before B | get the study queue | A comes before B |
| A15 | two decks | get the study queue for deck 1 | only deck 1's cards are returned |
| A16 | an empty deck | get the study queue | empty list (UI shows "This deck has no cards yet.") |
| A17 | a deck with 2 cards | delete one card | the deck has 1 card |
| A18 *(stretch)* | a deck with 3 cards | delete the deck | the deck and its 3 cards are gone; other decks are unaffected |

## Leitner Rules (exact)

1. There are exactly 5 boxes, numbered 1 to 5.
2. A new card starts in box 1.
3. Correct answer ("Got it"): the box goes up by one. A card in box 5 stays in box 5. In other words, `newBox = min(box + 1, 5)`.
4. Wrong answer ("Missed it"): the card goes back to box 1, whatever box it was in.
5. Study order: sort a deck's cards by box, lowest first. Within the same box, sort by `created_at`, oldest first, then by `id` to break exact ties.
6. Order test: a deck holds three cards in boxes 3, 1 and 2. The next card shown is the box-1 card.
7. Boxes are only a sort order. There are no dates, due times, intervals or scheduling. Every card in the deck is shown once per session, no matter what box it is in.
8. The study queue is worked out when the session starts. Answers update the card's box straight away, but the order of the current session does not change; the new order applies from the next session.

## Implementation Decisions

**Schema** (Supabase Postgres). Match the SQL in the assignment; this is the shape it must have:

```sql
create table decks (
  id          uuid primary key default gen_random_uuid(),
  name        text not null check (char_length(name) between 1 and 80),
  created_at  timestamptz not null default now()
);

create table cards (
  id          uuid primary key default gen_random_uuid(),
  deck_id     uuid not null references decks(id) on delete cascade,
  front       text not null check (char_length(front) between 1 and 200),
  back        text not null check (char_length(back) between 1 and 200),
  box         int  not null default 1 check (box between 1 and 5),
  created_at  timestamptz not null default now()
);
```

- The database checks are a safety net. The server validates first, so that the user sees the friendly messages above, not database errors.
- `on delete cascade` makes the stretch goal (deleting a deck) a single delete.

**Modules**

- **Deck service**: a server-side module that holds all the logic. Operations: `createDeck(name)`, `listDecks()`, `getDeck(deckId)` (deck and its cards), `addCard(deckId, front, back)`, `deleteCard(cardId)`, `getStudyQueue(deckId)`, `recordAnswer(cardId, correct)`, and *(stretch)* `deleteDeck(deckId)`. It validates input and applies the Leitner rules. Validation errors come back as a result value with the exact message text, not as thrown exceptions.
- **Storage interface**: a small interface the deck service is given (insert, select, update and delete for decks and cards). It has two implementations:
  - an in-memory fake used by tests;
  - a Supabase adapter that uses `SUPABASE_SECRET_KEY` from `process.env` and only runs on the server.
- **Pages** (Next.js App Router): a home page (deck list and new-deck form), a deck page (card list, add-card form, Study button, and *(stretch)* a delete-deck button), and a study page (front, Show answer, Got it / Missed it, done screen). Pages call the deck service through server actions. No client component imports the Supabase adapter or reads the secret key.
- The deck page does **not** show box counts. Boxes are only a sort order.

## Testing Decisions

- **One seam: the deck service.** Every acceptance check above is a Vitest test that calls a deck service operation with the in-memory storage and asserts what comes back. Tests are written before the code.
- Good tests check external behaviour only: what each operation returns and what is stored afterwards. They do not test private helpers, the order of storage calls, or how the sort is coded.
- **Not unit-tested:** the Supabase adapter and the pages. They stay thin and are checked by hand with `npm run dev` against the real database.
- No React component tests and no test database. Each would add a dependency, and `CLAUDE.md` says to ask before adding a package.
- Prior art: none. This is the first code in the repo, so these tests set the pattern.

## Out of Scope

- Login, accounts or per-user data. Everyone shares the same decks.
- Editing decks or cards. To fix a card, delete it and add it again.
- Images, audio or rich text on cards.
- Stats, streaks, charts, history, or box counts on the deck page.
- Dates, due times, spaced-repetition intervals or calendar scheduling.
- Any AI or paid API. Supabase is the only external service.
- Deleting a deck is a **stretch goal**, not part of the main build. Build it only after everything else is done.
- Import/export, search, sharing, tags, and reordering cards by hand.

## Further Notes

- Two-hour build. Suggested ticket order: schema → deck service with tests (validation, Leitner rules, queue) → Supabase adapter → pages → stretch: delete deck.
- Deck name limit is 80 characters (from the assignment SQL). This replaces the 50 suggested during planning.
- Keep files under ~200 lines.
