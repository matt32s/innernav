import type { Metadata } from "next";
import CommunityInvite from "@/components/CommunityInvite";
import SignalScan from "@/components/motion/SignalScan";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Go Deeper",
  description:
    "Reflective writing, spiritual inquiry and conversation about shadow work, consciousness and the human experience with Inner Navigation.",
  path: "/community",
});

const inquiries = [
  {
    number: "01",
    title: "The patterns beneath the pattern",
    text: "Shadow work, inherited beliefs and the things we recognize in ourselves through other people.",
  },
  {
    number: "02",
    title: "The questions we live with",
    text: "Consciousness, spiritual traditions and esoteric ideas, explored through personal inquiry.",
  },
  {
    number: "03",
    title: "Bringing it back to life",
    text: "Notes on attention, daily practice and what changes when an idea meets ordinary experience.",
  },
];

export default function Community() {
  return (
    <div className="in-shell editorial-page community-page">
      <div className="community-page-symbol" aria-hidden="true">
        <span />
        <span />
        <i />
      </div>
      <SignalScan className="editorial-intro">
        <p className="in-label text-lift">
          THE NEXT LAYER / WORDS & CONNECTION
        </p>
        <h1 className="page-title">
          Stay with
          <br />
          <em>the question.</em>
        </h1>
        <p className="page-lead">Some things need more room than a video.</p>
        <p className="section-copy">
          The deeper side of Inner Navigation. A space for reflective writing,
          spiritual inquiry and conversation about what it means to meet
          ourselves honestly.
        </p>
      </SignalScan>
      <section className="inquiry-grid" aria-label="What we explore">
        {inquiries.map((inquiry) => (
          <article key={inquiry.number}>
            <span className="in-label text-lift">
              {inquiry.number} / INQUIRY
            </span>
            <h2>{inquiry.title}</h2>
            <p className="section-copy">{inquiry.text}</p>
          </article>
        ))}
      </section>
      <CommunityInvite />
    </div>
  );
}
