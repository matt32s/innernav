import type { Metadata } from "next";
import { Eyebrow } from "@/components/Footer";
import { SOCIALS } from "@/lib/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "Find Inner Navigation on Instagram and YouTube.",
  path: "/contact",
});

export default function Contact() {
  return (
    <section className="in-shell editorial-page">
      <div className="editorial-intro">
        <Eyebrow>Keep in touch</Eyebrow>
        <h1>Find Inner Navigation.</h1>
        <p className="section-copy mt-6">
          Find Inner Navigation on Instagram and YouTube.
        </p>
      </div>

      <div className="mt-8 max-w-xl">
        <div className="in-card h-full p-8">
          <p className="eyebrow">The official channels</p>
          <div className="mt-4 space-y-3">
            <a
              href={SOCIALS.youtube.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link flex text-haze in-hover-signal"
            >
              YouTube · {SOCIALS.youtube.handle}
            </a>
            <a
              href={SOCIALS.tiktok.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link flex text-haze in-hover-signal"
            >
              TikTok · {SOCIALS.tiktok.handle}
            </a>
            <a
              href={SOCIALS.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link flex text-haze in-hover-signal"
            >
              Instagram · {SOCIALS.instagram.handle}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
