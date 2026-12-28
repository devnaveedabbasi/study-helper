# Phases

Agla phase tab shuru hoga jab pichle ka QC pass ho aur aap OK kar do. Nateeje [QC_REPORT.md](QC_REPORT.md) mein.

**Har phase ka khatma:** lint, type check, tests aur build pass; mobile aur dark mode dekha; duplicate code dekha; QC report likhi.

## Phase 0: Docs
- [x] Requirements, design, database diagram, phases, QC report
- [ ] Aap ka OK

## Phase 1: Bunyad
- [ ] Git shuru, sirf aap ke computer par. `.env` bahar
- [ ] Packages install
- [ ] MongoDB, Cloudinary aur Gemini ka asli test
- [ ] Home aur login se photos hatana
- [ ] `env.ts`, database connection, `route()`, errors, rate limit
- [ ] `components` ko design wale folders mein lana

**Pass:** teeno connections chalti hain, aur purani screens pehle jaisi chalti hain.

## Phase 2: Login (R1 se R4)
- [ ] User model, bcrypt, JWT cookie
- [ ] Signup, login, logout, profile ki API
- [ ] Session store aur screens ko jorna

**Pass:** ghalat password par login na ho, logout ke baad andar na ja sako, limit kaam kare.

## Phase 3: Books aur outline (R5 se R10)
- [ ] Cloudinary upload, PDF ka text
- [ ] Topic aur YouTube source
- [ ] Gemini se outline, editor save aur approve
- [ ] Book delete, sara data samet

**Pass:** teeno tareeqon se outline bane. Ek user doosre ki book na dekh sake. Scan wali PDF par saaf error.

## Phase 4: Lessons aur quiz (R11 se R18)
- [ ] Lesson generate, versions, double click ka lock
- [ ] AI se diagram, free license photo
- [ ] Quiz, result, Next, feedback

**Pass:** 3 asli sources par lessons parh kar dekhe. Page number ya waqt sahi. Dobara kholne par AI call na ho. Ek lesson ka kharcha likha.

## Phase 5: AI assistant (R19, R20)
- [ ] Stream wali chat, line select, quick buttons
- [ ] Explain it to me

**Pass:** jawab source se aaye. Bahar ke sawal par saaf bataye. Book mein chupa hua hukm na maane.

## Phase 6: Yaad rakhna (R21 se R23)
- [ ] Revise 1, 3, 7 din
- [ ] Progress, streak, exam plan

**Pass:** dates user ke timezone mein sahi, aadhi raat ke aas paas bhi.

## Phase 7: Final QC
- [ ] Code review aur security review
- [ ] Accessibility aur design review
- [ ] Speed ke hadaf (Q1, Q2) naapna
- [ ] Demo wala code, jo ab use nahi hota, hatana
- [ ] Shuru se aakhir tak poora test

**Pass:** koi bara masla baqi nahi.

## Skills
| Kab | Skill |
|---|---|
| Phase 1 | `engineering:system-design`, `engineering:testing-strategy` |
| Har phase ke aakhir mein | `code-review` |
| Phase 2, 3 aur 7 | `security-review` |
| Phase 7 | `design:accessibility-review`, `design:design-critique` |

Sab pehle se maujood hain, kuch install nahi karna.
