import type { Metadata } from "next";
import { IBM_Plex_Sans_Arabic, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Analytics } from "@vercel/analytics/next";

const ibmPlexArabic = IBM_Plex_Sans_Arabic({
  variable: "--font-ibm-plex",
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const sourceSans = Source_Sans_3({
  variable: "--font-source-sans",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ورشة أساسيات التصوير الفوتوغرافي | بيت المصور",
  description:
    "تعلم أساسيات التصوير الفوتوغرافي من الصفر مع تطبيق عملي واحتراف التحكم في الكاميرا والإضاءة في أكاديمية بيت المصور بجدة.",
  keywords:
    "دورة تصوير، أساسيات التصوير، تعلم التصوير، تصوير احترافي، بيت المصور",
  authors: [{ name: "BAYT ALMOSWER Academy" }],
  openGraph: {
    title: "ورشة أساسيات التصوير الفوتوغرافي | بيت المصور",
    description:
      "تعلم أساسيات التصوير الفوتوغرافي من الصفر مع تطبيق عملي واحتراف التحكم في الكاميرا والإضاءة في أكاديمية بيت المصور بجدة.",
    type: "website",
    locale: "ar_SA",
    siteName: "بيت المصور",
  },
  twitter: {
    card: "summary_large_image",
    title: "ورشة أساسيات التصوير الفوتوغرافي | بيت المصور",
    description:
      "تعلم أساسيات التصوير الفوتوغرافي من الصفر مع تطبيق عملي واحتراف التحكم في الكاميرا والإضاءة في أكاديمية بيت المصور بجدة.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body
        className={`${ibmPlexArabic.variable} ${sourceSans.variable} antialiased bg-background text-foreground font-sans`}
      >
        {children}
        <Toaster />
        <Analytics />
      </body>
    </html>
  );
}
