import Link from "next/link";
import { EpisodeBanner } from "@/components/EpisodeCard";
import CommunityInvite from "@/components/CommunityInvite";
import { bySlug } from "@/lib/content/episodes";
import { recognitionPaths } from "@/lib/content/journey";

export default function Home() {
  const beginning = bySlug("the-collapse");
  return (
    <>
      <section className="in-shell welcome">
        <p className="eyebrow">Inner Navigation with Mateo</p>
        <h1>
          What keeps repeating
          <br className="desktop-break" /> in your life?
        </h1>
        <p className="welcome-lead">
          The same reaction. The need to prove yourself. The feeling that life
          can start once one more thing is in place.
        </p>
        <div className="action-row">
          <a className="in-btn in-btn-primary" href="#start-here">
            Find a place to start <span aria-hidden="true">↓</span>
          </a>
          <Link
            prefetch={false}
            className="text-link"
            href="/transmission/the-collapse"
          >
            Watch from Episode 1 <span aria-hidden="true">→</span>
          </Link>
        </div>
        <p className="welcome-context">
          Mateo looks at these patterns in his own life, while he is still
          inside them. Find something you recognize, watch the full story, and
          take a question into your own day.
        </p>
      </section>

      <section
        id="start-here"
        className="in-shell content-section first-choices"
      >
        <div className="section-heading">
          <p className="eyebrow">Start with what feels familiar</p>
          <h2>Two ways into the conversation.</h2>
          <p>Choose the question that meets you where you are.</p>
        </div>
        <div className="recognition-grid">
          {recognitionPaths.map((path) => {
            const episode = bySlug(path.slug);
            if (!episode) return null;
            return (
              <article className="recognition-card" key={path.slug}>
                <div className="recognition-copy">
                  <h3>{path.question}</h3>
                  <p>{path.description}</p>
                </div>
                <Link
                  prefetch={false}
                  href={`/transmission/${episode.slug}`}
                  aria-label={`Watch ${episode.title}`}
                >
                  <EpisodeBanner episode={episode} />
                </Link>
                <div className="recognition-action">
                  <p className="episode-label">
                    Episode {String(episode.number).padStart(2, "0")} ·{" "}
                    {episode.title}
                  </p>
                  <Link
                    prefetch={false}
                    className="in-btn"
                    href={`/transmission/${episode.slug}`}
                  >
                    Watch {episode.title} <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="in-shell content-section">
        <div className="reflection-panel">
          <div>
            <p className="eyebrow">A question you can use now</p>
            <h2>Pause with one recent moment.</h2>
          </div>
          <div>
            <p>
              Think of a moment when someone got under your skin. What did you
              feel? What response did you feel pulled toward?
            </p>
            <blockquote>“What is this bringing up in me?”</blockquote>
            <p className="supporting-copy">
              Keep the answer private. You can simply notice what comes up.
            </p>
            <Link
              prefetch={false}
              className="text-link"
              href="/transmission/transmission-viii"
            >
              Watch the full context in The Collective Shadow{" "}
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {beginning && (
        <section className="in-shell content-section ordered-story">
          <Link
            prefetch={false}
            href={`/transmission/${beginning.slug}`}
            aria-label="Start with The Collapse"
          >
            <EpisodeBanner episode={beginning} />
          </Link>
          <div>
            <p className="eyebrow">Prefer to start at the beginning?</p>
            <h2>Follow the story as it unfolded.</h2>
            <p>
              The Transmission Series is ten episodes of one personal process,
              recorded from inside it. Begin with The Collapse and continue in
              order.
            </p>
            <div className="action-row">
              <Link
                prefetch={false}
                className="in-btn"
                href={`/transmission/${beginning.slug}`}
              >
                Start with Episode 1 <span aria-hidden="true">→</span>
              </Link>
              <Link prefetch={false} className="text-link" href="/transmission">
                See all ten episodes <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>
      )}

      <section className="in-shell content-section">
        <CommunityInvite compact />
      </section>
    </>
  );
}
