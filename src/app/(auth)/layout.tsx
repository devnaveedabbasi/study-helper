import { redirect } from "next/navigation";
import { Logo } from "@/components/layout/logo";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { getSessionUser } from "@/server/auth/session";

export default async function AuthLayout({ children }: LayoutProps<"/">) {
  if (await getSessionUser()) redirect("/books");
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="flex h-14 items-center justify-between px-4 sm:px-6">
        <Logo href="/" />
        <ThemeToggle />
      </header>
      <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-4 py-12">{children}</main>
    </div>
  );
}
