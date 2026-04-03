import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import { messages } from "@/messages";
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
  title: messages.metadata.title,
  description: messages.metadata.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#f6f8fa] text-[#24292f]">
        <div className="flex min-h-full flex-col">
          <header className="border-b border-[#d0d7de] bg-white">
            <div className="mx-auto flex w-full max-w-5xl items-center px-4 py-4 sm:px-6 lg:px-8">
              <Link
                href="/"
                className="text-lg font-semibold tracking-tight text-[#24292f] transition hover:text-[#0969da]"
              >
                {messages.common.appTitle}
              </Link>
            </div>
          </header>
          {children}
        </div>
      </body>
    </html>
  );
}
