import clsx from "clsx";
import Image from "next/image";
import type { Photo } from "@/shared/types";

export function PhotoFigure({ photo, small, preload, className }: { photo: Photo; small?: boolean; preload?: boolean; className?: string }) {
  const { src, alt, credit } = photo;
  return (
    <figure className={className}>
      <div className={clsx("relative overflow-hidden rounded-lg bg-panel", small ? "aspect-[3/2]" : "aspect-[2/1]")}>
        <Image src={src} alt={alt} fill preload={preload} className="object-cover"
          sizes={small ? "(min-width: 640px) 260px, 100vw" : "(min-width: 720px) 672px, 100vw"} />
      </div>
      <figcaption className="mt-2 text-sm leading-5 text-soft">
        {alt}.{" "}
        <a href={credit.page} target="_blank" rel="noreferrer" className="underline underline-offset-2 hover:text-ink">
          Photo: {credit.author}, {credit.license}
        </a>
      </figcaption>
    </figure>
  );
}
