import Image from "next/image";
import type { LocationPhoto } from "@/lib/location-photos";

export function LocationPhotoGallery({ photos, label, lead = false }: {
  photos: LocationPhoto[];
  label: string;
  lead?: boolean;
}) {
  return (
    <div role="group" aria-label={label} className={`grid items-start gap-6 ${lead ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
      {photos.map((photo, index) => (
        <figure key={photo.src} className={lead && index === 0 ? "sm:col-span-2" : ""}>
          <a href={photo.src} target="_blank" rel="noreferrer" aria-label={`Open larger photo: ${photo.caption}`} className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3d5a3e]">
            <Image src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={lead ? (index === 0 ? "(min-width: 1312px) 1232px, calc(100vw - 40px)" : "(min-width: 768px) 45vw, calc(100vw - 40px)") : "(min-width: 640px) 220px, calc(100vw - 40px)"} className="h-auto w-full" />
          </a>
          <figcaption className="mt-3 border-l border-[#3d5a3e]/40 pl-3 text-sm leading-6 text-black/68">{photo.caption}</figcaption>
        </figure>
      ))}
    </div>
  );
}
