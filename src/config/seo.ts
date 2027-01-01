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
    url: "/tlc/share-preview-v3.jpg",
    width: 1200,
    height: 630,
    type: "image/jpeg",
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
    images: [
      {
        ...seo.shareImage,
        secureUrl: new URL(seo.shareImage.url, seo.siteUrl).toString(),
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: [seo.shareImage.url],
  },
  icons: { icon: "/tlc/app-icon.png", apple: "/tlc/app-icon.png" },
};
