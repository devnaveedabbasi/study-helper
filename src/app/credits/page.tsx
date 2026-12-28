import Image from "next/image";
import { Logo } from "@/components/layout/logo";
import { Page } from "@/components/ui";
import { INTEREST_PHOTOS } from "@/lib/interest-photos";

const linkClass = "underline underline-offset-4 hover:text-brand";

export default function CreditsPage() {
  return (
    <>
      <header className="flex h-14 items-center border-b px-4 sm:px-6"><Logo href="/" /></header>
      <Page title="Photo credits" intro="These photos are free to use under their licenses. We resized them, and some are cropped on screen. Photos at the top of a lesson have their credit below them.">
        <ul className="divide-y border-y">
          {Object.values(INTEREST_PHOTOS).map(({ src, alt, credit }) => (
            <li key={src} className="flex items-center gap-4 py-4">
              <Image src={src} alt="" width={96} height={64} className="h-16 w-24 shrink-0 rounded object-cover" />
              <div className="min-w-0 text-sm">
                <p className="break-words font-medium">{alt}</p>
                <p className="mt-1 break-words text-soft">
                  <a href={credit.page} target="_blank" rel="noreferrer" className={linkClass}>{credit.title}</a>
                  {" "}by {credit.author},{" "}
                  <a href={credit.licenseUrl} target="_blank" rel="noreferrer" className={linkClass}>{credit.license}</a>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </Page>
    </>
  );
}
