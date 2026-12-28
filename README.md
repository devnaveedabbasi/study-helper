# Study Helper

Study Helper turns a book, a topic or a YouTube video into short lessons. You study one lesson at a time, take a quiz, and the next lesson opens.

**Roman Urdu mein:** PDF, topic ya YouTube link do. App us ke chote chote lessons banati hai, aasan English aur Roman Urdu mein. Lesson parho, quiz do, phir agla lesson khulta hai.

![A lesson with the assistant](docs/images/lesson.png)

## Why

Big books and long videos are hard to finish. This app cuts them into small parts, explains each part simply, and checks that you understood it before you move on.

## How it works

1. **Sign up** and answer four short questions: your work, interests, level and language.
2. **Add a source:** a PDF (up to 50 MB and 1000 pages), a topic, or a public YouTube video (up to 8 hours).
3. **Check the outline.** The AI suggests the lessons. You can rename, move, add or delete them.
4. **Read the lesson.** It is written only when you open it, from its own pages or its own part of the video.
5. **Take the quiz.** This finishes the lesson and lets you open the next one.

## What you can do

| Feature | What it does |
|---|---|
| Lesson | Explanation in steps, commands or code, example, diagram, memory trick, notes and interview questions |
| Regenerate | Writes a lesson again, up to 3 times. Old versions are kept |
| Ask | Select any text in a lesson and ask the assistant about it |
| Explain it to me | Explain the lesson in your own words and get a score |
| Revise | Questions you got wrong come back after 1, 3 and 7 days |
| Exam plan | Give your exam date and get a plan for each day |
| Progress | Finished lessons, quiz scores, weak topics and your streak |

![The score in Explain it to me](docs/images/explain.png)

## Built with

| Part | Tool |
|---|---|
| App and API | Next.js 16, React 19, TypeScript |
| Design | Tailwind CSS |
| Browser state | Zustand |
| Database | MongoDB with Mongoose |
| Login | JWT in an httpOnly cookie, passwords hashed with bcrypt |
| PDF storage | Cloudinary |
| AI | Google Gemini |
| Tests | Vitest and Playwright |

## Run it on your computer

You need Node.js (made and tested with version 24), and accounts for [MongoDB Atlas](https://www.mongodb.com/atlas), [Cloudinary](https://cloudinary.com) and [Google AI Studio](https://aistudio.google.com).

1. Install the packages:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and fill it in:

   | Name | What it is |
   |---|---|
   | `GEMINI_API_KEY` | Key from Google AI Studio |
   | `MONGODB_URI` | Connection string from MongoDB Atlas |
   | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | From the Cloudinary dashboard |
   | `JWT_SECRET` | Any long random text, at least 32 characters |

3. In MongoDB Atlas, allow your computer's IP address under Network Access.
4. Start the app and open the address it prints:
   ```bash
   npm run dev
   ```

Never share `.env` or commit it. The keys are used only on the server.

## Common problems

| You see | What to do |
|---|---|
| "The AI is busy right now" | Google's servers are full. Try again in a minute |
| "The AI limit is used up for now" | Your Gemini plan has no requests left. Wait, or turn on billing. The Free Tier is too small for videos longer than about 1.5 hours |
| "Missing or wrong in .env" | The message names the values to fix |
| The app cannot reach the database | Check your IP address in MongoDB Atlas |
| A PDF is refused | It must contain real text. Scanned pages do not work |

## Folders

```
src/
  app/          pages and API routes
  components/   parts of the screens, by feature
  stores/       Zustand stores
  lib/          browser helpers. api-client.ts sends every request
  shared/       input checks, types and rules for both sides
  server/       services, database, AI and storage. Never sent to the browser
tests/          unit, database, browser and real AI tests
docs/           plans and reports
```

A request goes: screen → `api-client.ts` → API route → service → database, Cloudinary or Gemini.

## Test

```bash
npm run lint
npx tsc --noEmit
npm test           # unit, database and browser tests
npm run test:live  # real Gemini, costs a few cents
```

`npm test` needs Google Chrome and `.env`. It uses a separate database, `study_helper_test`, and a fake AI. It does use your real Cloudinary account, and deletes its files afterwards.

## More to read

These are written in Roman Urdu.

- [Requirements](docs/REQUIREMENTS.md): what the app must do
- [Design](docs/DESIGN.md): how it is built, and the daily limits
- [Phases](docs/PHASES.md): the order of the work
- [QC report](docs/QC_REPORT.md): test results and known problems
- [Database diagram](docs/db-diagram.html): open it in a browser

## Not ready yet

There is no password reset, and the app has not been put online yet. The AI can make mistakes, so check important facts.
