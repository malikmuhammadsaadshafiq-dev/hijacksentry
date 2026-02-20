import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "HijackSentry | Real-Time Amazon Listing Protection",
  description: "Protect your Amazon listings from hijackers with real-time monitoring, automated legal responses, and buy box protection. Trusted by 7-figure FBA sellers.",
  keywords: "Amazon FBA, listing protection, buy box, hijacker detection, brand registry, seller tools",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        {children}
      </body>
    </html>
  );
}
