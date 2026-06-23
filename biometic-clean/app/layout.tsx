import type React from "react"
import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

// Vazirmatn — self-hosted variable font (no Google Fonts dependency,
// which is important for reliable loading inside Iran).
const vazirmatn = localFont({
  src: "./fonts/Vazirmatn[wght].woff2",
  variable: "--font-vazirmatn",
  weight: "300 900",
  display: "swap",
})

const SITE_URL = "https://biometic.ir"

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "بیومتیک | سامانه‌های احراز هویت و امنیت بیومتریک",
    template: "%s | بیومتیک",
  },
  description:
    "بیومتیک، ارائه‌دهنده سامانه‌های هوشمند احراز هویت بیومتریک شامل تشخیص چهره، اثر انگشت و کنترل تردد برای سازمان‌ها و کسب‌وکارهای ایرانی. امنیت دقیق، سریع و قابل اعتماد.",
  keywords: [
    "احراز هویت بیومتریک",
    "تشخیص چهره",
    "اثر انگشت",
    "کنترل تردد",
    "امنیت سازمانی",
    "سامانه حضور و غیاب",
    "بیومتیک",
    "هوش مصنوعی امنیتی",
  ],
  authors: [{ name: "بیومتیک" }],
  creator: "بیومتیک",
  publisher: "بیومتیک",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: SITE_URL,
    siteName: "بیومتیک",
    title: "بیومتیک | سامانه‌های احراز هویت و امنیت بیومتریک",
    description:
      "سامانه‌های هوشمند تشخیص چهره، اثر انگشت و کنترل تردد برای سازمان‌های ایرانی. امنیت دقیق و قابل اعتماد.",
  },
  twitter: {
    card: "summary_large_image",
    title: "بیومتیک | احراز هویت و امنیت بیومتریک",
    description:
      "سامانه‌های هوشمند تشخیص چهره، اثر انگشت و کنترل تردد برای سازمان‌های ایرانی.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  themeColor: "#0e1726",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={`${vazirmatn.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
