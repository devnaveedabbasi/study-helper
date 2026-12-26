import { BookOpen } from "lucide-react";
import Link from "next/link";

export function Logo({ href = "/books" }: { href?: string }) {
  return (
    <Link href={href} className="flex shrink-0 items-center gap-2 font-semibold tracking-tight">
      <BookOpen className="size-5 text-brand" aria-hidden />
      Study Helper
    </Link>
  );
}
