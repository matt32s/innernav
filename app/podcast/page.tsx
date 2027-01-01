import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SignalScan from "@/components/motion/SignalScan";
import CommunityInvite from "@/components/CommunityInvite";
import { podcastEpisodes } from "@/lib/content/publications";
import { SOCIALS } from "@/lib/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "The Personal Podcast",
  description:
    "The personal podcast from Inner Navigation. Reflections on the inner work and living the process, in a format of fifteen minutes or less.",
  path: "/podcast",
});

export default function Podcast() {
  return (
    <div className="in-shell editorial-page">
      <SignalScan className="editorial-intro">
        <p className="in-label text-lift">THE CONVERSATION CONTINUES</p>
        <h1 className="page-title">
          The personal
          <br />
          <em>podcast.</em>
        </h1>
        <p className="page-lead">
          Closer to the thought. Closer to the moment.
        </p>
        <p className="section-copy">
          The Transmission Series documented a transformation across ten
          episodes. The podcast is the next format. Shorter, personal
          reflections on the questions that surface while living the work.
        </p>
        <div className="format-strip">
          <span>PERSONAL REFLECTIONS</span>
          <span>15 MINUTES OR LESS</span>
          <span>ON YOUTUBE</span>
        </div>
      </SignalScan>
      {podcastEpisodes.length > 0 ? (
        <section className="podcast-episodes" aria-label="Podcast episodes">
          {podcastEpisodes.map((episode) => (
            <article className="in-card p-8" key={episode.youtubeId}>
              <p className="in-label text-lift">
                {episode.durationMinutes} MINUTES
              </p>
              <h2 className="feature-title">{episode.title}</h2>
              <p className="section-copy">{episode.description}</p>
              <a
                className="in-btn"
                href={`https://www.youtube.com/watch?v=${episode.youtubeId}`}
              >
                WATCH ON YOUTUBE ↗
              </a>
            </article>
          ))}
        </section>
      ) : (
        <section className="podcast-origin">
          <div>
            <p className="in-label text-lift">BEFORE THE FIRST CONVERSATION</p>
            <h2 className="section-title">
              The work continues
              <br />
              beyond the series.
            </h2>
            <p className="section-copy">
              The first podcast episodes are forthcoming. Until then, this
              chapter from Transmission X reflects on doing shadow work while
              making the series.
            </p>
            <a
              className="in-btn"
              href="https://www.youtube.com/watch?v=7VMG5pfd9Rc&t=308s"
            >
              WATCH THE CHAPTER / 5:08 ↗
            </a>
          </div>
          <div>
              <a
                className="in-card relative block aspect-video overflow-hidden"
                href="https://www.youtube.com/watch?v=7VMG5pfd9Rc&t=308s"
                aria-label="Watch Doing Shadow Work While Making This Series from 5:08 on YouTube"
              >
                <Image
                  src="/episodes/the-remembrance.png"
                  alt=""
                  fill
                  sizes="(min-width: 768px) 650px, 100vw"
                  className="object-cover"
                />
                <span className="feature-play" aria-hidden="true">↗</span>
              </a>
            <p className="invite-note">
              FROM THE TRANSMISSION SERIES / THE REMEMBRANCE
            </p>
          </div>
        </section>
      )}
      <div className="editorial-links">
        <a className="text-link" href={SOCIALS.youtube.url}>
          FOLLOW ON YOUTUBE ↗
        </a>
        <Link className="text-link" href="/transmission">
          EXPLORE THE COMPLETE SERIES →
        </Link>
      </div>
      <CommunityInvite compact />
    </div>
  );
}
