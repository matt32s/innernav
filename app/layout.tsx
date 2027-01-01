import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import "./globals.css";
import FilmGrain from "@/components/FilmGrain";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Altimeter from "@/components/motion/Altimeter";
import { SITE } from "@/lib/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...pageMetadata({
    title: SITE.name,
    description: SITE.description,
    path: "/",
  }),
  metadataBase: new URL(SITE.url),
  title: {
    default: "Inner Navigation",
    template: "%s · Inner Navigation",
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
