import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteUrl } from "./_lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "takpark — Park yeri eşleştirme",
    template: "%s",
  },
  description:
    "Park yerinden ayrılan sürücüleri, park yeri arayan sürücülerle saniyeler içinde eşleştirir.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "takpark",
    statusBarStyle: "default",
  },
  openGraph: {
    type: "website",
    siteName: "takpark",
    title: "takpark — Park yeri eşleştirme",
    description:
      "Park yerinden ayrılan sürücüleri, park yeri arayan sürücülerle saniyeler içinde eşleştirir.",
    images: [
      {
        url: "/icon-512.png",
        width: 512,
        height: 512,
        alt: "takpark",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "takpark — Park yeri eşleştirme",
    description:
      "Park yerinden ayrılan sürücüleri, park yeri arayan sürücülerle saniyeler içinde eşleştirir.",
    images: ["/icon-512.png"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="tr"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
