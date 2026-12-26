/**
 * The only file screens use to get or change data.
 * To add the real backend, keep these function names and return types,
 * and replace each body with a request to the server.
 */
import { LESSONS, lessonContent } from "./content";
import { addDays, dayKey, daysBetween, fromKey } from "./dates";
import { INTERVIEW } from "./interview";
import { photo } from "./photos";
import { clearDb, readDb, writeDb, type Account } from "./store";
import type {
  Answer, AssistantAction, AssistantReply, Book, BookCard, Exam, ExamPlan, ExplainFeedback, Lesson, LessonView,
  OutlineItem, Photo, Profile, Progress, ReviewCard, ReviewDeck, Text, User,
} from "./types";

const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));
const newId = () => Math.random().toString(36).slice(2, 10);
const READ = 80;

/** True when a word in the text starts with one of the given words. */
const mentions = (text: string, words: string[]) => words.some((w) => new RegExp(`\\b${w}`, "i").test(text));

export const DEFAULT_PROFILE: Profile = { occupation: null, interests: [], level: "new", language: "both" };

/** "both" uses Roman Urdu for the lesson. The lesson page adds a short English summary. */
const say = (text: Text, profile: Profile) => (profile.language === "en" ? text.en : text.ur);

function current(): Account | null {
  const db = readDb();
  return db.session ? (db.accounts[db.session] ?? null) : null;
}

function update<T>(change: (account: Account) => T): T {
  const db = readDb();
  const account = db.session ? db.accounts[db.session] : undefined;
  if (!account) throw new Error("Please log in again.");
  const result = change(account);
  writeDb(db);
  return result;
}

function findBook(account: Account, id: string): Book {
  const book = account.books.find((b) => b.id === id);
  if (!book) throw new Error("Book not found.");
  return book;
}

function findLesson(account: Account, bookId: string, number: number): Lesson {
  const lesson = findBook(account, bookId).lessons[number - 1];
  if (!lesson || lesson.status === "locked") throw new Error("This lesson is locked.");
  return lesson;
}

/** Sample content ids and photo names are the same. */
const lessonPhoto = (contentId: string): Photo => photo(lessonContent(contentId).id as Parameters<typeof photo>[0]);

const sampleOutline = (): OutlineItem[] =>
  LESSONS.map((l) => ({ id: newId(), title: l.title, summary: l.summary, contentId: l.id }));

const toLesson = (item: OutlineItem, index: number): Lesson => ({
  ...item,
  status: index === 0 ? "open" : "locked",
  versions: 0,
  activeVersion: 0,
  lastAttempt: null,
});

/** The course a returning user sees: lesson 1 finished, lesson 2 ready to read. */
function sampleBook(): Book {
  const lessons = sampleOutline().map(toLesson);
  Object.assign(lessons[0], {
    status: "finished",
    versions: 1,
    activeVersion: 1,
    lastAttempt: {
      at: new Date().toISOString(),
      answers: [
        { questionId: "cloud-1", choice: 1, correct: true },
        { questionId: "cloud-2", choice: 1, correct: false },
        { questionId: "cloud-3", choice: 2, correct: true },
      ],
    },
  } satisfies Partial<Lesson>);
  Object.assign(lessons[1], { status: "open", versions: 1, activeVersion: 1 } satisfies Partial<Lesson>);
  return { id: "aws-cloud-basics", title: "AWS Cloud Basics", source: "pdf", prompt: "", status: "active", demo: false, lessons };
}

/* ---------- Account ---------- */

export async function signup(name: string, email: string): Promise<{ onboarded: boolean }> {
  await wait(400);
  const db = readDb();
  const key = email.trim().toLowerCase();
  db.accounts[key] ??= { user: { name: name.trim(), email: key }, profile: DEFAULT_PROFILE, onboarded: false, books: [], activity: [], reviews: [], exam: null };
  db.session = key;
  writeDb(db);
  return { onboarded: db.accounts[key].onboarded };
}

export async function login(email: string): Promise<{ onboarded: boolean }> {
  await wait(400);
  const db = readDb();
  const key = email.trim().toLowerCase();
  const book = sampleBook();
  db.accounts[key] ??= {
    user: { name: key.split("@")[0] || "Student", email: key },
    profile: DEFAULT_PROFILE,
    onboarded: true,
    books: [book],
    activity: [addDays(dayKey(), -2), addDays(dayKey(), -1)],
    reviews: [{ id: newId(), bookId: book.id, lessonId: book.lessons[0].id, questionId: "cloud-2", step: 0, due: dayKey() }],
    exam: null,
  };
  db.session = key;
  writeDb(db);
  return { onboarded: db.accounts[key].onboarded };
}

export async function logout(): Promise<void> {
  const db = readDb();
  db.session = null;
  writeDb(db);
}

export async function resetDemo(): Promise<void> {
  clearDb();
}

export async function getUser(): Promise<User | null> {
  return current()?.user ?? null;
}

export async function getProfile(): Promise<Profile | null> {
  await wait(READ);
  return current()?.profile ?? null;
}

/** Pass null when the user skips the questions. */
export async function saveProfile(profile: Profile | null): Promise<void> {
  await wait(250);
  update((a) => {
    if (profile) a.profile = profile;
    a.onboarded = true;
  });
}

/* ---------- Books ---------- */

export async function getBooks(): Promise<BookCard[]> {
  await wait(READ);
  return (current()?.books ?? []).map((b) => ({ ...b, cover: b.demo ? photo("library") : lessonPhoto(b.lessons[0].contentId) }));
}

export async function deleteBook(id: string): Promise<void> {
  update((a) => {
    a.books = a.books.filter((b) => b.id !== id);
    a.reviews = a.reviews.filter((r) => r.bookId !== id);
    if (a.exam?.bookId === id) a.exam = null;
  });
}

export async function getBook(id: string): Promise<Book | null> {
  await wait(READ);
  return current()?.books.find((b) => b.id === id) ?? null;
}

/** Only the title is used. The chosen file is never read or sent anywhere. */
export async function createBook(input: Pick<Book, "title" | "source" | "prompt">): Promise<string> {
  await wait(2200);
  const id = newId();
  update((a) => {
    a.books.unshift({ ...input, id, status: "outline", demo: true, lessons: sampleOutline().map(toLesson) });
  });
  return id;
}

/** A blank lesson the user adds in the outline editor. */
export function newOutlineItem(position: number): OutlineItem {
  return { id: newId(), title: "", summary: "", contentId: LESSONS[position % LESSONS.length].id };
}

export async function saveOutline(bookId: string, items: OutlineItem[]): Promise<void> {
  update((a) => {
    const book = findBook(a, bookId);
    if (book.status !== "outline") throw new Error("This outline is already approved.");
    book.lessons = items.map(({ id, title, summary, contentId }, i) => toLesson({ id, title, summary, contentId }, i));
  });
}

export async function approveOutline(bookId: string, items: OutlineItem[]): Promise<void> {
  await saveOutline(bookId, items);
  await wait(300);
  update((a) => {
    findBook(a, bookId).status = "active";
  });
}

/* ---------- Lessons ---------- */

/** Returns null when the book or lesson does not exist. */
export async function getLesson(bookId: string, number: number): Promise<LessonView | null> {
  await wait(READ);
  const account = current();
  const book = account?.books.find((b) => b.id === bookId);
  const lesson = book?.lessons[number - 1];
  if (!account || !book || !lesson) return null;
  const { profile } = account;
  return {
    book, lesson, number, profile,
    content: lessonContent(lesson.contentId),
    photo: lessonPhoto(lesson.contentId),
    examplePhoto: photo(profile.interests[0] ?? "business"),
    interview: INTERVIEW[lesson.contentId] ?? [],
  };
}

const running = new Map<string, Promise<void>>();

/** Writes a new version of a lesson. Asking twice at the same time only runs once. */
export function generateLesson(bookId: string, number: number): Promise<void> {
  const key = `${bookId}/${number}`;
  const active = running.get(key);
  if (active) return active;
  const job = (async () => {
    await wait(2500);
    update((a) => {
      const lesson = findLesson(a, bookId, number);
      if (lesson.versions >= lessonContent(lesson.contentId).concept.length) return;
      lesson.versions += 1;
      lesson.activeVersion = lesson.versions;
    });
  })().finally(() => running.delete(key));
  running.set(key, job);
  return job;
}

export async function chooseVersion(bookId: string, number: number, version: number): Promise<void> {
  update((a) => {
    const lesson = findLesson(a, bookId, number);
    if (version >= 1 && version <= lesson.versions) lesson.activeVersion = version;
  });
}

export async function sendFeedback(bookId: string, number: number, feedback: Pick<Lesson, "helpful" | "report">): Promise<void> {
  update((a) => {
    Object.assign(findLesson(a, bookId, number), feedback);
  });
}

/** Unlocks the next lesson. Returns its number, or null after the last lesson. */
export async function goToNextLesson(bookId: string, number: number): Promise<number | null> {
  return update((a) => {
    if (findLesson(a, bookId, number).status !== "finished") throw new Error("Finish the quiz first.");
    const next = findBook(a, bookId).lessons[number];
    if (!next) return null;
    if (next.status === "locked") next.status = "open";
    return number + 1;
  });
}

/* ---------- Practice ---------- */

/** A wrong answer comes back after 1 day, then 3, then 7. */
const GAPS = [1, 3, 7];

function markActive(account: Account) {
  const today = dayKey();
  if (!account.activity.includes(today)) account.activity.push(today);
}

export async function submitQuiz(bookId: string, number: number, choices: number[]): Promise<void> {
  await wait(300);
  update((a) => {
    const lesson = findLesson(a, bookId, number);
    const answers: Answer[] = lessonContent(lesson.contentId).quiz.map((q, i) => ({
      questionId: q.id,
      choice: choices[i],
      correct: choices[i] === q.correct,
    }));
    lesson.lastAttempt = { at: new Date().toISOString(), answers };
    lesson.status = "finished";
    markActive(a);
    for (const answer of answers.filter((x) => !x.correct)) {
      const old = a.reviews.find((r) => r.lessonId === lesson.id && r.questionId === answer.questionId);
      const due = addDays(dayKey(), GAPS[0]);
      if (old) Object.assign(old, { step: 0, due });
      else a.reviews.push({ id: newId(), bookId, lessonId: lesson.id, questionId: answer.questionId, step: 0, due });
    }
  });
}

export async function checkExplanation(contentId: string, answer: string): Promise<ExplainFeedback> {
  await wait(1200);
  const { ideas } = lessonContent(contentId);
  return { right: ideas.filter((i) => mentions(answer, i.words)), missing: ideas.filter((i) => !mentions(answer, i.words)) };
}

export async function askAssistant(input: {
  contentId: string;
  action: AssistantAction;
  text?: string;
  /** How many times this action was used, so replies change. */
  turn?: number;
}): Promise<AssistantReply> {
  await wait(700);
  const profile = current()?.profile ?? DEFAULT_PROFILE;
  const content = lessonContent(input.contentId);
  const turn = input.turn ?? 0;
  const pages = `(p. ${content.pageStart}–${content.pageEnd})`;
  const question = input.text ?? "";
  const idea = content.ideas.find((i) => mentions(question, [i.term, ...i.words]));

  switch (input.action) {
    case "example": {
      const all = Object.values(content.examples);
      return { text: say(all[turn % all.length], profile) };
    }
    case "again":
      return {
        text: [content.trick, ...content.concept[(turn + 1) % content.concept.length]].map((t) => say(t, profile)).join("\n\n"),
      };
    case "quiz": {
      const quiz = content.quiz[turn % content.quiz.length];
      return { text: say(quiz.question, profile), quiz };
    }
    case "selection": {
      const start = say({ en: "In simple words:", ur: "Aasaan lafzon mein:" }, profile);
      return { text: `${start} ${say(idea?.meaning ?? content.notes[0], profile)} ${pages}` };
    }
    case "ask":
      return idea
        ? { text: `${say(idea.meaning, profile)} ${pages}` }
        : {
            text: say(
              {
                en: "I could not find this in the lesson. Try asking about: ",
                ur: "Yeh baat is lesson mein nahi mili. In ke baare mein poocho: ",
              },
              profile,
            ) + content.ideas.map((i) => i.term).join(", ") + ".",
          };
  }
}

/* ---------- Progress ---------- */

export async function getProgress(): Promise<Progress> {
  await wait(READ);
  const account = current();
  const books = (account?.books ?? []).filter((b) => b.status === "active");
  const progress: Progress = { lessonsDone: 0, lessonsTotal: 0, averageScore: null, scores: [], weakTopics: [], streak: 0, week: [], dueToday: 0 };
  for (const book of books) {
    progress.lessonsTotal += book.lessons.length;
    book.lessons.forEach((lesson, i) => {
      if (lesson.status !== "finished" || !lesson.lastAttempt) return;
      progress.lessonsDone += 1;
      const { answers } = lesson.lastAttempt;
      const place = { bookId: book.id, number: i + 1 };
      progress.scores.push({
        ...place, bookTitle: book.title, title: lesson.title,
        percent: Math.round((answers.filter((x) => x.correct).length / answers.length) * 100),
      });
      const { quiz } = lessonContent(lesson.contentId);
      const topics = answers.filter((x) => !x.correct).map((x) => quiz.find((q) => q.id === x.questionId)?.topic ?? "");
      topics.forEach((topic) => progress.weakTopics.push({ ...place, topic, lessonTitle: lesson.title }));
    });
  }
  if (progress.scores.length) {
    progress.averageScore = Math.round(progress.scores.reduce((sum, s) => sum + s.percent, 0) / progress.scores.length);
  }
  const today = dayKey();
  const active = new Set(account?.activity);
  // Today only counts once something is done, so an unfinished day does not break the streak.
  for (let day = active.has(today) ? today : addDays(today, -1); active.has(day); day = addDays(day, -1)) progress.streak += 1;
  progress.week = Array.from({ length: 7 }, (_, i) => addDays(today, i - 6)).map((key) => ({
    day: fromKey(key).toLocaleDateString("en", { weekday: "short" }),
    done: active.has(key),
  }));
  progress.dueToday = account?.reviews.filter((r) => r.due <= today).length ?? 0;
  return progress;
}

/* ---------- Revision ---------- */

export async function getReviewDeck(): Promise<ReviewDeck> {
  await wait(READ);
  const account = current();
  const deck: ReviewDeck = { due: [], all: [], later: 0, language: account?.profile.language ?? "both" };
  if (!account) return deck;
  for (const review of account.reviews) {
    const lesson = account.books.find((b) => b.id === review.bookId)?.lessons.find((l) => l.id === review.lessonId);
    const question = lesson && lessonContent(lesson.contentId).quiz.find((q) => q.id === review.questionId);
    if (!lesson || !question) continue;
    if (review.due > dayKey()) {
      deck.later += 1;
      continue;
    }
    deck.due.push({
      id: review.id, topic: question.topic, lessonTitle: lesson.title, front: question.question,
      back: { en: `${question.options[question.correct].en}. ${question.reason.en}`, ur: `${question.options[question.correct].ur}. ${question.reason.ur}` },
    });
  }
  for (const book of account.books) {
    for (const lesson of book.lessons.filter((l) => l.status === "finished")) {
      lessonContent(lesson.contentId).ideas.forEach((idea, i) =>
        deck.all.push({
          id: `${lesson.id}/${i}`, topic: idea.term, lessonTitle: lesson.title,
          front: { en: idea.term, ur: idea.term }, back: idea.meaning,
        } satisfies ReviewCard),
      );
    }
  }
  return deck;
}

/** Moves a due question to its next date, or removes it after the last one. */
export async function answerReview(id: string, knew: boolean): Promise<void> {
  update((a) => {
    markActive(a);
    const review = a.reviews.find((r) => r.id === id);
    if (!review) return;
    review.step = knew ? review.step + 1 : 0;
    if (review.step >= GAPS.length) a.reviews = a.reviews.filter((r) => r !== review);
    else review.due = addDays(dayKey(), GAPS[review.step]);
  });
}

/* ---------- Exam plan ---------- */

export async function saveExam(exam: Exam | null): Promise<void> {
  update((a) => {
    a.exam = exam;
  });
}

/** Spreads unfinished lessons over the days left. The day before the exam is only for revision. */
export async function getExamPlan(): Promise<ExamPlan | null> {
  await wait(READ);
  const account = current();
  const exam = account?.exam;
  const book = account?.books.find((b) => b.id === exam?.bookId);
  if (!exam || !book) return null;
  const today = dayKey();
  const daysLeft = Math.max(0, daysBetween(today, exam.date));
  const days: ExamPlan["days"] = Array.from({ length: daysLeft }, (_, i) => ({ date: addDays(today, i), lessons: [], final: i === daysLeft - 1 }));
  const left = book.lessons.map((l, i) => ({ number: i + 1, title: l.title, status: l.status })).filter((l) => l.status !== "finished");
  const studyDays = Math.max(1, daysLeft - 1);
  if (days.length) left.forEach(({ number, title }, i) => days[Math.floor((i * studyDays) / Math.max(left.length, studyDays))].lessons.push({ number, title }));
  return { ...exam, bookTitle: book.title, daysLeft, days };
}
