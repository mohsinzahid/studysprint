# 06: Polish the UI

**What to build:** Make StudySprint look like a calm study app, using the `frontend-design` skill. Warm off-white background, one strong accent colour, a big readable card in the centre of study mode that flips to show the answer, and clear "Got it" / "Missed it" buttons. It must work on a phone screen. No behaviour changes: every message text and every acceptance check from tickets 01, 03 and 04 still holds.

**Blocked by:** 04 (Study a deck with Leitner boxes).

**Status:** ready-for-agent

- [ ] Warm off-white background and one accent colour, set once as theme tokens
- [ ] A distinctive, readable typeface (not the scaffold default)
- [ ] Study card flips to show the answer; with reduced motion it swaps without animation
- [ ] "Got it" / "Missed it" are large, clearly different buttons
- [ ] Home, deck and study pages work at 375px wide and on desktop
- [ ] `npm test`, `npm run lint` and `npm run build` still pass
