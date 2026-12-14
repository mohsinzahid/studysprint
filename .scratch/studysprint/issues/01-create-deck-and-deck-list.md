# 01: Create a deck and see the deck list

**What to build:** A student opens the home page, types a deck name, and creates a deck. All decks are listed on the home page and are still there after a refresh. This ticket also sets up the project (Next.js App Router + TypeScript, Tailwind, Vitest), creates both tables from the spec (`decks` and `cards`), and adds the deck service with its storage interface: an in-memory fake for tests and a Supabase adapter that only runs on the server and reads `SUPABASE_SECRET_KEY` from `process.env`. See `.scratch/studysprint/spec.md`.

**Blocked by:** None (can start immediately).

**Status:** ready-for-agent

- [ ] `npm run dev`, `npm test`, `npm run lint` and `npm run build` all work
- [ ] `decks` and `cards` tables exist in Supabase exactly as in the spec schema (`cards` included, so later tickets need no schema change)
- [ ] Deck service tests are written first and pass, using the in-memory storage
- [ ] A1: creating a deck with an empty (or only-spaces) name returns "Deck name is required." and saves nothing
- [ ] A2: an 81-character name returns "Deck name must be 80 characters or fewer."
- [ ] A3: an 80-character name is saved
- [ ] Home page shows the new-deck form and the list of all decks; errors appear next to the form
- [ ] No client component imports the Supabase adapter or reads the secret key
- [ ] `.env*` files are git-ignored; an `.env.example` lists variable names only
