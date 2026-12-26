import Image from "next/image";
import Link from "next/link";
import { Diagram } from "@/components/diagram";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { buttonClass } from "@/components/ui";
import { lessonContent } from "@/mock/content";

const STEPS = [
  ["Add a book", "Upload a PDF, write a topic or paste a YouTube link."],
  ["Check the outline", "Rename, move or remove lessons before we start."],
  ["Learn one lesson", "Read, ask questions and take a short quiz. Then open the next one."],
];

export default function LandingPage() {
  const lesson = lessonContent("security");
  return (
    <>
      <header className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Logo href="/" />
        <div className="flex items-center gap-1">
          <ThemeToggle />
          <Link href="/login" className={buttonClass("ghost")}>Log in</Link>
        </div>
      </header>
      <main>
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:py-16">
          <div>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">Turn your book into an easy course</h1>
            <p className="mt-5 max-w-md text-lg text-soft">Short lessons in simple English or Roman Urdu, with real examples, diagrams and quizzes.</p>
            <Link href="/signup" className={buttonClass("primary", "mt-8 min-h-12 px-6 text-base")}>Start free</Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-panel">
            <Image src="/images/library.jpg" alt="A tall library full of books" fill preload sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
          </div>
        </section>

        <section className="border-y bg-panel">
          <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[2fr_3fr]">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">Hard ideas, made clear</h2>
              <p lang="ur-Latn" className="mt-5 text-lg leading-8">{lesson.examples.cricket.ur}</p>
              <p className="mt-3 text-sm text-soft">From the lesson “{lesson.title}”</p>
            </div>
            <div className="min-w-0"><Diagram data={lesson.diagram} language="en" /></div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-semibold tracking-tight">How it works</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {STEPS.map(([title, text], i) => (
              <li key={title} className="border-t-2 border-brand pt-4">
                <h3 className="text-lg font-medium">{i + 1}. {title}</h3>
                <p className="mt-2 text-soft">{text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-4 py-6 text-sm text-soft sm:px-6">
          <p>Demo version with sample content.</p>
          <Link href="/credits" className="underline underline-offset-4 hover:text-ink">Photo credits</Link>
        </div>
      </footer>
    </>
  );
}
