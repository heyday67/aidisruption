import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Disruption Risk Analyzer",
  description:
    "Evaluate how vulnerable a public company is to disruption from generative AI. A Christensen-grounded analytical framework. Columbia Business School Tech Strategy prototype.",
};

const DISCLAIMER =
  "Educational prototype for Columbia Business School Technology Strategy (Spring 2026). Not investment advice. AI-generated analysis may contain errors.";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-fg">
        <header className="border-b border-grid px-4 sm:px-8 py-3 flex items-center justify-between font-mono text-xs uppercase tracking-widest">
          <Link href="/" className="text-accent terminal-glow no-underline hover:no-underline">
            AI-DISRUPTION-RISK<span className="text-fg-faint">::</span>v0.1
          </Link>
          <nav className="flex gap-4 sm:gap-6 text-fg-dim">
            <Link href="/" className="hover:text-accent no-underline hover:no-underline">terminal</Link>
            <Link href="/about" className="hover:text-accent no-underline hover:no-underline">methodology</Link>
          </nav>
        </header>
        <main className="flex-1 flex flex-col">{children}</main>
        <footer className="border-t border-grid px-4 sm:px-8 py-4 text-[11px] leading-relaxed text-fg-faint font-mono">
          <div className="max-w-5xl mx-auto">{DISCLAIMER}</div>
        </footer>
      </body>
    </html>
  );
}
