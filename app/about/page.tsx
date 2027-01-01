import type { Metadata } from "next";
import Link from "next/link";
import { Eyebrow } from "@/components/Footer";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Mateo. Airline pilot. Documenting one transformation in real time.",
  path: "/about",
});

export default function About() {
  return (
    <section className="in-shell editorial-page max-w-3xl">
      <div className="editorial-intro">
        <Eyebrow>About Inner Navigation</Eyebrow>
        <h1>One personal process, shared while it is happening.</h1>
      </div>

      <div className="space-y-6 text-haze">
        <p>
          I am Mateo. I fly the Airbus A320 for a living. I document my own
          transformation for a reason.
        </p>
        <p>
          I built the life that was supposed to work. Licenses, uniform,
          altitude. It worked on paper. Underneath it, old programs ran the
          show. I decided to examine them on camera instead of after the fact.
        </p>
        <p>
          The Transmission Series is that examination, recorded from inside the
          process across ten episodes. I take the observer position. I describe
          what was learned. I name my own patterns and leave everyone else out
          of the frame.
        </p>
        <p>
          Everything here is stated as it is: currently transforming, not
          already healed. The method is shadow work, subconscious reprogramming,
          and disciplined observation. The aviation is not a metaphor I chose.
          It is the life I was already living, so it became the language.
        </p>
        <p>
          If the work speaks to you, start with the series. The conversation
          continues through the personal podcast and the deeper writing to come.
        </p>
      </div>

      <div className="mt-14 text-center">
        <Link
          prefetch={false}
          href="/transmission/the-collapse"
          className="in-btn"
        >
          Start with Episode 1
        </Link>
      </div>
    </section>
  );
}
