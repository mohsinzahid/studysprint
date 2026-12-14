# 04: Study a deck with Leitner boxes

**What to build:** On a deck page, the student presses Study. They see one card's front, press "Show answer" to see the back, then press "Got it" or "Missed it". Each card in the deck is shown once, lowest box first and oldest first within a box. At the end they see "Done: X of Y correct" and a "Study again" button. A deck with no cards shows "This deck has no cards yet." Boxes are only a sort order: no dates. Follow the exact Leitner rules in the spec.

**Blocked by:** 03 (Add and delete cards in a deck).

**Status:** done

- [x] Deck service tests are written first and pass, using the in-memory storage
- [x] A9: "Got it" on a box-2 card moves it to box 3
- [x] A10: "Got it" on a box-5 card leaves it in box 5
- [x] A11: "Missed it" on a box-4 card moves it to box 1
- [x] A12: "Missed it" on a box-1 card leaves it in box 1
- [x] A13: with cards in boxes 3, 1 and 2, the first card in the study queue is the box-1 card, then box 2, then box 3
- [x] A14: two box-1 cards come oldest first
- [x] A15: the study queue only contains the chosen deck's cards
- [x] A16: an empty deck returns an empty queue and the page shows "This deck has no cards yet."
- [x] The queue is fixed when the session starts; answers update the box straight away, and the new order applies next session
- [x] Done screen shows "Done: X of Y correct" and "Study again" starts a new session
