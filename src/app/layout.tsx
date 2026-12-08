import type { Metadata } from "next";
import { Dela_Gothic_One, Space_Mono } from "next/font/google";
import "./globals.css";

const display = Dela_Gothic_One({
  variable: "--font-dela",
  weight: "400",
  subsets: ["latin"],
});

const mono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ambady A | Full Stack Developer",
  description: "Portfolio of Ambady A, a Full Stack Developer specializing in Python, Django, FastAPI, Next.js, and DevOps.",
  icons: {
    icon: "/favicon-red.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className={`${display.variable} ${mono.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
