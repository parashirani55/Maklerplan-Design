import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Overpass } from "next/font/google";
import MouseTrackerWrapper from "@/components/MouseTracker";
import PageLoader from "@/components/PageLoader";
import SmoothScroll from "@/components/SmoothScroll"; // ✅ import here

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const overpass = Overpass({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maklerplan",
  description: "Redesigned Maklerplan website",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${overpass.className} antialiased relative overflow-x-hidden`}
      >
        <PageLoader />
        <MouseTrackerWrapper />
        <SmoothScroll /> {/* 👈 Add here — global smooth scrolling */}
        {children}
      </body>
    </html>
  );
}
