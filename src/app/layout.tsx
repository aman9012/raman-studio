import type { Metadata, Viewport } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import { site } from "@/lib/site";
import StructuredData from "@/components/seo/StructuredData";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),

  // %s lets any page.tsx set its own title via `title: "..."` in its own
  // metadata export, and it'll render as "That Title | Raman Studio".
  title: {
    default: `${site.name} | ${site.description}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: site.keywords,

  authors: [{ name: site.name }],
  creator: site.name,

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    siteName: site.name,
    title: `${site.name} | ${site.description}`,
    description: site.description,
    // TODO: add a real 1200x630 image at public/images/og-image.jpg —
    // this is what shows up when your link is shared on WhatsApp/Instagram/FB.
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: site.name,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.description}`,
    description: site.description,
    images: ["/images/og-image.jpg"],
  },

  icons: {
    // TODO: drop these files into /public — see the favicon note below.
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F8F6F2",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${cormorant.variable}`}
      >
        <StructuredData />
        {children}
      </body>
    </html>
  );
}