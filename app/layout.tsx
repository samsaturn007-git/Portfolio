import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource-variable/archivo";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/caveat/400.css";
import { ThemeProvider } from "next-themes";
import { SoundProvider } from "@/context/SoundContext";
import { Background } from "@/components/home/PlasmaBackground";
import { Navbar } from "@/components/common/Navbar";
import { NavigationProgress } from "@/components/common/NavigationProgress";
import { AnalyticsPill } from "@/components/analytics/AnalyticsPill";
import { Quote } from "@/components/common/Quote";
import SwarmTrigger from "@/components/common/SwarmTrigger";
import { CursorPulse } from "@/components/common/CursorPulse";
import { FlowerRails } from "@/components/common/FlowerRails";
import { Footer } from "@/components/common/Footer";
import { OnekoCat } from "@/components/common/OnekoCat";
import "./globals.css";
import "./prototypes.css";

const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const metadataOrigin = productionHost
  ? `https://${productionHost}`
  : `http://localhost:${process.env.PORT || 3000}`;

export const metadata: Metadata = {
  metadataBase: new URL(metadataOrigin),
  title: {
    default: "Samuel Dsouza — Full-stack developer",
    template: "%s · Samuel Dsouza",
  },
  description:
    "Samuel Dsouza is a Mumbai-based full-stack developer building thoughtful interfaces, mobile apps, and data-rich products.",
  twitter: { card: "summary_large_image" },
  openGraph: {
    type: "website",
    siteName: "Samuel Dsouza",
    title: "Samuel Dsouza — Full-stack developer",
    description:
      "Selected work in fintech, civic mobile UX, and urban analytics.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html suppressHydrationWarning lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <ThemeProvider attribute="class">
          <SoundProvider>
            <Background className="site-plasma" speed="medium" aria-hidden="true" />
            <div aria-hidden="true" className="drafting-grid"><i /></div>
            <FlowerRails />
            <CursorPulse />
            <NavigationProgress />
            <OnekoCat />
            <Navbar />
            {children}
            <SwarmTrigger />
            <AnalyticsPill />
            <Quote />
            <Footer />
          </SoundProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
