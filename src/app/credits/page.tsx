import Image from "next/image";
import { Logo } from "@/components/logo";
import { Page } from "@/components/ui";
import { ALL_PHOTOS } from "@/mock/photos";

const linkClass = "underline underline-offset-4 hover:text-brand";

export default function CreditsPage() {
  return (
    <>
      <header className="flex h-14 items-center border-b px-4 sm:px-6"><Logo href="/" /></header>
      <Page title="Photo credits" intro="All photos are free to use under these licenses. We resized them, and some are cropped on screen.">
        <ul className="divide-y border-y">
          {ALL_PHOTOS.map(({ src, caption, credit }) => (
            <li key={src} className="flex items-center gap-4 py-4">
              <Image src={src} alt="" width={96} height={64} className="h-16 w-24 shrink-0 rounded object-cover" />
              <div className="min-w-0 text-sm">
                <p className="break-words font-medium">{caption.en}</p>
                <p className="mt-1 break-words text-soft">
                  <a href={credit.page} target="_blank" rel="noreferrer" className={linkClass}>{credit.title}</a>
                  {credit.author !== "Not named" && ` by ${credit.author}`},{" "}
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
