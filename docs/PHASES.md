# Phases

Agla phase tab shuru hoga jab pichle ka QC pass ho aur aap OK kar do. Nateeje [QC_REPORT.md](QC_REPORT.md) mein.

**Har phase ka khatma:** lint, type check, tests aur build pass; mobile aur dark mode dekha; duplicate code dekha; QC report likhi.

**Haalat:** sab phases ka code ban gaya aur test hua, 28 Dec 2026. Jo baqi hai woh [QC_REPORT.md](QC_REPORT.md) mein hai.

## Phase 0: Docs
- [x] Requirements, design, database diagram, phases, QC report
- [x] Aap ka OK

## Phase 1: Bunyad
- [x] Git shuru, sirf aap ke computer par. `.env` bahar
- [x] Packages install
- [x] MongoDB, Cloudinary aur Gemini ka asli test
- [x] Home aur login se photos hatana
- [x] `env.ts`, database connection, `route()`, errors, rate limit
- [x] `components` ko design wale folders mein lana

**Pass:** teeno connections chalti hain, aur purani screens pehle jaisi chalti hain.

## Phase 2: Login (R1 se R4)
- [x] User model, bcrypt, JWT cookie
- [x] Signup, login, logout, profile ki API
- [x] Session store aur screens ko jorna

**Pass:** ghalat password par login na ho, logout ke baad andar na ja sako, limit kaam kare.

## Phase 3: Books aur outline (R5 se R10)
- [x] Cloudinary upload, PDF ka text
- [x] Topic aur YouTube source
- [x] Gemini se outline, editor save aur approve
- [x] Book delete, sara data samet

**Pass:** teeno tareeqon se outline bane. Ek user doosre ki book na dekh sake. Scan wali PDF par saaf error.

## Phase 4: Lessons aur quiz (R11 se R18)
- [x] Lesson generate, versions, double click ka lock
- [x] AI se diagram, free license photo
- [x] Quiz, result, Next, feedback

**Pass:** 3 asli sources par lessons parh kar dekhe. Page number ya waqt sahi. Dobara kholne par AI call na ho. Ek lesson ka kharcha likha.

## Phase 5: AI assistant (R19, R20)
- [x] Stream wali chat, line select, quick buttons
- [x] Explain it to me

**Pass:** jawab source se aaye. Bahar ke sawal par saaf bataye. Book mein chupa hua hukm na maane.

## Phase 6: Yaad rakhna (R21 se R23)
- [x] Revise 1, 3, 7 din
- [x] Progress, streak, exam plan

**Pass:** dates user ke timezone mein sahi, aadhi raat ke aas paas bhi.

## Phase 7: Final QC
- [x] Code review aur security review
- [x] Accessibility aur design review
- [x] Speed ke hadaf (Q1, Q2) naapna
- [x] Demo wala code, jo ab use nahi hota, hatana
- [x] Shuru se aakhir tak poora test

**Pass:** koi bara masla baqi nahi.

## Skills
| Kab | Skill |
|---|---|
| Phase 1 | `engineering:system-design`, `engineering:testing-strategy` |
| Har phase ke aakhir mein | `code-review` |
| Phase 2, 3 aur 7 | `security-review` |
| Phase 7 | `design:accessibility-review`, `design:design-critique` |

Sab pehle se maujood hain, kuch install nahi karna.
