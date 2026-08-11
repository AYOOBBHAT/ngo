import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { org, seo } from "@/content/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const fraunces = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(seo.url),
  title: {
    default: seo.title,
    template: `%s | ${org.shortName}`,
  },
  description: seo.description,
  applicationName: org.name,
  keywords: [
    "Syeda Memorial Charitable Health Foundation",
    "Kupwara",
    "Jammu and Kashmir",
    "charitable trust",
    "healthcare",
    "NGO",
    "community service",
  ],
  authors: [{ name: org.name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: seo.url,
    siteName: org.name,
    title: seo.title,
    description: seo.description,
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: org.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: seo.title,
    description: seo.description,
    images: ["/og.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    apple: [{ url: "/favicon.svg" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f3ee",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans text-foreground bg-background">
        {children}
      </body>
    </html>
  );
}
