import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { visualPresetRootProps } from "@atlasfront/core/lib/visual-presets";
import { buildRootMetadata } from "@/lib/metadata";
import "@/styles/globals.css";
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = buildRootMetadata();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full`}
      {...visualPresetRootProps("daymarkProductMarketing")}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground antialiased">
        {children}
      </body>
    </html>
  );
}
