import type { Metadata } from "next";
import { PodcastCollection } from "@/components/Collections";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "The Personal Podcast",
  description:
    "A separate format for personal conversations of fifteen minutes or less. Explore the podcast and a chapter from the Transmission Series.",
  path: "/podcast",
});
export default function Podcast() {
  return (
    <section className="in-shell collection-page">
      <PodcastCollection heading="h1" />
    </section>
  );
}
