import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import FilmGrain from "@/components/FilmGrain";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Altimeter from "@/components/motion/Altimeter";
import { SITE } from "@/lib/content/site";
import { latestPublishedEpisode } from "@/lib/content/episodes";

const shareImage = latestPublishedEpisode?.thumb ?? "/og.png";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Inner Navigation",
    template: "%s · Inner Navigation",
  },
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Inner Navigation",
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: "website",
    images: [{ url: shareImage }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Inner Navigation",
    description: SITE.description,
    images: [shareImage],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={GeistSans.variable}>
      <body className="min-h-screen font-sans">
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <FilmGrain />
        <Altimeter />
        <Nav />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
