import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Muhammad Talha Tahir | React Native Developer",
  description: "Portfolio of Muhammad Talha Tahir, a Senior React Native Developer specializing in Fintech, AI, and Cross-Platform Mobile Apps.",
  keywords: ["React Native", "Mobile Developer", "Fintech", "AI", "Cross-Platform", "Muhammad Talha Tahir"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased selection:bg-primary/30 selection:text-primary`}>
        {children}
      </body>
    </html>
  );
}
