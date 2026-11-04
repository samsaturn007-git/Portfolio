import type { Metadata } from "next";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";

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
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
