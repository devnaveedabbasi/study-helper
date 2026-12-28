@AGENTS.md

# Study Helper

Turns a book or topic into short lessons, one at a time. The plan is in `docs/plain.pdf`.

## Rules
- Work in small steps.
- Never put secrets in code. `GEMINI_API_KEY` is used only on the server, never in a `NEXT_PUBLIC_` variable.
- Write lessons in simple English and Roman Urdu. Keep all interface text short and simple.
- Test before saying done: `npm run lint`, `npx tsc --noEmit`, `npm test`.

## Current state
- Full app: MongoDB, JWT login, Cloudinary PDFs, Gemini. Design is in `docs/DESIGN.md`, test results in `docs/QC_REPORT.md`.
- Screens talk to the server only through `src/lib/api-client.ts`. Routes stay thin; rules live in `src/server/services`.
- Every query includes `userId`. Every route uses `route()` or `publicRoute()`.
- One lesson at a time: submitting the quiz finishes a lesson, and Next unlocks the following one.
- Gemini refuses big JSON schemas. After changing `lesson-schema.ts`, run `npm run test:live` (costs a few cents).
