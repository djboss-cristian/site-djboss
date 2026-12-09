import type { Metadata } from "next";
import { SITE } from "./constants";

export function buildMetadata(title?: string, description?: string): Metadata {
  return {
    title: title ? `${title} | ${SITE.name}` : SITE.name,
    description: description || SITE.description,
    metadataBase: new URL(SITE.url),
    openGraph: {
      siteName: SITE.name,
      title: title || SITE.name,
      description: description || SITE.description,
      type: "website",
      url: SITE.url,
      images: [{ url: "/og.jpg", width: 1200, height: 630, alt: SITE.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: title || SITE.name,
      description: description || SITE.description,
      images: ["/og.jpg"],
    },
  } as Metadata;
}
