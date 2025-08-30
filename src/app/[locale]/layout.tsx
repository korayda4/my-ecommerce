import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "../globals.css";
import ClientProviders from "../ClientProviders";

import enMessages from "../i18n/en.json";
import trMessages from "../i18n/tr.json";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "E-Commerce",
  description: "Multi-language, SEO-friendly e-commerce built with Next.js",
  openGraph: { title: "E-Commerce", description: "Multi-language e-commerce", siteName: "E-Commerce", type: "website" },
  twitter: { card: "summary_large_image", title: "E-Commerce", description: "Multi-language e-commerce" },
};

export default function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  const locale = params?.locale ?? "tr";
  const messages = locale === "tr" ? trMessages : enMessages;

  return (
    <html lang={locale}>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ClientProviders locale={locale} messages={messages}>
          {children}
        </ClientProviders>
      </body>
    </html>
  );
}
