import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { SITE } from "@/lib/data";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://lumieremedspa.com"),
  title: {
    default: `${SITE.name} — Luxury Medical Spa in Scottsdale, AZ`,
    template: `%s — ${SITE.name}`,
  },
  description:
    "Physician-led aesthetic treatments in Scottsdale, Arizona. Botox, dermal fillers, HydraFacial, laser hair removal, microneedling, and chemical peels in a calm, luxurious studio.",
  keywords: [
    "med spa Scottsdale",
    "Botox Scottsdale",
    "dermal fillers Arizona",
    "HydraFacial",
    "laser hair removal",
    "microneedling",
    "chemical peels",
  ],
  authors: [{ name: SITE.name }],
  openGraph: {
    title: `${SITE.name} — Luxury Medical Spa in Scottsdale, AZ`,
    description:
      "Refined aesthetic treatments in a calm, luxurious Scottsdale studio.",
    type: "website",
    locale: "en_US",
    siteName: SITE.name,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Luxury Medical Spa`,
    description:
      "Refined aesthetic treatments in a calm, luxurious Scottsdale studio.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf8f3" },
    { media: "(prefers-color-scheme: dark)", color: "#17140f" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning className={`${cormorant.variable} ${inter.variable}`}>
      <body className="font-sans antialiased overflow-x-hidden">
        <Providers>
          <Navbar />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
