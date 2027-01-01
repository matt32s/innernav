import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EpisodeBanner } from "@/components/EpisodeCard";
import VideoPlayer from "@/components/VideoPlayer";
import CommunityInvite from "@/components/CommunityInvite";
import { recognitionFor } from "@/lib/content/journey";
import {
  bySlug,
  episodes,
  publishedEpisodes,
  CHANNEL_URL,
} from "@/lib/content/episodes";
import { SITE } from "@/lib/content/site";
import { pageMetadata } from "@/lib/metadata";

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
    ...pageMetadata({
      title: `${ep.title} · EP.${String(ep.number).padStart(2, "0")}`,
      description: ep.description,
      path: `/transmission/${ep.slug}`,
      image: ep.thumb
        ? { url: ep.thumb, alt: `${ep.title}, Transmission ${ep.numeral}` }
        : undefined,
    }),
    description: ep.hook,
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
  const recognition = recognitionFor(ep.slug);
  const related = recognition ? bySlug(recognition.relatedSlug) : undefined;

  return (
    <article className="in-shell editorial-page max-w-4xl">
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
      <div className="episode-intro">
        <p className="eyebrow">
          Episode {String(ep.number).padStart(2, "0")} · {ep.title}
        </p>
        <h1 className="episode-heading">{recognition?.question ?? ep.title}</h1>
        <p>{recognition?.description ?? ep.hook}</p>
      </div>

      {/* Player: plays in place, never ejects */}
      <div className="episode-watch">
        {ep.status === "live" && ep.youtubeId ? (
          <VideoPlayer
            videoId={ep.youtubeId}
            title={ep.title}
            poster={ep.thumb}
            preload
          />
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

      <div className="watch-alternative">
        <a
          className="text-link"
          href={
            ep.youtubeId
              ? `https://www.youtube.com/watch?v=${ep.youtubeId}`
              : CHANNEL_URL
          }
        >
          Watch on YouTube <span aria-hidden="true">↗</span>
        </a>
      </div>

      {recognition && (
        <section
          className="episode-reflection"
          aria-labelledby="reflection-title"
        >
          <div className="reflection-panel">
            <div>
              <p className="eyebrow">Try this privately</p>
              <h2 id="reflection-title">
                A question to take into your own day.
              </h2>
            </div>
            <div>
              <p>{recognition.reflection}</p>
              <ol>
                {recognition.prompts.map((prompt) => (
                  <li key={prompt}>{prompt}</li>
                ))}
              </ol>
              <p className="supporting-copy mt-4">
                Keep your answer private. You can simply notice what comes up.
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="episode-about">
        <h2>About {ep.title}</h2>
        <p>{ep.description}</p>
      </section>

      {ep.chapters && (
        <section className="mt-10" aria-labelledby="episode-chapters">
          <h2 id="episode-chapters" className="eyebrow">
            A chapter from the full episode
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

      {related && recognition && (
        <section className="continue-card">
          <h2>Continue with {related.title}.</h2>
          <p>{recognition.relatedReason}</p>
          <Link
            prefetch={false}
            className="in-btn"
            href={`/transmission/${related.slug}`}
          >
            Watch {related.title} <span aria-hidden="true">→</span>
          </Link>
        </section>
      )}
      <CommunityInvite compact />
      <nav className="episode-pagination" aria-label="Continue the series">
        {previous ? (
          <Link
            prefetch={false}
            className="text-link"
            href={`/transmission/${previous.slug}`}
          >
            ← {previous.numeral} / {previous.title}
          </Link>
        ) : (
          <Link prefetch={false} className="text-link" href="/transmission">
            ← All ten episodes
          </Link>
        )}
        {next ? (
          <Link
            prefetch={false}
            className="text-link"
            href={`/transmission/${next.slug}`}
          >
            {next.numeral} / {next.title} →
          </Link>
        ) : (
          <Link prefetch={false} className="text-link" href="/community">
            Continue the conversation →
          </Link>
        )}
      </nav>
    </article>
  );
}
