import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Suryaansh Guleria | Full-Stack Developer",
  description:
    "Portfolio of Suryaansh Guleria — design-literate full-stack developer, aviation nerd, and photographer. Building products like Vishambrio, Connekt, and DhanTracker.",
  keywords: [
    "Suryaansh Guleria",
    "full stack developer",
    "Next.js",
    "React",
    "portfolio",
    "Vishambrio",
    "Connekt",
    "DhanTracker",
  ],
  openGraph: {
    title: "Suryaansh Guleria | Full-Stack Developer",
    description:
      "Design-literate developer, aviation nerd, photographer — solo-built, solo-deployed.",
    url: "https://suryaansh.dev",
    siteName: "suryaansh.dev",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
