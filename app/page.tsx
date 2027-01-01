import Link from "next/link";
import { EpisodeBanner } from "@/components/EpisodeCard";
import CommunityInvite from "@/components/CommunityInvite";
import NavigationSphere from "@/components/motion/NavigationSphere";
import SignalScan from "@/components/motion/SignalScan";
import {
  latestPublishedEpisode,
  publishedEpisodes,
} from "@/lib/content/episodes";
import { SOCIALS } from "@/lib/content/site";

export default function Home() {
  const latest = latestPublishedEpisode;
  return (
    <>
      <section className="in-hero in-shell">
        <div className="hero-copy">
          <p className="in-label hero-eyebrow">
            <span className="signal-dot" /> A JOURNEY INTO THE INNER WORLD
          </p>
          <h1 className="hero-title">
            The direction
            <br />
            is <em>inward.</em>
          </h1>
          <p className="hero-description">
            Shadow work. Consciousness. The human experience.
            <br className="hidden sm:block" /> An honest exploration, from
            inside the process.
          </p>
          <div className="hero-actions">
            <Link href="/transmission" className="in-btn in-btn-primary">
              ENTER THE TRANSMISSIONS <span aria-hidden="true">↗</span>
            </Link>
            <Link href="/podcast" className="text-link">
              THE CONVERSATION CONTINUES <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <p className="hero-signature">
            INNER NAVIGATION <span>/</span> BY MATEO
          </p>
        </div>
        <NavigationSphere />
        <div className="hero-bottom">
          <span className="in-label">AWARENESS IS THE FIRST WAYPOINT</span>
          <a className="in-label text-link" href="#transmissions">
            DESCEND TO EXPLORE <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <div className="flight-strip">
        <div className="in-shell flight-strip-inner">
          <span>
            <i className="signal-dot" /> THE TRANSMISSION SERIES
          </span>
          <span>{publishedEpisodes.length} EPISODES RELEASED</span>
          <span>ONE HUMAN JOURNEY</span>
          <span>FL370 / FREQUENCY WITHIN</span>
        </div>
      </div>

      <section id="transmissions" className="in-shell feature-section">
        <SignalScan className="section-heading">
          <p className="in-label text-lift">01 / THE TRANSMISSION ARCHIVE</p>
          <div className="heading-row">
            <h2 className="section-title">
              From the collapse.
              <br />
              To the remembrance.
            </h2>
            <p className="section-copy">
              Ten transmissions. One transformation, documented as it happened.
              The patterns. The shadow. The work of meeting yourself.
            </p>
          </div>
        </SignalScan>
        {latest && (
          <div className="feature-grid">
            <Link
              className="feature-art in-episode-card"
              href={`/transmission/${latest.slug}`}
              aria-label={`Watch ${latest.title}`}
            >
              <EpisodeBanner episode={latest} tall />
              <span className="feature-play" aria-hidden="true">
                ↗
              </span>
            </Link>
            <SignalScan className="feature-copy">
              <p className="in-label text-lift">
                EPISODE {latest.numeral} / SERIES FINALE
              </p>
              <h3 className="feature-title">{latest.title}</h3>
              <p className="section-copy">{latest.description}</p>
              <Link href={`/transmission/${latest.slug}`} className="in-btn">
                WATCH THE FINAL TRANSMISSION <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/transmission" className="text-link">
                EXPLORE ALL {publishedEpisodes.length} TRANSMISSIONS{" "}
                <span aria-hidden="true">→</span>
              </Link>
            </SignalScan>
          </div>
        )}
      </section>

      <section className="podcast-band">
        <div className="in-shell podcast-preview">
          <div className="waveform-art" aria-hidden="true">
            <span className="waveform-orbit" />
            <div className="waveform-bars">
              {Array.from({ length: 39 }, (_, index) => (
                <i
                  key={index}
                  style={{
                    height: `${15 + Math.abs(Math.sin(index * 0.61) * Math.cos(index * 0.19)) * 75}%`,
                    animationDelay: `${index * -0.12}s`,
                  }}
                />
              ))}
            </div>
            <span className="waveform-caption">
              IN CONVERSATION / INNER NAVIGATION
            </span>
          </div>
          <SignalScan>
            <p className="in-label text-lift">02 / THE PERSONAL PODCAST</p>
            <h2 className="section-title">
              Less production.
              <br />
              Closer to the process.
            </h2>
            <p className="section-copy">
              The series is complete. The inquiry keeps moving. Personal
              reflections on what it means to live this work, in conversations
              of fifteen minutes or less.
            </p>
            <Link href="/podcast" className="in-btn">
              DISCOVER THE NEXT CHAPTER <span aria-hidden="true">↗</span>
            </Link>
          </SignalScan>
        </div>
      </section>

      <section className="in-shell deeper-section">
        <div className="deeper-symbol" aria-hidden="true">
          <span />
          <span />
          <span />
          <i />
        </div>
        <SignalScan>
          <CommunityInvite compact />
        </SignalScan>
      </section>

      <section className="in-shell waypoints">
        <div className="waypoints-intro">
          <p className="in-label text-lift">FOLLOW THE SIGNAL</p>
          <h2>
            The same inquiry.
            <br />
            Different depths.
          </h2>
        </div>
        <div className="waypoint">
          <span className="in-label">01 / DISCOVER</span>
          <strong>
            Small moments.
            <br />
            Real reflections.
          </strong>
          <span>
            <a
              href={SOCIALS.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              INSTAGRAM ↗
            </a>
            <a
              href={SOCIALS.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              TIKTOK ↗
            </a>
          </span>
        </div>
        <a
          href={SOCIALS.youtube.url}
          target="_blank"
          rel="noopener noreferrer"
          className="waypoint"
        >
          <span className="in-label">02 / EXPLORE</span>
          <strong>
            Stay with
            <br />
            the question.
          </strong>
          <span>
            YOUTUBE <span aria-hidden="true">↗</span>
          </span>
        </a>
        <Link href="/community" className="waypoint">
          <span className="in-label">03 / GO DEEPER</span>
          <strong>
            Read. Reflect.
            <br />
            Stay connected.
          </strong>
          <span>
            THE COMMUNITY <span aria-hidden="true">↗</span>
          </span>
        </Link>
      </section>
    </>
  );
}
