# Requirements

Study Helper kisi book, topic ya YouTube video ko chote, aasaan lessons mein badalta hai. Student ek waqt mein ek lesson parhta hai.

Design [DESIGN.md](DESIGN.md) mein hai, kaam ki tarteeb [PHASES.md](PHASES.md) mein, aur test ke nateeje [QC_REPORT.md](QC_REPORT.md) mein.

## Pehle version mein kya hoga

### Account
- **R1** User naam, email aur password se khud account banata hai.
- **R2** Login, logout, aur 7 din tak login rehna.
- **R3** Signup ke baad 4 sawal: kaam, interest, level, zubaan. Skip ho sakte hain aur profile se badal sakte hain.
- **R4** Har user ko sirf apna data nazar aata hai.

### Book banana
- **R5** Teen tareeqe: PDF, topic, ya YouTube link.
- **R6** PDF: 50 MB aur 1000 page tak, aur us mein text ho. Scan ki hui PDF par saaf error aaye.
- **R7** YouTube: ek public video, 8 ghante tak.
- **R8** User apni hidayat (custom prompt) likh sakta hai.
- **R9** Pehle sirf outline banti hai. User naam badal sakta hai, tarteeb badal sakta hai, lesson add ya delete kar sakta hai, phir approve karta hai.
- **R10** Book delete karne par us ki file aur sara data bhi delete ho.

### Lesson
- **R11** Ek waqt mein ek lesson banta hai. Quiz dene aur Next dabane par agla khulta hai.
- **R12** Lesson sirf apne hisse ke source se banta hai, poori book se nahi.
- **R13** Lesson mein: concept, sochne ka sawal, misaal, diagram ya chart, yaad rakhne ki trick, notes, interview sawal, aur 3 se 5 quiz sawal.
- **R14** PDF lesson par page number, video lesson par waqt. Topic wale lesson par saaf likha ho ke yeh AI ki maloomat se bana hai.
- **R15** Bana hua lesson save rehta hai. Dobara kholne par AI call nahi hoti.
- **R16** Regenerate naya version banata hai, purana mehfooz rehta hai. Ek lesson 3 dafa dobara likhwaya ja sakta hai.
- **R17** Photo sirf tab jab free license wali munasib photo mile, credit ke saath. Warna photo nahi.
- **R18** User lesson ko helpful keh sakta hai ya ghalti report kar sakta hai.

### Seekhna aur yaad rakhna
- **R19** Assistant: line select karke poochna, misaal, dobara samjhana, quiz, apna sawal. Jawab lesson ke source se ho. Na mile to saaf bataye.
- **R20** Explain it to me: student apne lafzon mein likhe, AI bataye kya sahi hai aur kya reh gaya, score ke saath.
- **R21** Ghalat quiz sawal 1, 3 aur 7 din baad wapas aayen.
- **R22** Progress: lessons, scores, kamzor topics, streak.
- **R23** Exam plan: date do, roz ka plan mile.

## Quality ki shartein
| # | Shart | Hadaf |
|---|---|---|
| Q1 | Tez load | LCP 2.5s se kam, CLS 0.1 se kam, INP 200ms se kam |
| Q2 | Tez API | AI ke ilawa, 95% requests 300ms se kam |
| Q3 | Mehfooz | Password hash, keys sirf server par, har API par login aur malkiyat ka check |
| Q4 | Kharcha qabu mein | Har user ki roz ki AI limit, har call ke tokens ka record |
| Q5 | Duplicate code nahi | Ek kaam ki ek hi jagah |
| Q6 | Sab ke liye | Mobile, dark mode, keyboard, WCAG AA contrast |
| Q7 | Aasaan zubaan | App ka text simple English, lesson English aur Roman Urdu |

## Abhi nahi
OTP, password reset, payment, book share, scanned PDF, YouTube playlist, admin panel.

**Password reset ke baghair** bhoola hua password app se wapas nahi mil sakta. Doosre logon ko app dene se pehle yeh banana zaroori hai.

## Tay shuda faisle
- Database MongoDB hai. Pehle plan mein PostgreSQL tha.
- Lesson ek hi dafa English aur Roman Urdu dono mein banega. Zubaan badalne par naya AI kharcha nahi hoga, lekin pehli dafa banane ka kharcha zyada hoga.
- Home aur login page par photos nahi hongi.
- Demo ke sample AWS lessons sirf tests aur home page ki misaal ke liye hain.
