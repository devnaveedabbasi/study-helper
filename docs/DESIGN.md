# Design

Kya banana hai, woh [REQUIREMENTS.md](REQUIREMENTS.md) mein hai. Database ka diagram: [db-diagram.html](db-diagram.html), browser mein kholo.

## 1. Stack
| Kaam | Cheez |
|---|---|
| App aur API | Next.js 16 App Router, TypeScript strict |
| Design | Tailwind CSS |
| Screen ki state | Zustand |
| Database | MongoDB, Mongoose |
| Login | JWT (`jose`), bcrypt (`bcryptjs`) |
| Input check | Zod |
| PDF file | Cloudinary, private |
| PDF ka text | `unpdf` |
| AI | Gemini, `@google/genai` |
| Tests | Vitest aur Playwright |

## 2. Pattern: har layer ka ek kaam

```
Screen → hook ya store → api-client → API route → service → model → MongoDB
                                                     ↘ provider → Gemini, Cloudinary
```

| Layer | Kaam | Kya nahi karti |
|---|---|---|
| Component | Dikhana, click lena | `fetch` nahi |
| `lib/api-client.ts` | Server se baat, errors ek jagah | Screen ka logic nahi |
| API route | Login, limit aur input check, phir service ko bulana | Database query nahi |
| Service | App ke asool, jaise "quiz ke baad hi Next" | Request ya cookie nahi |
| Model | Data ki shakal aur indexes | App ka logic nahi |
| Provider | Gemini aur Cloudinary se baat | App ka logic nahi |

**Yeh patterns kahan use honge**
- **Wrapper:** `route()` har API par login, rate limit, Zod aur error ka kaam karta hai. Yeh code dobara kahin nahi likha jata.
- **Adapter:** `ai` aur `storage` providers. Kal Gemini ya Cloudinary badla to sirf ek folder badlega.
- **Strategy:** PDF, topic aur YouTube, teeno ka ek hi interface: `prepare()` aur `lessonInput()`. Naya source add karna ho to purana code nahi chhedna.

## 3. Folders

```
src/
  app/
    (auth)/ (app)/            # sirf pages, patle
    api/                      # sirf routes, patle
  components/
    ui/                       # Button, Field, Page, Bar: poori app ke liye
    account/ assistant/ books/ layout/ lesson/ study/
  stores/                     # Zustand: session, assistant, outline, data
  lib/                        # api-client, useApi, useAction, text
  shared/                     # Zod schemas, types aur asool jo dono taraf chalte hain
  server/                     # "server-only", browser mein kabhi nahi jata
    http/                     # route(), errors, rate-limit
    auth/session.ts           # JWT cookie
    db/                       # connection, models
    services/                 # account, books, lessons, chat, study, prompts
    sources/                  # pdf, topic, youtube
    providers/                # ai/, storage, photos
    env.ts                    # .env ka check
tests/ unit/ integration/ e2e/ live/
```

Zustand mein sirf woh cheez hai jo kai components use karte hain. Ek hi component ki choti state, jaise quiz ka chuna hua jawab, `useState` mein hai.

## 4. Duplicate code se bachne ke asool
1. Data ki shakal ek dafa Zod mein likhi jaye. Types usi se niklein.
2. Button, input, card aur loading sirf `components/ui` se.
3. Koi cheez doosri dafa chahiye ho to shared jagah par le jao, copy mat karo.
4. Rang aur theme sirf `globals.css` ke variables se.
5. Ek component ek kaam kare. 200 lines se bara ho to todne ka socho.
6. Jo code use nahi ho raha woh delete ho.

## 5. Database

Database ka naam `study_helper`. 13 collections.

| Collection | Kya rakhti hai | Kis se judi hai |
|---|---|---|
| `users` | Account aur 4 sawalon ke jawab | - |
| `emailCodes` | Email ke code ka hash, khud delete hota hai | `userId` → users |
| `books` | Title, source, hidayat, status | `userId` → users |
| `pages` | PDF ke har page ka text | `bookId` → books |
| `lessons` | Outline ki line, aur lesson ka status | `userId` → users, `bookId` → books, `activeVersionId` → lessonVersions |
| `lessonVersions` | Lesson ka poora content aur quiz | `lessonId` → lessons |
| `quizAttempts` | Diye hue quiz | `userId` → users, `lessonId` → lessons, `versionId` → lessonVersions |
| `reviews` | Dobara poochne wale sawal | `userId` → users, `bookId` → books, `lessonId` → lessons, `versionId` → lessonVersions |
| `messages` | Assistant ki chat | `userId` → users, `lessonId` → lessons |
| `exams` | Exam ki date | `userId` → users, `bookId` → books |
| `activityDays` | Streak ke din | `userId` → users |
| `aiUsage` | Har AI call ke tokens | `userId` → users |
| `rateLimits` | Requests ki ginti, khud delete hoti hai | - |

**Rishte**
- Ek user ki kai books. Ek book ke kai lessons aur, PDF ho to, kai pages.
- Ek lesson ke kai versions. Us waqt wala version `activeVersionId` batata hai.
- Ek version ke andar hi quiz ke sawal hain, kyunke woh hamesha saath parhe jate hain. `questionId` usi andar wale sawal ki id hai.
- Ek user ka ek waqt mein ek exam.

**Indexes**
| Collection | Index |
|---|---|
| `users` | `email` unique |
| `emailCodes` | `userId, purpose` unique, `expiresAt` TTL |
| `books` | `userId, createdAt` |
| `pages` | `bookId, number` unique |
| `lessons` | `bookId, position` |
| `lessonVersions` | `lessonId, number` unique |
| `quizAttempts` | `userId, lessonId, createdAt` |
| `reviews` | `userId, due`; aur `userId, versionId, questionId` unique |
| `messages` | `userId, lessonId, createdAt` |
| `exams` | `userId` unique |
| `activityDays` | `userId, day` unique |
| `aiUsage` | `userId, createdAt` |
| `rateLimits` | `expiresAt` TTL |

**Delete:** MongoDB khud judi hui cheezein delete nahi karta. `books` service pehle Cloudinary ki file, phir pages, lessons, versions, attempts, reviews, messages aur exam delete karegi, aur aakhir mein book.

**Din aur timezone:** `due`, `date` aur `day` user ke apne timezone ka din hain, jaise `2026-12-26`. Is liye `users.timezone` save hota hai.

## 6. API

Har jawab ek hi shakal mein: `{ "data": … }` ya `{ "error": { "code", "message" } }`.

| Method | Route | Kaam |
|---|---|---|
| POST | `/api/auth/signup`, `/login`, `/logout` | Account |
| POST | `/api/auth/code`, `/verify`, `/reset` | Code bhejna, email confirm, naya password |
| PATCH | `/api/me` | Profile |
| POST | `/api/uploads` | PDF ke liye signed upload |
| GET, POST | `/api/books` | Meri books, nayi book aur us ki outline |
| GET, DELETE | `/api/books/[bookId]` | Ek book |
| PUT | `/api/books/[bookId]/outline` | Outline save ya approve |
| GET, PATCH | `…/lessons/[number]` | Lesson; version chunna, helpful, report |
| POST | `…/lessons/[number]/generate` | Pehla ya naya version |
| POST | `…/lessons/[number]/quiz`, `/next`, `/explain` | Practice |
| GET, POST | `…/lessons/[number]/messages` | Assistant, jawab stream hota hai |
| GET | `/api/progress`, `/api/reviews` | Progress, Revise |
| POST | `/api/reviews/[id]` | Yaad tha ya nahi |
| GET, PUT, DELETE | `/api/exam` | Exam plan |

`…` ka matlab `/api/books/[bookId]`.

Quiz ka score hamesha server ginta hai, browser ka bheja hua score nahi maana jata.

## 7. Ahem flows

**PDF**
1. Browser server se signed permission leta hai aur file seedha Cloudinary ko bhejta hai. Cloudinary ka free plan 10 MB se bari file nahi leta, is liye file 9 MB ke tukron mein jati hai aur server unhein jorta hai.
2. Server file ki size aur malik check karta hai, text page ba page nikalta hai aur `pages` mein rakhta hai.
3. Text na mile to file delete aur saaf error.

**Lesson banana**
1. Server check karta hai: lesson khula hai? limit baqi hai?
2. Lesson par `writingSince` lagta hai. Do dafa click par bhi ek hi AI call hoti hai. 5 minute purana lock khatam maana jata hai.
3. Sirf is lesson ke pages, ya video ka utna hissa, Gemini ko jata hai.
4. Jawab Zod se check hota hai. Model busy ho, der kare ya ghalat shakal de to doosra model, phir ek aakhri koshish, phir saaf error.
5. Version save, tokens `aiUsage` mein.

**Lambi video:** ek ek ghante ke hisse, 3 hisse ek saath, 8 ghante tak. Jis lesson ka video mein koi hissa na ho woh nahi banta.

**Kaunsa model:** lesson pehle `gemini-helium` se (behtar), 75 second (video ho to 100) mein na aaye to `gemini-3.5-flash-lite` (tez) se. Outline, chat aur Explain pehle tez model se. Naam `.env` se badal sakte hain.

**Diagram:** AI sirf boxes aur un ke connection batata hai. Jagah aur drawing hamara code karta hai, is liye design hamesha ek jaisa rehta hai.

## 8. Security
- **Password:** bcrypt cost 12. Lambai 8 characters se 72 bytes, kyunke bcrypt 72 bytes ke baad nahi parhta.
- **Email code:** 6 digit, 10 minute, 5 koshish, ek hi dafa chalta hai. Database mein sirf HMAC hash. Email confirm karte waqt password bhi check hota hai, taake koi doosra aap ki email par account na bana le.
- **Password reset:** har purana login khatam. "Send code" ka jawab hamesha ek jaisa, account ho ya na ho.
- **JWT:** httpOnly, Secure (live site par), SameSite=Lax cookie. `localStorage` mein kabhi nahi. `tokenVersion` se purane login band ho sakte hain.
- **Malkiyat:** har query mein `userId` shamil. Doosre ka data maango to "not found".
- **Login error:** hamesha "Email or password is wrong", taake pata na chale email maujood hai.
- **CSRF:** data badalne wali har request ka `Origin` check hota hai.
- **Input:** Zod se check, is liye MongoDB operators andar nahi aa sakte.
- **AI:** book ka text sirf data hai, hukm nahi. AI ka jawab kabhi HTML ki tarah nahi chalta.
- **Logs:** password, token, key ya book ka text kabhi nahi.

## 9. Rate limit

Ginti MongoDB mein hoti hai, is liye server restart ya zyada servers par bhi sahi rehti hai. Limit par `429` aur `Retry-After`. Numbers shuruaati hain aur ek hi config file mein honge.

| Kaam | Limit |
|---|---|
| Login, code bhejna aur code check | 10 har 15 minute, IP aur email par |
| Signup | 5 har ghanta, IP par |
| Email code bhejna | 5 har ghanta, ek email par |
| Aam API | 120 har minute, user par |
| PDF upload | 10 har din |
| Nayi book | 5 har din |
| Lesson banana, Regenerate | 20 har din |
| Assistant, Explain | 100 har din |

## 10. Speed
- Home static page hai, photo ke baghair.
- Pehle dekhi hui screen yaad rehti hai aur foran dikhti hai, phir peeche se taaza hoti hai. Har tabdeeli par yeh yaad saaf hoti hai.
- MongoDB connection ek dafa banta hai aur dobara use hota hai.
- List mein sirf zaroori fields. Lesson ka poora content sirf lesson page par.
- Zustand se component sirf apni cheez sunta hai, poora store nahi.
- Photos `next/image` se, sahi size mein.
- Lesson mein text chun kar Ask dabane se text assistant mein reference banta hai. Sawal student likhta hai, tab AI call hoti hai.
- Assistant ka jawab stream hota hai, intezar kam lagta hai.

## 11. UI
- Minimal, documentation jaisa. Ek accent rang, Geist font, light aur dark.
- Har screen ki 4 haalatein: loading, khali, error, data.
- Desktop: lessons ki list, lesson, assistant. Mobile: list menu mein, assistant neeche se.
- Error batata hai kya hua aur ab kya karna hai.

## 12. Live karne se pehle
- Host aisa ho jo 5 minute lambi request chalne de (lesson banana).
- `X-Forwarded-For` header host khud lagaye, warna IP wali limit dhoka kha sakti hai.
- MongoDB Atlas mein server ka IP allow ho.
