import type { Metadata, Viewport } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import { SiteShell } from "@/components/SiteShell";

const sora = Sora({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sora",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Sudhanva — The Developer City | Network & AI Security Engineer",
    template: "%s | Sudhanva Patil",
  },
  description:
    "Interactive 3D Developer City portfolio of Sudhanva Patil — Network & AI Security Engineer and M.Tech. Computer Network Engineering postgraduate at R V College of Engineering, Bengaluru.",
  keywords: [
    "Sudhanva Patil",
    "Network & AI Security Engineer",
    "Network Engineering",
    "Network Security",
    "AI Security",
    "M.Tech Computer Network Engineering",
    "R V College of Engineering",
    "FastAPI",
    "Python",
    "eBPF",
    "Three.js",
  ],
  authors: [{ name: "Sudhanva Patil" }],
  openGraph: {
    title: "Sudhanva — The Developer City | Network & AI Security Engineer",
    description:
      "Network Engineering postgraduate building secure, intelligent, and scalable systems at the intersection of networking, cybersecurity, and AI.",
    type: "website",
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a0f1d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={sora.variable} suppressHydrationWarning>
      <body
        style={{
          background: "var(--bg-primary)",
          color: "var(--text-primary)",
          fontFamily: "var(--font-sora), system-ui, sans-serif",
          minHeight: "100vh",
          overflowX: "hidden",
        }}
      >
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
