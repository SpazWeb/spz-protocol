import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import "@fontsource/anton/latin-400.css";
import "@fontsource/rajdhani/latin-700.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource-variable/inter";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Measurement } from "@/components/measurement";
import { description } from "@/lib/site";
import { images } from "@/assets/images";
import "./globals.css";
import "./chrome.css";
import "./sections.css";

export const metadata: Metadata = {
  title: "SPZ PROTOCOL | 21+ Cross-Platform Gaming Community",
  description,
  icons: { icon: { url: images.icon.src, type: "image/webp", sizes: "96x96" } },
};

export const viewport: Viewport = { themeColor: "#090a10", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="top">
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Measurement />
      </body>
    </html>
  );
}
