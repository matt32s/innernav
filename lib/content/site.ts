export const SITE = {
  name: "Inner Navigation",
  url: "https://www.inner-nav.com",
  description:
    "An exploration of the inner world. Watch the Transmission Series, follow the personal podcast, and go deeper into shadow work, consciousness and lived transformation.",
};

export const SOCIALS = {
  youtube: { handle: "@Inner-Nav", url: "https://www.youtube.com/@Inner-Nav" },
  instagram: {
    handle: "@mateo.innernav",
    url: "https://www.instagram.com/mateo.innernav/",
  },
  tiktok: {
    handle: "@mateo.innernav",
    url: "https://www.tiktok.com/@mateo.innernav",
  },
};

export const NAV_LINKS = [
  { href: "/", label: "HOME" },
  { href: "/transmission", label: "TRANSMISSIONS" },
  { href: "/podcast", label: "PODCAST" },
  { href: "/community", label: "GO DEEPER" },
  { href: "/about", label: "ABOUT" },
] as const;

/* Pre-launch switch: false hides every price and purchase CTA sitewide and
   routes conversion to the email list. Flip to true to go live - no other
   edits required. */
export const OFFERINGS_LIVE: boolean = false;

/* Pricing and checkout live here so they are edited in one place. */
export const courseCheckoutUrl = "#checkout"; // placeholder until checkout exists
export const COURSE_PRICE = 47;
export const SESSION_PRICE = 150;

export const DISCLAIMER =
  "Inner Navigation provides educational content for personal development. This is not a substitute for professional therapy or medical advice. Each individual is responsible for their own process and decisions.";
