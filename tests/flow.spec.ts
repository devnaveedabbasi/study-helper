import { expect, test, type Page } from "@playwright/test";

const errors = new WeakMap<Page, string[]>();

test.beforeEach(({ page }) => {
  const seen: string[] = [];
  errors.set(page, seen);
  page.on("pageerror", (e) => seen.push(e.message));
  page.on("console", (m) => m.type() === "error" && seen.push(m.text()));
});

test.afterEach(({ page }) => {
  expect(errors.get(page)).toEqual([]);
});

async function shot(page: Page, name: string) {
  const wide = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  expect(wide, `${name} scrolls sideways`).toBeLessThanOrEqual(0);
  // Every photo on screen must really load.
  await expect.poll(() => page.evaluate(() =>
    [...document.images].filter((i) => i.getBoundingClientRect().top < innerHeight && i.offsetParent && !(i.complete && i.naturalWidth > 0)).length,
  ), { message: `${name} photos load` }).toBe(0);
  await page.screenshot({ path: `test-results/shots/${test.info().project.name}-${name}.png`, fullPage: true });
}

async function login(page: Page) {
  await page.goto("/login");
  await page.getByLabel("Email").fill("student@example.com");
  await page.getByLabel("Password").fill("anything");
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByRole("heading", { name: "My books" })).toBeVisible();
}

async function takeQuiz(page: Page) {
  for (;;) {
    await page.getByRole("radio").first().check();
    await page.getByRole("button", { name: "Check", exact: true }).click();
    const last = page.getByRole("button", { name: "See result" });
    if (await last.isVisible()) return last.click();
    await page.getByRole("button", { name: "Next question" }).click();
  }
}

test("new user goes from signup to a finished course", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Start free" }).click();
  await shot(page, "signup");
  await page.getByLabel("Name").fill("Sana");
  await page.getByLabel("Email").fill("sana@example.com");
  await page.getByLabel("Password").fill("anything");
  await page.getByRole("button", { name: "Sign up" }).click();

  await page.getByText("Cricket").click();
  await page.getByText("Simple English").click();
  await shot(page, "onboarding");
  await page.getByRole("button", { name: "Save and continue" }).click();

  await expect(page.getByText("No books yet")).toBeVisible();
  await shot(page, "books-empty");
  await page.getByRole("link", { name: "New book" }).click();
  await page.getByRole("button", { name: "Make outline" }).click();
  await expect(page.getByText("Choose a PDF first.")).toBeVisible();
  await page.locator("input[type=file]").setInputFiles({ name: "notes.txt", mimeType: "text/plain", buffer: Buffer.from("x") });
  await expect(page.getByText("Please choose a PDF file.")).toBeVisible();
  await page.locator("input[type=file]").setInputFiles({ name: "My Cloud Book.pdf", mimeType: "application/pdf", buffer: Buffer.from("x") });
  await shot(page, "create");
  await page.getByRole("button", { name: "Make outline" }).click();
  await expect(page.getByText("Making your outline…")).toBeVisible();

  // Edit, reorder, add, remove.
  await expect(page.getByRole("heading", { name: "Check your outline" })).toBeVisible();
  await page.getByRole("button", { name: "Remove lesson 5" }).click();
  await page.getByRole("button", { name: "Remove lesson 4" }).click();
  await page.getByRole("button", { name: "Move lesson 3 up" }).click();
  await expect(page.getByLabel("Lesson 2 name")).toHaveValue("Security groups");
  await page.getByRole("button", { name: "Add lesson" }).click();
  await page.getByRole("button", { name: "Approve" }).click();
  await expect(page.getByText("Give every lesson a name.")).toBeVisible();
  await page.getByRole("button", { name: "Remove lesson 4" }).click();
  await page.getByLabel("Lesson 1 name").fill("Cloud in five minutes");
  await page.reload();
  await expect(page.getByLabel("Lesson 1 name")).toHaveValue("Cloud in five minutes");
  await shot(page, "outline");
  await page.getByRole("button", { name: "Approve" }).click();

  await expect(page.getByText("Writing lesson 1…")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Cloud in five minutes" })).toBeVisible();
  await expect(page.getByText("A club does not build a stadium")).toBeVisible();

  for (const n of [1, 2, 3]) {
    if (n > 1) await expect(page.getByText(`Writing lesson ${n}…`)).toBeVisible();
    if (n < 3) await expect(page.getByRole("button", { name: "Next lesson" })).toBeDisabled();
    await page.getByRole("link", { name: "Take the quiz" }).click();
    await takeQuiz(page);
    await expect(page.getByRole("heading", { name: n < 3 ? "Lesson finished" : "Course complete" })).toBeVisible();
    if (n < 3) await page.getByRole("button", { name: "Next lesson" }).click();
  }
  await page.getByRole("link", { name: "See progress" }).click();
  await expect(page.getByText("3 of 3")).toBeVisible();
});

test("lesson tools work and locked lessons stay locked", async ({ page, isMobile }) => {
  await login(page);
  await shot(page, "books");
  await page.goto("/books/aws-cloud-basics/lessons/4");
  await expect(page).toHaveURL(/lessons\/2$/);
  await page.goto("/books/aws-cloud-basics/lessons/99");
  await expect(page).toHaveURL(/lessons\/2$/);
  await expect(page.getByRole("heading", { name: "English summary" })).toBeVisible();
  await shot(page, "lesson");

  // Finishing the quiz is not enough: lesson 3 opens only after Next.
  if (isMobile) await page.getByRole("button", { name: "Lessons", exact: true }).click();
  await expect(page.getByRole("navigation", { name: "Lessons" }).getByRole("link")).toHaveCount(2);
  if (isMobile) await page.getByRole("button", { name: "Close lessons" }).click();

  // Regenerate keeps the old version.
  await page.getByRole("button", { name: "Regenerate" }).click();
  await expect(page.getByText("Writing lesson 2…")).toBeVisible();
  await expect(page.getByText("Aisa laptop socho")).toBeVisible();
  await page.getByLabel("Lesson version").selectOption("1");
  await expect(page.getByText("EC2 AWS ki woh service")).toBeVisible();

  // Select text, then Ask.
  await page.getByText("EC2 AWS ki woh service").selectText();
  await page.getByRole("button", { name: "Ask", exact: true }).click();
  const panel = page.getByRole("complementary", { name: "Assistant" });
  await expect(panel.getByText("Aasaan lafzon mein:")).toHaveCount(1);
  await panel.getByRole("button", { name: "Quiz me" }).click();
  await panel.getByRole("button", { name: "Storage folder" }).click();
  await expect(panel.getByText("Not quite.")).toBeVisible();
  await panel.getByLabel("Your question").fill("Who won the match?");
  await panel.getByRole("button", { name: "Send" }).click();
  await expect(panel.getByText("is lesson mein nahi mili")).toBeVisible();
  await page.screenshot({ path: `test-results/shots/${test.info().project.name}-assistant.png` });
  if (isMobile) await page.keyboard.press("Escape");

  await page.getByRole("link", { name: "Explain it to me" }).click();
  await page.getByLabel("Explain this lesson").fill("An instance is a server. My family uses it.");
  await page.getByRole("button", { name: "Check my answer" }).click();
  await expect(page.getByText("Still missing")).toBeVisible();
  await expect(page.getByText("AMI", { exact: true })).toBeVisible();
  await shot(page, "explain");
  await page.getByRole("link", { name: "Take the quiz" }).click();
  await shot(page, "quiz");
  await takeQuiz(page);
  await expect(page.getByRole("heading", { name: "Lesson finished" })).toBeVisible();
  await shot(page, "result");
  await page.goto("/books/aws-cloud-basics/lessons/3");
  await expect(page).toHaveURL(/lessons\/2$/);
});

test("dark mode is kept, and logout and reset work", async ({ page }) => {
  await login(page);
  await page.getByRole("button", { name: "Change theme" }).click();
  await page.goto("/progress");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.getByRole("heading", { name: "Revise today" })).toBeVisible();
  await shot(page, "progress-dark");
  await page.goto("/books/aws-cloud-basics/lessons/2");
  await expect(page.getByRole("heading", { name: "Notes" })).toBeVisible();
  await shot(page, "lesson-dark");
  await page.goto("/profile");
  await page.getByText("I know a little").click();
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByText("Saved", { exact: true })).toBeVisible();
  await page.goto("/books/aws-cloud-basics/lessons/2");
  await expect(page.getByRole("heading", { name: "Go deeper" })).toBeVisible();

  await page.getByRole("button", { name: "Account menu" }).click();
  page.on("dialog", (d) => d.accept());
  await page.getByRole("button", { name: "Reset demo" }).click();
  await expect(page).toHaveURL(/login$/);
  await page.goto("/books");
  await expect(page).toHaveURL(/login$/);
});

test("revision, exam plan, feedback and deleting a book work", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Turn your book into an easy course" })).toBeVisible();
  await shot(page, "landing");
  await page.goto("/credits");
  await expect(page.getByRole("listitem")).toHaveCount(10);
  await login(page);

  await page.goto("/review");
  await shot(page, "review");
  await page.getByRole("button", { name: "Start revision" }).click();
  await expect(page.getByText("AWS Region kya hai?")).toBeVisible();
  await page.getByRole("button", { name: "Show answer" }).click();
  await shot(page, "card");
  await page.getByRole("button", { name: "I knew it" }).click();
  await expect(page.getByText("You knew 1 of 1.")).toBeVisible();
  await page.getByRole("button", { name: "Back to Revise" }).click();
  await expect(page.getByRole("button", { name: "Start revision" })).toBeDisabled();
  await expect(page.getByText("1 more in the next few days.")).toBeVisible();

  await page.goto("/progress");
  await expect(page.getByText("3 days")).toBeVisible();

  await page.goto("/exam");
  await page.getByRole("button", { name: "Make my plan" }).click();
  await expect(page.getByText("Choose a date in the next 90 days.")).toBeVisible();
  const day = new Date();
  day.setDate(day.getDate() + 6);
  await page.getByLabel("Exam date").fill(`${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`);
  await page.getByRole("button", { name: "Make my plan" }).click();
  await expect(page.getByRole("heading", { name: "6 days to your exam" })).toBeVisible();
  await expect(page.getByText(/^Lesson [2-5]:/)).toHaveCount(4);
  await expect(page.getByText("Revise all lessons")).toBeVisible();
  await shot(page, "exam");

  await page.goto("/books/aws-cloud-basics/lessons/2");
  await page.getByText("AMI kya hai?").click();
  await expect(page.getByText("Operating system aur software wala")).toBeVisible();
  await page.getByRole("button", { name: "Yes", exact: true }).click();
  await expect(page.getByRole("button", { name: "Yes", exact: true })).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: "Report a mistake" }).click();
  await page.getByLabel("What is wrong?").fill("Typo");
  await page.getByRole("button", { name: "Send report" }).click();
  await expect(page.getByText("Report saved.")).toBeVisible();

  await page.goto("/books/new");
  await page.getByRole("button", { name: "YouTube link" }).click();
  await page.getByLabel("YouTube link").fill("https://example.com/a");
  await page.getByRole("button", { name: "Make outline" }).click();
  await expect(page.getByText("Paste a full YouTube link.")).toBeVisible();

  page.on("dialog", (d) => d.accept());
  await page.goto("/books");
  await page.getByRole("button", { name: "Delete AWS Cloud Basics" }).click();
  await expect(page.getByText("No books yet")).toBeVisible();
});

test("every lesson photo and diagram shows", async ({ page }) => {
  await login(page);
  await page.evaluate(() => {
    const db = JSON.parse(localStorage.getItem("study-helper-demo")!);
    for (const l of db.accounts[db.session].books[0].lessons) Object.assign(l, { status: "open", versions: 1, activeVersion: 1 });
    localStorage.setItem("study-helper-demo", JSON.stringify(db));
  });
  for (const n of [1, 2, 3, 4, 5]) {
    await page.goto(`/books/aws-cloud-basics/lessons/${n}`);
    await expect(page.getByRole("heading", { name: "Diagram" })).toBeVisible();
    await shot(page, `photo-${n}`);
    await page.locator("figure", { has: page.locator("svg[role=img], dl") }).screenshot({ path: `test-results/shots/${test.info().project.name}-diagram-${n}.png` });
  }
});
