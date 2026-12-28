# QC report

Har phase ke baad yahan asli nateeje likhe jayenge. Jo test nahi hua woh "Not tested" rahega.

## Khulasa, 28 Dec 2026
| Phase | Haalat |
|---|---|
| 1. Bunyad | Pass |
| 2. Login | Pass |
| 3. Books aur outline | Pass |
| 4. Lessons aur quiz | Pass, AI ki raftar ke masle ke saath (neeche #1) |
| 5. AI assistant | Pass |
| 6. Yaad rakhna | Pass |
| 7. Final QC | Kuch cheezein baqi, neeche |

## Nateeje
| Check | Nateeja |
|---|---|
| Lint, type check, build | Pass, 0 errors |
| Unit aur database tests | 57 mein se 57 pass. Database tests asli MongoDB par, alag test database mein |
| Browser tests | 21 mein se 21 pass: 10 flows desktop aur mobile par, bari PDF sirf desktop par. AI nakli, MongoDB aur Cloudinary asli |
| Asli Gemini, pehle | 4 mein se 4 pass: PDF, topic, YouTube, aur topic mein chupa hua hukm |
| Asli Gemini, naye lesson format ke baad | Topic aur chupa hua hukm pass. PDF aur YouTube Gemini ki free limit (429) aur busy (503) se fail. Alag check: 5.8 ghante ki video ke teesre ghante ka outline aur us ke do lesson tez model se bane |
| Bari PDF | 48 MB, 400 page: upload, outline aur delete pass (AI nakli) |
| Malkiyat | User B, user A ki book na dekh saka, na badal saka, na delete kar saka |
| Rate limit | 12 requests ek saath bheji, sirf 5 guzri |
| Ek lesson par 3 request ek saath | Ek hi AI call hui |
| Email code | Ghalat, purana aur 5 koshish ke baad wala code rad. Ek code do dafa ek saath bheja, ek hi chala. Reset ke baad purane login band |
| Asli Resend | Us ke test address par email bheji gayi |
| Login | Logout ke baad purani cookie nahi chalti. Doosri website se request 403 |
| Keys | Browser ki files mein koi secret value nahi mili |
| Packages | `npm audit`: 0 maloom masle |
| Accessibility | axe ka WCAG 2.1 AA check, 11 screens, light aur dark: 0 masle |
| Speed, home aur login | LCP 0.3 aur 0.2 second, isi computer par |
| Speed, API | p95 164 se 240 ms, hadaf 300 ms |

**AI ka waqt aur kharcha (asli)**
| Kaam | Waqt | Tokens (andar / bahar) |
|---|---|---|
| Outline, PDF ya topic | 2 se 11 second | 1,554 / 283 (4 page ki PDF) |
| Outline, 30 minute ki video | 8 se 10 second | 42,917 / 321 |
| Lesson | 9 se 90 second, kabhi zyada | 350 se 14,800 / 2,000 se 3,800 |
| Assistant | 1.5 se 5 second | 300 se 900 / 70 se 155 |

Hisaab: tez model se ek lesson taqreeban $0.006, behtar model se $0.02 se $0.05.

## Baqi masle
| # | Masla | Darja |
|---|---|---|
| 0 | Gemini key Free Tier par hai: behtar model 20 request har din, tez model 15 request aur 250,000 tokens har minute. Is limit par taqreeban 1.5 ghante se lambi video ka course nahi banta | High, billing on karne se hal |
| 1 | Behtar model `gemini-helium` test mein aksar busy ya 75 second se slow tha. Tab tez model lesson likhta hai | Medium |
| 2 | Tez model ke lesson patle hain aur kabhi lafz ya bayan ghalat hota hai, jaise 784 ko "Satais sau chaurasi" likha. Ab numbers digits mein mangwate hain. Lesson ko aankh band kar ke sach na maano | Medium |
| 3 | Resend ka apna domain set nahi. Tab tak code sirf Resend account wali email par jata hai | High, doosron ko dene se pehle |
| 4 | Home page wali misaal ka content AWS ki site se check nahi hua | Low |

## Not tested
- Bari asli kitab ke lessons, aur poori lambi video ek saath asli AI ke saath
- Naye lesson format ke saath behtar model (din ki limit khatam thi)
- CLS aur INP, aur asli internet par speed
- Asli phone, iPhone Safari, Firefox
- Screen reader se haath ka test
- Kisi host par deploy

## Har phase ka checklist
| Check | Pass kab |
|---|---|
| Requirements | Phase ke har R number ka test hai |
| Lint, types, build | 0 errors |
| Unit aur browser tests | Sab pass, desktop aur mobile |
| Malkiyat | User B, user A ka data na dekh sake na badal sake |
| Rate limit | Limit ke baad 429, waqt guzarne par phir chale |
| Keys | Browser ke code mein koi key nahi |
| Duplicate code | Koi dohraya hua logic ya component nahi |
| Speed | Q1 aur Q2 ke hadaf |
| Haalatein | Loading, khali aur error, teeno dekhe |
| Mobile, dark mode, keyboard | Dekha |

**Darje:** Critical (data ya security), High (kaam ruk jaye), Medium (kaam ho lekin ghalat lage), Low (choti baat). Critical ya High baqi ho to phase pass nahi hota.
