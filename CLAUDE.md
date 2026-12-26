@AGENTS.md

# Study Helper

Turns a book or topic into short lessons, one at a time. The plan is in `docs/plain.pdf`.

## Rules
- Work in small steps.
- Never put secrets in code. `GEMINI_API_KEY` is used only on the server, never in a `NEXT_PUBLIC_` variable.
- Write lessons in simple English and Roman Urdu. Keep all interface text short and simple.
- Test before saying done: `npm run lint`, `npx tsc --noEmit`, `npm test`.

## Current state
- Frontend only. No backend, database, real login or AI calls.
- Screens get and change data only through `mock/api.ts`. Keep its function names and return types when adding the backend.
- One lesson at a time: submitting the quiz finishes a lesson, and Next unlocks the following one.
