# Study Helper

Turns a PDF, a topic or a YouTube video into short lessons, one at a time.

## Run

1. Copy `.env.example` to `.env` and fill it in.
2. `npm install`
3. `npm run dev`, then open the address it prints.

Your computer's IP address must be allowed in MongoDB Atlas.

## Folders

- `src/app`: pages and API routes
- `src/components`: screen parts, by feature
- `src/stores`: Zustand stores
- `src/lib/api-client.ts`: every request the screens make
- `src/shared`: input checks, types and rules used on both sides
- `src/server`: services, database, AI and storage. Never sent to the browser.
- `docs`: requirements, design, phases, QC report and database diagram

## Check

```bash
npm run lint
npx tsc --noEmit
npm test           # unit, database and browser tests. Needs Google Chrome and .env
npm run test:live  # real Gemini, costs a few cents
```

`npm test` uses a separate database, `study_helper_test`, and a fake AI. It does use the real Cloudinary account and deletes its files.
