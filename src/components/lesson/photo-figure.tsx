import clsx from "clsx";
import Image from "next/image";
import { pick } from "@/lib/text";
import type { Language, Photo } from "@/mock/types";

export function PhotoFigure({ photo, language, small, preload, className }: {
  photo: Photo; language: Language; small?: boolean; preload?: boolean; className?: string;
}) {
  const { credit } = photo;
  return (
    <figure className={className}>
      <div className={clsx("relative overflow-hidden rounded-lg bg-panel", small ? "aspect-[3/2]" : "aspect-[2/1]")}>
        <Image src={photo.src} alt={pick(photo.caption, language)} fill preload={preload} className="object-cover"
          sizes={small ? "(min-width: 640px) 260px, 100vw" : "(min-width: 720px) 672px, 100vw"} />
      </div>
      <figcaption className="mt-2 text-sm leading-5 text-soft">
        {!small && `${pick(photo.caption, language)} `}
        <a href={credit.page} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-ink">
          Photo: {credit.author === "Not named" ? "public domain" : credit.author}, {credit.license}
        </a>
      </figcaption>
    </figure>
  );
}
