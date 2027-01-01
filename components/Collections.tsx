import Image from "next/image";
import Link from "next/link";
import EpisodeCard from "@/components/EpisodeCard";
import { episodes } from "@/lib/content/episodes";
import { COMMUNITY, podcastEpisodes } from "@/lib/content/publications";

export function TransmissionCollection({
  heading = "h2",
}: {
  heading?: "h1" | "h2";
}) {
  const Heading = heading;
  return (
    <>
      <header className="collection-heading">
        <p className="eyebrow">The collection / I–X</p>
        <Heading>The Transmission Series</Heading>
        <p>Ten episodes. One personal process, recorded from inside it.</p>
      </header>
      <div className="collection-toolbar">
        <span>All ten episodes · In order</span>
        <Link
          prefetch={false}
          className="text-link"
          href="/transmission/the-collapse"
        >
          Play Episode I <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className="transmission-grid">
        {episodes.map((episode) => (
          <EpisodeCard key={episode.slug} episode={episode} />
        ))}
      </div>
    </>
  );
}

export function PodcastCollection({
  heading = "h2",
}: {
  heading?: "h1" | "h2";
}) {
  const Heading = heading;
  return (
    <>
      <header className="collection-heading">
        <p className="eyebrow">A separate format</p>
        <Heading>The Personal Podcast</Heading>
        <p>Personal conversations of fifteen minutes or less.</p>
      </header>
      {podcastEpisodes.length ? (
        <div className="podcast-episodes">
          {podcastEpisodes.map((episode) => (
            <article className="destination-card" key={episode.youtubeId}>
              <p className="eyebrow">{episode.durationMinutes} minutes</p>
              <h3>{episode.title}</h3>
              <p>{episode.description}</p>
              <a
                className="in-btn"
                href={`https://www.youtube.com/watch?v=${episode.youtubeId}`}
              >
                Watch on YouTube ↗
              </a>
            </article>
          ))}
        </div>
      ) : (
        <div className="destination-card podcast-status">
          <span className="availability">
            <i /> In preparation
          </span>
          <h3>The first episode is being prepared.</h3>
          <p>
            The new podcast will appear here when it is published. The ten-part
            Transmission Series is available now.
          </p>
          <Link prefetch={false} className="text-link" href="/transmission">
            Open the Transmission collection ↗
          </Link>
        </div>
      )}
      <section className="chapter-library">
        <div>
          <p className="eyebrow">From the existing series</p>
          <h3>Doing Shadow Work While Making This Series</h3>
          <p>A chapter from The Remembrance, Transmission X.</p>
          <a
            className="text-link"
            href="https://www.youtube.com/watch?v=7VMG5pfd9Rc&t=308s"
          >
            Watch on YouTube, from 5:08 ↗
          </a>
        </div>
        <a
          className="chapter-cover"
          href="https://www.youtube.com/watch?v=7VMG5pfd9Rc&t=308s"
          aria-label="Watch the Transmission X chapter on YouTube, from 5:08"
        >
          <Image
            src="/episodes/the-remembrance.png"
            alt=""
            fill
            sizes="(min-width: 760px) 360px, 100vw"
            className="object-cover"
          />
          <span>Watch chapter ↗</span>
        </a>
      </section>
    </>
  );
}

export function DeeperCollection({
  heading = "h2",
}: {
  heading?: "h1" | "h2";
}) {
  const Heading = heading;
  return (
    <>
      <header className="collection-heading">
        <p className="eyebrow">Writing / conversation / community</p>
        <Heading>Continue deeper</Heading>
        <p>A place for the conversations around the work.</p>
      </header>
      <div className="deeper-grid">
        <article className="destination-card">
          <span className="availability">
            <i /> Available on YouTube
          </span>
          <h3>The conversation</h3>
          <p>The latest Transmission has an open discussion on YouTube.</p>
          <a
            className="in-btn"
            href="https://www.youtube.com/watch?v=7VMG5pfd9Rc"
          >
            Open the latest discussion ↗
          </a>
          <p className="supporting-copy">
            YouTube may ask you to sign in to comment.
          </p>
        </article>
        <article className="destination-card">
          <span className="availability availability-pending">
            {COMMUNITY.subscribeUrl ? "Free publication" : "In preparation"}
          </span>
          <h3>Deeper writing & email</h3>
          <p>Longer writing and deeper conversations through Substack.</p>
          {COMMUNITY.subscribeUrl ? (
            <>
              <a className="in-btn" href={COMMUNITY.subscribeUrl}>
                Open the free signup ↗
              </a>
              <p className="supporting-copy">
                Subscribe on the publication’s own page.
              </p>
            </>
          ) : (
            <p className="publication-status">
              Email signup is not open yet. The Substack publication will be
              linked here when it is ready.
            </p>
          )}
          {COMMUNITY.publicationUrl && (
            <a className="text-link" href={COMMUNITY.publicationUrl}>
              Read on Substack ↗
            </a>
          )}
        </article>
      </div>
    </>
  );
}
