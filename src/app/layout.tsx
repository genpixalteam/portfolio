import type { Metadata } from "next";
import { Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SITE_URL, absoluteUrl } from "@/config/site";
import { company } from "@/data/company";
import { JsonLd } from "@/components/seo/JsonLd";
import { GoogleTagManager } from "@next/third-parties/google";
import { ChatWidgetLoader } from "@/components/chat/ChatWidgetLoader";

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() ?? "";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  verification: {
    google: "6XqpAX0XUJERdwVLBLM95AJirxGrmoAdA9B3JfLkzXw",
  },
  title: {
    default: `${company.name} — Software Engineering & Web Development Studio`,
    template: `%s | ${company.name}`,
  },
  description: company.heroDescription,
  openGraph: {
    title: `${company.name} — Software Engineering & Web Development Studio`,
    description: company.heroDescription,
    type: "website",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name} — Software Engineering & Web Development Studio`,
    description: company.heroDescription,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-surface text-ink">
        {GTM_ID ? <GoogleTagManager gtmId={GTM_ID} /> : null}
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            name: company.legalName,
            description: company.heroDescription,
            url: SITE_URL,
            logo: absoluteUrl("/brand/genpixel-mark.svg"),
            email: company.contact.email,
            telephone: company.contact.phones[0],
            areaServed: "Worldwide",
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
        <ChatWidgetLoader />
      </body>
    </html>
  );
}
