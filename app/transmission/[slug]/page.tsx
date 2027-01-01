import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EpisodeBanner } from "@/components/EpisodeCard";
import Datalink from "@/components/motion/Datalink";
import SignalScan from "@/components/motion/SignalScan";
import TuneIn from "@/components/motion/TuneIn";
import {
  bySlug,
  episodes,
  publishedEpisodes,
  CHANNEL_URL,
} from "@/lib/content/episodes";
import { SITE, SOCIALS } from "@/lib/content/site";

export function generateStaticParams() {
  return episodes.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ep = bySlug(slug);
  if (!ep) return { title: "Transmission" };
  return {
    title: `${ep.title} · EP.${String(ep.number).padStart(2, "0")}`,
    description: ep.hook,
    alternates: { canonical: `/transmission/${ep.slug}` },
    openGraph: {
      title: `${ep.title} · EP.${String(ep.number).padStart(2, "0")}`,
      description: ep.description,
      url: `/transmission/${ep.slug}`,
      ...(ep.thumb ? { images: [{ url: ep.thumb }] } : {}),
    },
    ...(ep.status === "incoming" ? { robots: { index: false } } : {}),
  };
}

export default async function EpisodePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ep = bySlug(slug);
  if (!ep) notFound();
  const episodeIndex = publishedEpisodes.findIndex(
    (episode) => episode.slug === ep.slug,
  );
  const previous = publishedEpisodes[episodeIndex - 1];
  const next =
    episodeIndex >= 0 ? publishedEpisodes[episodeIndex + 1] : undefined;

  return (
    <article className="mx-auto max-w-4xl px-5 py-24">
      {/* VideoObject schema: live episodes only, SEO for the series */}
      {ep.status === "live" && ep.youtubeId && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "VideoObject",
              name: ep.title,
              description: ep.description,
              ...(ep.thumb ? { thumbnailUrl: `${SITE.url}${ep.thumb}` } : {}),
              embedUrl: `https://www.youtube-nocookie.com/embed/${ep.youtubeId}`,
              url: `https://www.youtube.com/watch?v=${ep.youtubeId}`,
              ...(ep.publishedAt ? { uploadDate: ep.publishedAt } : {}),
              ...(ep.duration ? { duration: ep.duration } : {}),
              ...(ep.chapters
                ? {
                    hasPart: ep.chapters.map((chapter) => ({
                      "@type": "Clip",
                      name: chapter.name,
                      startOffset: chapter.startOffset,
                      url: `https://www.youtube.com/watch?v=${ep.youtubeId}&t=${chapter.startOffset}s`,
                    })),
                  }
                : {}),
            }),
          }}
        />
      )}
      <SignalScan>
        {/* datalink type-in: one of exactly two surfaces */}
        <p className="in-label mb-4 text-lift">
          <Datalink
            text={`TRANSMISSION · FL370 · EP.${String(ep.number).padStart(2, "0")}`}
          />
        </p>
        <TuneIn as="h1" className="in-display text-3xl text-cloud md:text-4xl">
          {ep.title.toUpperCase()}
        </TuneIn>
        <p className="mt-4 text-sm text-haze">{ep.hook}</p>
      </SignalScan>

      {/* Player: plays in place, never ejects */}
      <div className="mt-12">
        {ep.status === "live" && ep.youtubeId ? (
          <div className="in-card aspect-video overflow-hidden">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${ep.youtubeId}`}
              title={ep.title}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            />
          </div>
        ) : ep.status === "live" ? (
          <div className="in-card overflow-hidden">
            <EpisodeBanner episode={ep} tall />
            <div className="p-8 text-center">
              <p className="in-label text-haze">
                THIS TRANSMISSION IS LIVE ON YOUTUBE
              </p>
              <a
                href={CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="in-btn mt-6 inline-block"
              >
                WATCH ON YOUTUBE
              </a>
            </div>
          </div>
        ) : (
          <div className="in-card overflow-hidden">
            <EpisodeBanner episode={ep} tall />
            <div className="p-8 text-center">
              <p className="in-label text-haze">INCOMING TRANSMISSION</p>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-haze">
                This episode is in production.
              </p>
            </div>
          </div>
        )}
      </div>

      <SignalScan className="mt-10">
        <div>
          <h2 className="in-label text-lift">ABOUT THIS TRANSMISSION</h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-haze">
            {ep.description}
          </p>
        </div>
      </SignalScan>

      {ep.chapters && (
        <section className="mt-10" aria-labelledby="episode-chapters">
          <h2 id="episode-chapters" className="in-label text-lift">
            A WAY INTO THIS TRANSMISSION
          </h2>
          {ep.chapters.map((chapter) => (
            <a
              key={chapter.startOffset}
              className="text-link mt-4"
              href={`https://www.youtube.com/watch?v=${ep.youtubeId}&t=${chapter.startOffset}s`}
            >
              {Math.floor(chapter.startOffset / 60)}:
              {String(chapter.startOffset % 60).padStart(2, "0")} /{" "}
              {chapter.name} ↗
            </a>
          ))}
        </section>
      )}

      {/* Other surfaces */}
      <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
        <a
          href={
            ep.youtubeId
              ? `https://www.youtube.com/watch?v=${ep.youtubeId}`
              : CHANNEL_URL
          }
          target="_blank"
          rel="noopener noreferrer"
          className="in-label text-haze in-hover-signal"
        >
          {ep.youtubeId ? "WATCH ON YOUTUBE ↗" : "YOUTUBE CHANNEL ↗"}
        </a>
        <a
          href={SOCIALS.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="in-label text-haze in-hover-signal"
        >
          INSTAGRAM · {SOCIALS.instagram.handle}
        </a>
      </div>
      <nav className="episode-pagination" aria-label="Continue the series">
        {previous ? (
          <Link className="text-link" href={`/transmission/${previous.slug}`}>
            ← {previous.numeral} / {previous.title}
          </Link>
        ) : (
          <Link className="text-link" href="/transmission">
            ← THE COMPLETE ARCHIVE
          </Link>
        )}
        {next ? (
          <Link className="text-link" href={`/transmission/${next.slug}`}>
            {next.numeral} / {next.title} →
          </Link>
        ) : (
          <Link className="text-link" href="/podcast">
            THE CONVERSATION CONTINUES →
          </Link>
        )}
      </nav>
    </article>
  );
}
