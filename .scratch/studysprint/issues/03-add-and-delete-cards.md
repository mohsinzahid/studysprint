# 03: Add and delete cards in a deck

**What to build:** A student clicks a deck on the home page and lands on the deck page, which shows the deck name and its cards (front and back). They can add a card with a front and a back, and see the exact error message if one is missing or too long. New cards start in box 1. They can delete a card. The deck page shows no box counts.

**Blocked by:** 01 (Create a deck and see the deck list).

**Status:** ready-for-agent

- [ ] Deck service tests are written first and pass, using the in-memory storage
- [ ] A4: saving a card with an empty front returns "Front is required." and saves nothing
- [ ] A5: saving a card with a back of only spaces returns "Back is required."
- [ ] A6: a 201-character front returns "Front must be 200 characters or fewer."
- [ ] A7: a 201-character back returns "Back must be 200 characters or fewer."
- [ ] A8: a 200-character front and back is saved, in box 1
- [ ] A17: deleting one of a deck's 2 cards leaves 1 card
- [ ] Validation runs on the server; errors show next to the add-card form
- [ ] Deck page lists the cards and has no box counts or stats
