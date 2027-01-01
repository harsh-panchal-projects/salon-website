import type { Metadata } from "next";

// Edit this object to change the site's SEO and link preview.
export const seo = {
  siteUrl: "https://www.thelookcircle.com",
  title: "The Look Circle-Salon & Beauty Business Platform in India",
  description:
    "The Look Circle is building a platform for salons, barber shops, beauty parlours, nail and tattoo studios in India, connecting appointments, teams and customers.",
  index: true,
  follow: true,
  shareImage: {
    url: "/tlc/share-preview.png",
    width: 1734,
    height: 907,
    alt: "The Look Circle salon management platform preview",
  },
} as const;

export const siteMetadata: Metadata = {
  metadataBase: new URL(seo.siteUrl),
  title: seo.title,
  description: seo.description,
  alternates: { canonical: "/" },
  robots: { index: seo.index, follow: seo.follow },
  openGraph: {
    title: seo.title,
    description: seo.description,
    url: "/",
    siteName: "The Look Circle",
    type: "website",
    images: [seo.shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [seo.shareImage.url],
  },
  icons: { icon: "/tlc/app-icon.png", apple: "/tlc/app-icon.png" },
};
