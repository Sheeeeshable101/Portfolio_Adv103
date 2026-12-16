import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { portfolioData } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const pageTitle = [portfolioData.personal.fullName, portfolioData.personal.role]
  .filter(Boolean)
  .join(" — ") || portfolioData.personal.brandMark;

const pageDescription =
  portfolioData.personal.subheadline ||
  "BSIT Portfolio & Davao Educational Tour archive featuring Jairosoft Inc. and PLDT VITRO Inc.";

export const metadata: Metadata = {
  metadataBase: new URL(portfolioData.siteUrl),
  title: {
    default: pageTitle,
    template: `%s | ${portfolioData.personal.brandMark}`,
  },
  description: pageDescription,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: portfolioData.siteUrl,
    title: pageTitle,
    description: pageDescription,
    siteName: portfolioData.personal.brandMark,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f4f6fb" },
    { media: "(prefers-color-scheme: dark)", color: "#06080f" },
  ],
};

// Defaults to rich Midnight Tech Dark on first visit, while respecting saved Light/Dark preference
const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('portfolio-theme');
    if (saved === 'light') {
      document.documentElement.classList.remove('dark');
    } else {
      document.documentElement.classList.add('dark');
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-screen bg-[#f4f6fb] text-slate-950 antialiased dark:bg-[#06080f] dark:text-slate-100">
        {children}
      </body>
    </html>
  );
}
