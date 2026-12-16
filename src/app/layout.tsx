
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/theme-provider";
import { PortfolioIntro } from "@/components/site/portfolio-intro";
import "./globals.css";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shubham Shukla",
  url: "https://shubham-shukla.dev",
  jobTitle: "AI & ML Engineer and Full Stack Developer",
  sameAs: [
    "https://www.linkedin.com/in/shubham-shukla-65714231b/",
    "https://github.com/gpshubham2805",
  ],
};

export const metadata: Metadata = {
  title: {
    default: "Shubham Shukla | AI & ML Engineer & Full Stack Developer",
    template: "%s | Shubham Shukla",
  },
  description:
    "Portfolio of Shubham Shukla, showcasing AI & ML engineering, software development, and modern digital product experiences.",
  keywords: [
    "Shubham Shukla",
    "AI & ML Engineer",
    "Full Stack Developer",
    "Software Developer",
    "Portfolio",
  ],
  authors: [{ name: "Shubham Shukla" }],
  creator: "Shubham Shukla",
  metadataBase: new URL("https://shubham-shukla.dev"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Shubham Shukla | AI Engineer & Full Stack Developer",
    description:
      "Portfolio showcasing AI engineering, software development, and full stack product work.",
    url: "/",
    siteName: "Shubham Shukla Portfolio",
    images: [
      {
        url: "/og-image.svg",
        width: 1200,
        height: 630,
        alt: "Shubham Shukla portfolio preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shubham Shukla | AI Engineer & Full Stack Developer",
    description:
      "Portfolio showcasing AI engineering and modern software development.",
    images: ["/og-image.svg"],
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="h-full antialiased"
      style={
        {
          "--font-manrope": "Arial, Helvetica, sans-serif",
          "--font-ibm-plex-mono": "'Courier New', monospace",
        } as React.CSSProperties
      }
    >
      <body className="min-h-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personSchema).replace(/</g, "\\u003c"),
          }}
        />
        <ThemeProvider>
          <PortfolioIntro>{children}</PortfolioIntro>
        </ThemeProvider>
      </body>
    </html>
  );
}
