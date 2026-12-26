# Study Helper

Turns a book or topic into short lessons, one at a time. This version is a frontend demo with sample data.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000. Any email and password work.

## Folders

- `src/app`: screens
- `src/components`: shared parts
- `src/lib`: small helpers
- `mock/api.ts`: every data function the screens use. Replace these with real requests later.
- `mock/content.ts`: the sample AWS lessons
- `public/images`: free-license photos. Keep the credits in `mock/photo-credits.json`; the page is `/credits`.
- `tests`: browser tests

Demo data is saved in your browser. Use **Account menu → Reset demo** to clear it.

## Check

```bash
npm run lint
npx tsc --noEmit
npm test        # builds the app, then runs browser tests (needs Google Chrome)
```
