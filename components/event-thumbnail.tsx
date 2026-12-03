import Image from "next/image";
import type { ContentImage } from "@/lib/content/types";

export function EventThumbnail({ image }: { image?: ContentImage }) {
  if (!image) return null;

  return (
    <figure className="w-24 shrink-0 sm:w-28">
      <span className="relative block aspect-[4/3] overflow-hidden rounded-sm bg-white/10">
        <Image src={image.url} alt={image.alt} fill sizes="(min-width: 640px) 112px, 96px" className="object-cover" />
      </span>
      {image.credit && <figcaption className="mt-1 text-xs leading-tight text-white/80">{image.credit}</figcaption>}
    </figure>
  );
}
