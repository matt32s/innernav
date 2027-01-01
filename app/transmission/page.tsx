import type { Metadata } from "next";
import EpisodeCard from "@/components/EpisodeCard";
import { Eyebrow } from "@/components/Footer";
import Link from "next/link";
import { episodes, publishedEpisodes } from "@/lib/content/episodes";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Transmission",
  description:
    "The complete ten-part Transmission Series. Shadow work, consciousness and a personal transformation documented from inside the process.",
  path: "/transmission",
});

export default function TransmissionIndex() {
  return (
    <section className="in-shell editorial-page">
      <div className="editorial-intro">
        <Eyebrow>The Transmission Series · All ten episodes</Eyebrow>
        <h1>Follow the story. Find your question.</h1>
        <p className="section-copy mt-6">
          {publishedEpisodes.length} transmissions. The architecture of a
          transformation, recorded from inside it. From The Collapse to The
          Remembrance. Start at the beginning, or follow the question that
          brought you here.
        </p>
        <div className="action-row">
          <Link
            prefetch={false}
            className="in-btn in-btn-primary"
            href="/transmission/the-collapse"
          >
            Start with Episode 1
          </Link>
          <Link prefetch={false} className="text-link" href="/#start-here">
            Choose what feels familiar →
          </Link>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {episodes.map((e) => (
          <EpisodeCard key={e.slug} episode={e} />
        ))}
      </div>
    </section>
  );
}
