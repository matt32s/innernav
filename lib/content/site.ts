export const SITE = {
  name: "Inner Navigation",
  url: "https://www.inner-nav.com",
  description:
    "Personal stories about the patterns we repeat. Watch Mateo’s Transmission Series, try a private reflection, and continue the conversation.",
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
  { href: "/", label: "Start here" },
  { href: "/transmission", label: "Watch" },
  { href: "/about", label: "About" },
  { href: "/community", label: "Stay connected" },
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
