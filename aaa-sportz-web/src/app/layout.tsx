import type { Metadata, Viewport } from "next";
import { Anton, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { SmoothScroll } from "@/components/SmoothScroll";
import { LightboxProvider } from "@/components/Lightbox";
import { HideOnAdmin } from "@/components/HideOnAdmin";

const display = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display", display: "swap" });
const body = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "AAA Sportz — We create the energy behind every sporting moment",
    template: "%s · AAA Sportz",
  },
  description:
    "Since 2009, AAA Sportz has built, branded and run India's biggest sporting events — Tata Mumbai Marathon, India Open Badminton, IPL Fan Parks, Khelo India, ISL and more.",
  icons: { icon: "/brand/aaa-logo.png" },
  openGraph: {
    type: "website",
    siteName: "AAA Sportz",
    images: ["/videos/showreel/poster.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#060607",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body>
        <LightboxProvider>
          <HideOnAdmin>
            <SmoothScroll />
            <SiteHeader />
          </HideOnAdmin>
          <main>{children}</main>
          <HideOnAdmin>
            <SiteFooter />
          </HideOnAdmin>
        </LightboxProvider>
      </body>
    </html>
  );
}
