import type { Metadata } from "next";
import { Inter, IBM_Plex_Mono, DM_Serif_Display } from "next/font/google";
import "./globals.css";

const body = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const mono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: "400",
});

const editorial = DM_Serif_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const title = "Abror Asralov - Software Engineer";
const description =
  "Portfolio of Abror Asralov, a software engineer. Projects include web applications, engineering tools, and games.";
export const metadata: Metadata = {
  metadataBase: new URL("https://asralov.vercel.app"),
  title,
  description,
  alternates: { canonical: "/" },
  authors: [{ name: "Abror Asralov" }],
  openGraph: {
    title,
    description,
    url: "/",
    siteName: title,
    type: "website",
    locale: "en_US",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/opengraph-image"],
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
      className={`${body.variable} ${mono.variable} ${editorial.variable}`}
    >
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
