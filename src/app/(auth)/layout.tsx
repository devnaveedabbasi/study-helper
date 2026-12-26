import Image from "next/image";
import { Logo } from "@/components/logo";
import { ThemeToggle } from "@/components/theme-toggle";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-2">
      <div className="flex flex-col">
        <header className="flex h-14 items-center justify-between px-4 sm:px-6">
          <Logo href="/" />
          <ThemeToggle />
        </header>
        <main className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center px-4 py-12">{children}</main>
      </div>
      <div className="relative hidden lg:block">
        <Image src="/images/library.jpg" alt="" fill sizes="50vw" className="object-cover" />
      </div>
    </div>
  );
}
