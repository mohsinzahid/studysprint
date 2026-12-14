# 02: Deploy to Vercel

**What to build:** The app from ticket 01 is live on Vercel. A student can open the public URL, create a deck, refresh, and still see it. Supabase env vars are set in the Vercel project settings, never committed.

**Blocked by:** 01 (Create a deck and see the deck list).

**Status:** done (auto-deploy from GitHub pending repo access)

- [ ] Vercel project is linked to the repo and deploys from `main`
- [x] Supabase env vars are set in Vercel; no secrets in the repo or build logs
- [x] Production URL loads the home page
- [x] Creating a deck in production works and the deck is still there after a refresh
- [x] Creating a deck with an empty name in production shows "Deck name is required."
