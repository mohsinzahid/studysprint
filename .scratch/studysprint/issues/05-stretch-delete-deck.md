# 05: Stretch: delete a deck

**What to build:** On the deck page, the student presses "Delete deck", confirms "Are you sure?", and is taken back to the home page. The deck and all its cards are gone; other decks are untouched. This is a stretch goal: build it only after 01–04 are done.

**Blocked by:** 01 (Create a deck and see the deck list). Build last.

**Status:** ready-for-agent

- [ ] Deck service test is written first and passes, using the in-memory storage
- [ ] A18: deleting a deck with 3 cards removes the deck and its 3 cards; other decks and their cards are unaffected
- [ ] Cancelling the "Are you sure?" confirmation deletes nothing
- [ ] Deleting relies on the `on delete cascade` foreign key in Supabase
