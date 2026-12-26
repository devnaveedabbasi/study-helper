import Link from "next/link";
import { buttonClass } from "@/components/ui";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-4 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="mb-6 mt-2 text-soft">The link may be old or wrong.</p>
      <Link href="/books" className={buttonClass()}>Go to my books</Link>
    </main>
  );
}
