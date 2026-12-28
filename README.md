# Study Helper

Study Helper turns a book, a topic or a YouTube video into short lessons. You study one lesson at a time, take a quiz, and the next lesson opens.

I built it for myself, I use it, and it helps me. If you find the idea useful, take it and make it yours.

<table>
  <tr>
    <td width="33%" align="center"><a href="docs/images/upload.png"><img src="docs/images/upload.png" alt="New book page with a PDF chosen"></a><br><b>1. Upload</b></td>
    <td width="33%" align="center"><a href="docs/images/outline.png"><img src="docs/images/outline.png" alt="List of lessons that can be renamed, moved or removed"></a><br><b>2. Check the outline</b></td>
    <td width="33%" align="center"><a href="docs/images/lesson.png"><img src="docs/images/lesson.png" alt="A lesson with the assistant next to it"></a><br><b>3. Read and ask</b></td>
  </tr>
  <tr>
    <td width="33%" align="center"><a href="docs/images/quiz.png"><img src="docs/images/quiz.png" alt="A quiz question with three answers"></a><br><b>4. Take the quiz</b></td>
    <td width="33%" align="center"><a href="docs/images/explain.png"><img src="docs/images/explain.png" alt="A score of 33 percent with the missing ideas"></a><br><b>5. Explain it yourself</b></td>
    <td width="33%" align="center"><a href="docs/images/exam-plan.png"><img src="docs/images/exam-plan.png" alt="A plan with one lesson for each day"></a><br><b>6. Plan for your exam</b></td>
  </tr>
</table>

Click a picture to see it bigger.

## The problem

- Big books and long videos are hard to finish. Starting is easy, keeping going is hard.
- Many explanations are long, or use difficult words.
- You read or watch something, feel that you understood it, and forget it a few days later.
- When you get stuck, you have to leave your book or video and search for the answer somewhere else.

## The solution

- The app cuts the book or video into small lessons and shows you one at a time.
- Each lesson is short and in simple words, in English, Roman Urdu or both. It has an example and a diagram.
- A quiz ends every lesson, and the questions you got wrong come back later.
- An assistant sits next to the lesson. Select any line and ask about it.

## Why not just use ChatGPT?

You can. ChatGPT and other AI chats can explain a topic and write a quiz, and this app also uses an AI, Google Gemini. A chat is great for one quick question.

The hard part is finishing a whole book. In a chat, you have to plan that yourself: what to ask next, where you stopped, what you got wrong. This app does that work for you.

| | In a normal chat | In Study Helper |
|---|---|---|
| What to study next | You decide and write a prompt each time | The outline is ready, and the next lesson is waiting |
| Staying on track | Easy to jump around and get lost | One lesson at a time, opened by finishing the last one |
| Source | You choose what to share and what to ask about | Each lesson is written from its own pages or its own part of the video |
| Form of the answer | Depends on your prompt | Always the same: steps, example, diagram, notes, quiz |
| Your mistakes | You have to remember them | Wrong answers come back after 1, 3 and 7 days |
| Progress | You keep track yourself | Scores, weak topics, streak and an exam plan |

In short: a chat answers your questions. Study Helper takes you from the first page to the last.

## How it helps you

- **You save time.** You start with the main points, not with hours of reading or watching.
- **You keep going.** One small lesson feels possible, even on a busy day.
- **You know what you know.** Scores and weak topics show what to study again.
- **You study your own material.** Use your own book, your own topic or a video you like.

## Free to use, change and share

- **You pay me nothing.** Use the app with your own keys. Google, MongoDB, Cloudinary and Resend have free plans. Only they can charge you, if you turn on billing or choose a paid plan.
- **Make it yours.** Change the design, add features, fix what you do not like.
- **Offer it to others.** You can run it as a service for your students, your friends or your customers. Read [Not ready yet](#not-ready-yet) first.

## How it works

1. **Sign up**, confirm your email with a 6-digit code, and answer four short questions: your work, interests, level and language.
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

## Built with

| Part | Tool |
|---|---|
| App and API | Next.js 16, React 19, TypeScript |
| Design | Tailwind CSS |
| Browser state | Zustand |
| Database | MongoDB with Mongoose |
| Login | JWT in an httpOnly cookie, passwords hashed with bcrypt |
| Email codes | Resend |
| PDF storage | Cloudinary |
| AI | Google Gemini |
| Tests | Vitest and Playwright |

## Use it yourself

Anyone can run this app with their own keys. You do not need to change any code: put your keys in one file, `.env`, and start.


### 1. Get the code ready

Install [Node.js](https://nodejs.org) (the app is made and tested with version 24). Then run:

```bash
git clone https://github.com/devnaveedabbasi/study-helper.git
cd study-helper
npm install
```

### 2. Make your `.env` file

Copy `.env.example` and name the copy `.env`:

```bash
cp .env.example .env
```

### 3. Add your own keys

All four services let you start with a free account.

| Name in `.env` | Where to get it |
|---|---|
| `GEMINI_API_KEY` | Open [Google AI Studio](https://aistudio.google.com/apikey), sign in and create an API key |
| `MONGODB_URI` | In [MongoDB Atlas](https://www.mongodb.com/atlas), make a cluster and a database user. Press Connect, choose Drivers, copy the connection string and put your password in it |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | In [Cloudinary](https://cloudinary.com), open the API Keys page in the settings |
| `RESEND_API_KEY` | In [Resend](https://resend.com), open API Keys and create a key. It sends the codes for new accounts and forgotten passwords |
| `JWT_SECRET` | Make it yourself with the command below |

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

When it is filled in, `.env` looks like this:

```bash
GEMINI_API_KEY=your-gemini-key
MONGODB_URI=mongodb+srv://user:password@cluster.example.mongodb.net
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-cloudinary-key
CLOUDINARY_API_SECRET=your-cloudinary-secret
RESEND_API_KEY=your-resend-key
JWT_SECRET=the-long-text-from-the-command
```

In MongoDB Atlas, also allow your computer's IP address under Network Access.

### 4. Start

```bash
npm run dev
```

Open the address it prints, usually http://localhost:3000. Sign up and add your first book.

### Good to know

- **Emails to other people.** Without your own domain, Resend sends only to the email of your Resend account. So sign up in the app with that same email. To let other people sign up, verify a domain in Resend and set `MAIL_FROM` in `.env`, for example `Study Helper <hello@your-domain.com>`.
- **Your keys are yours.** Never share `.env` or put it on GitHub. Git already ignores it, and the app uses the keys only on the server.
- **Cost.** A free Gemini key is enough to try the app, but it has small daily limits. For daily use or long videos, turn on billing in Google AI Studio. Google then charges your account for what you use.
- **Other Gemini models.** Set `AI_LESSON_MODEL` and `AI_FAST_MODEL` in `.env` if you want different ones.

## Common problems

| You see | What to do |
|---|---|
| "The AI is busy right now" | Google's servers are full. Try again in a minute |
| "The AI limit is used up for now" | Your Gemini plan has no requests left. Wait, or turn on billing. The Free Tier is too small for videos longer than about 1.5 hours |
| "Missing or wrong in .env" | The message names the values to fix |
| The app cannot reach the database | Check your IP address in MongoDB Atlas |
| "We could not send the email", or no code arrives | Check the spam folder, `RESEND_API_KEY`, and `MAIL_FROM` if the email is not your own |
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
docs/           plans and reports
```

A request goes: screen → `api-client.ts` → API route → service → database, Cloudinary or Gemini.

## Check your changes

```bash
npm run lint
npx tsc --noEmit
npm run build
```

The automatic tests are not part of this repository, so `npm test` does not work in a fresh copy. The [QC report](docs/QC_REPORT.md) has their results.

## More to read

These are written in Roman Urdu.

- [Requirements](docs/REQUIREMENTS.md): what the app must do
- [Design](docs/DESIGN.md): how it is built, and the daily limits
- [Phases](docs/PHASES.md): the order of the work
- [QC report](docs/QC_REPORT.md): test results and known problems
- [Database diagram](docs/db-diagram.html): open it in a browser

## Not ready yet

The app has not been put online yet. The AI can make mistakes, so check important facts.

If you run it for other people, everything they do uses your keys, and any cost comes to you. Set up your own email domain first, and check the daily limits in [rate-limit.ts](src/server/http/rate-limit.ts).

## License

[MIT](LICENSE). Use it, change it and share it. Just keep the license text with the code.
