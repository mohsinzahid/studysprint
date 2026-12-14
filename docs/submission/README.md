# StudySprint submission

| # | Item | Where |
|---|------|-------|
| 1 | GitHub repo | https://github.com/mohsinzahid/studysprint |
| 2 | Live Vercel URL | https://studysprint-dun.vercel.app |
| 3 | PRD | [`.scratch/studysprint/spec.md`](../../.scratch/studysprint/spec.md) |
| 4 | Tickets | [`.scratch/studysprint/issues/`](../../.scratch/studysprint/issues/) |
| 5 | `npm test` passing | [`npm-test.png`](npm-test.png) (29 tests) |
| 6 | `git log --oneline` | [`git-log.png`](git-log.png) |
| 7 | Reflection | below |

Stretch goal done: delete a deck with an "Are you sure?" step (ticket 05).

## Reflection

**1. Which /grill-me recommendation did you disagree with, and why?**
It suggested a 50-character limit for deck names. I changed it to 80 because the assignment's database schema allows 80. The app should check the same rule as the database, or valid names get rejected (or, the other way round, the database throws an ugly error).

**2. What did you cut from scope, and why?**
Login, editing decks and cards (you delete and re-add a card instead), box counts and stats, due dates and spaced-repetition intervals, and import/export. Each one adds screens, states or tests without proving the core loop: make a deck, add cards, study with Leitner boxes, ship it.

**3. Name one bug or mistake that a test or `git diff` caught.**
The first live check failed with "new row violates row-level security policy". The app worked, but `.env.local` held the *publishable* key, not the secret key, and RLS correctly blocked writes. A check of the key's type (without printing it) found it. Also, `git status` showed there was no `.gitignore` and that local AI-tool files were being committed. That was fixed before any secret existed.

**4. What's the difference between your CLAUDE.md rules and a skill like tdd?**
CLAUDE.md holds the rules for this project that apply all the time: the stack, the commands, "secrets only from process.env", "ask before adding a package", the 200-character limit. A skill is a reusable recipe for one kind of task, like tdd's "write a failing test, see it fail, then make it pass". It's loaded only when that task comes up, and it works the same in any project.

**5. Why must `.env.local` never be committed, and where do the keys live in production?**
It holds `SUPABASE_SECRET_KEY`, which bypasses row-level security. Anyone who saw it in a public repo could read or delete the whole database. In production the keys live in Vercel's project settings (Environment Variables). They're encrypted there and given to the server at runtime, never to the browser or the repo.
