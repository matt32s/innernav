import type { Metadata } from "next";
import Link from "next/link";
import CommunityInvite from "@/components/CommunityInvite";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Stay Connected",
  description:
    "Watch a personal story, take a question into your own life, and continue the conversation with Inner Navigation.",
  path: "/community",
});

export default function Community() {
  return (
    <div className="in-shell editorial-page">
      <div className="editorial-intro">
        <p className="eyebrow">Reflection and connection</p>
        <h1>A conversation you can take part in.</h1>
        <p className="page-lead">
          Start with something you recognize. Take a question with you.
        </p>
        <p className="section-copy">
          The stories in Inner Navigation are personal. They can also be a
          starting point for noticing your own reactions and sharing what feels
          familiar.
        </p>
      </div>
      <section className="community-prompt">
        <div className="reflection-panel">
          <div>
            <p className="eyebrow">Try this privately</p>
            <h2>When a task becomes a judgment about you.</h2>
          </div>
          <div>
            <p>
              Think of a recent thing that went wrong. Try separating the event
              from the meaning you give it.
            </p>
            <blockquote>
              “What happened?”
              <br />
              “What am I making it mean about me?”
            </blockquote>
            <p className="supporting-copy">
              Keep your answer private. There is nothing to submit here.
            </p>
            <Link
              prefetch={false}
              href="/transmission/transmission-x"
              className="text-link"
            >
              Watch the full context in The Remembrance →
            </Link>
          </div>
        </div>
      </section>
      <CommunityInvite />
      <div className="editorial-links">
        <Link
          prefetch={false}
          className="text-link"
          href="/transmission/transmission-viii"
        >
          Explore reactions to other people →
        </Link>
        <Link prefetch={false} className="text-link" href="/transmission">
          Watch the complete series →
        </Link>
      </div>
    </div>
  );
}
