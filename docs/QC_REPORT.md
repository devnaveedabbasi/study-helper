# QC report

Har phase ke baad yahan asli nateeje likhe jayenge. Jo test nahi hua woh "Not tested" rahega.

## Khulasa
| Phase | Haalat | Tareekh |
|---|---|---|
| Demo frontend | Pass | 26 Dec 2026 |
| 1. Bunyad | Not started | - |
| 2. Login | Not started | - |
| 3. Books aur outline | Not started | - |
| 4. Lessons aur quiz | Not started | - |
| 5. AI assistant | Not started | - |
| 6. Yaad rakhna | Not started | - |
| 7. Final QC | Not started | - |

## Demo frontend, 26 Dec 2026
| Check | Nateeja |
|---|---|
| Lint, type check, build | Pass |
| Browser tests | 10 mein se 10 pass: 5 flows, desktop aur mobile |
| Browser console errors | Tests mein koi nahi |
| Mobile par side scroll | Test ki hui screens par nahi |
| Dark mode | Progress aur lesson page dekhe |
| Speed (Q1) | Not tested |
| Accessibility audit | Not tested |
| MongoDB, Cloudinary, Gemini | Not tested. `.env` mein values maujood hain |

**Maloom masle**
| # | Masla | Darja | Kab theek |
|---|---|---|---|
| 1 | Data sirf browser mein, login asli nahi | Demo ki had | Phase 2 se 6 |
| 2 | Har nayi book mein sample lessons | Demo ki had | Phase 3, 4 |
| 3 | Home aur login ki photos hatani hain | Medium | Phase 1 |
| 4 | "What do you do?" ka jawab lesson par asar nahi karta | Medium | Phase 4 |
| 5 | Billing chart ke 72% aur 90% AWS ki site se check nahi hue | Medium | Is content ko public karne se pehle |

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
