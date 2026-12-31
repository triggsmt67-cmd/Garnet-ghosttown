import { AlbumPhotoGrid } from "@/components/album-photo-grid";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { VoiceQuote } from "@/components/voice-quote";
import { getBuilding } from "@/lib/buildings";
import { getStories, getStory } from "@/lib/content";

export const revalidate = 300;

type StoryPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const { data } = await getStories();
  return data.map((story) => ({ slug: story.slug }));
}

const storyDescriptions: Record<string, string> = {
  "sam-ritchey": "How Samuel Ritchey’s discovery of the Nancy Hanks Mine helped turn Garnet into a Montana gold rush town.",
  "edward-brook-warren": "Follow Edward Warren from his days as a salesman in Butte to his years as a miner in Garnet, Montana.",
  "maud-markley": "Maud Markley’s story raises questions about the treatment of young women and the role of social standing in Garnet’s mining community.",
  "fitzgerald-family": "Trace Joseph Fitzgerald’s journey from California orphanages to family life in the Montana mining town of Garnet.",
  "ole-and-marian-dahl-garnet-montana": "John “Ole” and Marian Dahl arrived in Garnet in 1933. Read how they made a home in the mining town during its later years.",
};

export async function generateMetadata({ params }: StoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const story = await getStory(slug);
  if (!story) return {};
  return {
    alternates: { canonical: `/stories/${encodeURIComponent(story.slug)}` },
    title: story.title,
    description: storyDescriptions[slug] ?? story.leadIn,
    openGraph: {
      type: "article",
      title: story.title,
      description: storyDescriptions[slug] ?? story.leadIn,
      url: `/stories/${encodeURIComponent(story.slug)}`,
      images: [story.mainPhoto?.url ?? "/images/garnet-hero.png"],
    },
  };
}

export default async function StoryPage({ params }: StoryPageProps) {
  const { slug } = await params;
  const [{ data: stories }, story] = await Promise.all([getStories(), getStory(slug)]);
  if (!story) notFound();

  const index = stories.findIndex((item) => item.slug === story.slug);
  const nextStory = stories.length > 1 ? stories[(index + 1) % stories.length] : null;
  const related = (story.relatedStories ?? []).filter((r) => r.slug !== story.slug);
  const building = story.mapBuilding ? getBuilding(story.mapBuilding) : undefined;
  const mainPhoto = story.mainPhoto ?? (story.slug === "frank-davey" ? {
    url: "/images/historic/frank-davey-outside-store.webp",
    alt: "Frank Davey standing on a wooden boardwalk outside his store in Garnet",
    credit: "Frank Davey outside his store in Garnet. Photo supplied by the Garnet Preservation Association.",
  } : null);

  return (
    <main id="main-content">
      <section className="paper-grain relative flex min-h-[62svh] items-end overflow-hidden bg-[#0d1218] px-5 pb-14 pt-36 text-[#f8f6f1] md:px-10 md:pb-20">
        <Reveal className="relative z-10 mx-auto w-full max-w-[82rem]">
          <Link
            href="/history#stories"
            className="inline-flex items-center gap-3 text-sm font-semibold text-[#e0c46d]"
          >
            <span aria-hidden="true">←</span>
            Stories of Garnet
          </Link>
          <p className="mt-14 text-sm font-semibold text-[#e0c46d]">{story.timeFrame}</p>
          <h1 className="display-type mt-4 max-w-5xl text-[clamp(3rem,7.5vw,7rem)] leading-[0.9] tracking-[-0.045em]">
            {story.title}
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-white/70 md:text-xl md:leading-9">
            {story.leadIn}
          </p>
        </Reveal>
      </section>

      {mainPhoto && (
        <section className="bg-[#0d1218] px-5 md:px-10">
          <figure className="mx-auto max-w-[82rem] pb-12">
            <div className="relative h-[65svh] min-h-72 max-h-[52rem] overflow-hidden bg-[#0e1c27]">
              <Image
                src={mainPhoto.url}
                alt={mainPhoto.alt}
                fill
                priority
                sizes="(min-width: 1312px) 82rem, 100vw"
                className="object-contain"
              />
            </div>
            {mainPhoto.credit && (
              <figcaption className="mt-3 text-xs text-white/68">{mainPhoto.credit}</figcaption>
            )}
          </figure>
        </section>
      )}

      <section className="px-5 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div
              className="story-body text-[1.0625rem] leading-8 text-black/74"
              dangerouslySetInnerHTML={{ __html: story.bodyHtml }}
            />
            {story.slug === "ole-and-marian-dahl-garnet-montana" && (
              <figure className="mt-10 max-w-sm">
                <Image
                  src="/images/historic/frank-fitzgerald-oles-tavern.jpg"
                  alt="Frank Fitzgerald standing outside Ole’s Tavern in Garnet"
                  width={428}
                  height={640}
                  sizes="(min-width: 424px) 384px, calc(100vw - 40px)"
                  className="h-auto w-full"
                />
                <figcaption className="archive-caption">
                  Frank Fitzgerald outside Ole’s Tavern, also known as The Joint, in Garnet.
                </figcaption>
              </figure>
            )}
          </Reveal>

          {story.voice && (
            <Reveal className="mt-16">
              <VoiceQuote voice={story.voice} />
            </Reveal>
          )}

          {(story.source || building) && (
            <div className="mt-14 flex flex-wrap gap-x-10 gap-y-5">
              {building && (
                <Link
                  href={`/explore/${building.slug}`}
                  className="group inline-flex items-center gap-3 border-b border-[#3d5a3e] pb-2 text-sm font-semibold"
                >
                  Find {building.name} on the town map
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              )}
              {story.source?.url ? (
                <a
                  href={story.source.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 border-b border-black/25 pb-2 text-sm font-semibold text-black/72"
                >
                  {story.source.label}
                  <ArrowUpRight className="h-4 w-4 shrink-0" />
                </a>
              ) : story.source ? (
                <p className="max-w-xl text-sm leading-6 text-black/68">{story.source.label}</p>
              ) : null}
            </div>
          )}
        </div>
      </section>

      {!!story.photos?.length && (
        <section aria-labelledby="story-photos-heading" className="border-t border-black/15 bg-[#e8e2d7] px-5 py-16 md:px-10 md:py-24">
          <div className="mx-auto max-w-[82rem]">
            <p className="text-xs font-semibold tracking-widest text-[#3d5a3e] uppercase">From the collection</p>
            <h2 id="story-photos-heading" className="display-type mt-3 text-4xl md:text-5xl">Photographs from this story</h2>
            <p className="mt-4 mb-10 text-sm text-black/65">Select a photograph to see the full image and its caption.</p>
            <AlbumPhotoGrid preservePhotoProportions key={JSON.stringify(story.photos)} initialPhotos={story.photos} albumTitle={story.title} albumSlug={story.slug} initialPageInfo={{ hasNextPage: false, endCursor: null }} totalCount={story.photos.length} />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="border-t border-black/15 px-5 py-16 md:px-10 md:py-20">
          <div className="mx-auto max-w-[82rem]">
            <h2 className="text-[0.7rem] font-bold tracking-[0.18em] text-black/62 uppercase">
              Connected stories
            </h2>
            <ul className="mt-6 grid gap-px overflow-hidden border border-[#0e1c27]/15 bg-[#0e1c27]/15 md:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug} className="bg-[#f8f6f1]">
                  <Link href={`/stories/${r.slug}`} className="group flex h-full flex-col p-7">
                    {r.timeFrame && <span className="text-sm font-semibold text-[#3d5a3e]">{r.timeFrame}</span>}
                    <span className="display-type mt-2 text-2xl leading-tight">{r.title}</span>
                    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold">
                      Read the story
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {nextStory && (
        <section className="border-t border-black/15 bg-[#e8e2d7] px-5 py-14 md:px-10">
          <div className="mx-auto flex max-w-[82rem] flex-col gap-7 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm text-black/65">Next on the timeline</p>
              <p className="display-type mt-2 text-3xl md:text-4xl">{nextStory.title}</p>
            </div>
            <Link
              href={`/stories/${nextStory.slug}`}
              className="group inline-flex items-center gap-4 text-sm font-semibold"
            >
              Read the next story
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1.5" />
            </Link>
          </div>
        </section>
      )}
    </main>
  );
}
