import type { Metadata } from "next";
import { SITE } from "@/lib/content/site";

type ShareImage = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
};

// Unchanged exploration workspace capture; episode pages retain their own art.
const siteShareImage: ShareImage = {
  url: "/site-share-deck.png",
  alt: "Inner Navigation. The direction is inward. A 3D navigation instrument alongside the Transmission collection.",
  width: 1200,
  height: 630,
};

export function pageMetadata({
  title,
  description,
  path,
  image = siteShareImage,
}: {
  title: string;
  description: string;
  path: string;
  image?: ShareImage;
}): Metadata {
  const url = new URL(path, SITE.url).toString();
  const shareImage = { ...image, url: new URL(image.url, SITE.url).toString() };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE.name,
      title,
      description,
      url,
      images: [shareImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [shareImage],
    },
  };
}
