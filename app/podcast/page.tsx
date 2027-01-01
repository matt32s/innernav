import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CommunityInvite from "@/components/CommunityInvite";
import { podcastEpisodes } from "@/lib/content/publications";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "The Personal Podcast",
  description:
    "Personal reflections on the inner work and living the process. Learn about the next format and watch a reflection from the published series.",
  path: "/podcast",
});

export default function Podcast() {
  return (
    <div className="in-shell editorial-page">
      <div className="editorial-intro">
        <p className="eyebrow">The next chapter</p>
        <h1>The personal podcast.</h1>
        <p className="page-lead">
          Shorter reflections on what it means to live the work.
        </p>
        <p className="section-copy">
          The new format is planned as personal conversations of fifteen minutes
          or less. The Transmission Series remains the place to watch the story
          that came before it.
        </p>
      </div>
      {podcastEpisodes.length ? (
        <section
          className="podcast-episodes"
          aria-label="Published podcast episodes"
        >
          {podcastEpisodes.map((episode) => (
            <article className="in-card p-6" key={episode.youtubeId}>
              <p className="eyebrow">{episode.durationMinutes} minutes</p>
              <h2>{episode.title}</h2>
              <p>{episode.description}</p>
              <a
                className="in-btn mt-6"
                href={`https://www.youtube.com/watch?v=${episode.youtubeId}`}
              >
                Watch on YouTube ↗
              </a>
            </article>
          ))}
        </section>
      ) : (
        <section className="podcast-origin">
          <div>
            <p className="eyebrow">
              While the first podcast episode is in preparation
            </p>
            <h2>A reflection you can watch now.</h2>
            <p className="section-copy">
              In this existing chapter of Transmission X, Mateo reflects on
              doing shadow work while making the series.
            </p>
            <a
              className="text-link mt-4"
              href="https://www.youtube.com/watch?v=7VMG5pfd9Rc&t=308s"
            >
              Watch this chapter on YouTube, from 5:08 ↗
            </a>
          </div>
          <div>
            <a
              className="video-frame video-poster"
              href="https://www.youtube.com/watch?v=7VMG5pfd9Rc&t=308s"
              aria-label="Watch Doing Shadow Work While Making This Series on YouTube, from 5:08"
            >
              <Image
                src="/episodes/the-remembrance.png"
                alt=""
                fill
                sizes="(min-width: 850px) 550px, 100vw"
                className="object-cover"
              />
              <span className="video-play-label">
                <span className="play-triangle" aria-hidden="true" />
                Watch on YouTube ↗
              </span>
            </a>
            <p className="invite-note">
              From The Remembrance, Episode X of the Transmission Series.
            </p>
          </div>
        </section>
      )}
      <div className="editorial-links">
        <Link prefetch={false} className="text-link" href="/transmission">
          Watch all ten Transmissions →
        </Link>
      </div>
      <CommunityInvite compact />
    </div>
  );
}
