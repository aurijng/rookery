# Rookery

A private, invite-only chess community for a school. Stack: Next.js 14, Tailwind, Supabase (Postgres, Auth, RLS), chess.js, react-chessboard, Stockfish (WASM).

## Status (stage 1 of 10)
| Feature | State |
|---|---|
| Invite-code registration + email verification (enforced by DB trigger) | Written, **not yet tested** |
| Login / logout / session middleware | Written, **not yet tested** |
| Profiles with row-level security | Written, **not yet tested** |
| Play vs 6 Stockfish bots (skill level, depth, think time) | Written, **not yet tested** |
| noindex headers, robots.txt | Done |
| Friends, challenges, clubs, messaging, puzzles, analysis, tournaments, i18n, themes | **Not started** |

Nothing here has been run yet. Follow setup, then report any errors.

## Setup
1. Create a free project at supabase.com.
2. SQL Editor: paste `supabase/migrations/0001_auth_invites_profiles.sql`, run it, then insert your invite code(s) with the example at the bottom of the file.
3. Auth settings: enable email confirmations; add `http://localhost:3000/auth/callback` (and your deployed URL) to Redirect URLs.
4. `cp .env.example .env.local` and fill in the project URL and anon key (Project Settings, API).
5. `npm install && npm run dev`, then open http://localhost:3000.
6. Deploy on Vercel with the same two environment variables.

## Security notes
- Invite codes live in a table with RLS enabled and no policies, so browsers can never read them. Validation happens in a `before insert` trigger on `auth.users`.
- The URL is not treated as a secret. Every page needs a session, and every table needs RLS.
- Before launch: move `rating` fields out of user-editable rows, add rate limiting (Supabase Auth settings), and add a reports table.

## Roadmap (next stages)
Friends and challenges, clubs, realtime messaging, puzzles, post-game analysis, seasons, achievements, i18n.
