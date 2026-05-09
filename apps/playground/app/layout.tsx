import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Liquid Design System — Playground",
  description: "Next.js 15 verification app for @liquid/ui components.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
