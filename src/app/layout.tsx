import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";
import { FloatingNavbar } from "@/components/layout/FloatingNavbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollProgressBar } from "@/components/layout/ScrollProgressBar";
import { WhatsAppWidget } from "@/components/layout/WhatsAppWidget";
import { SITE_CONFIG } from "@/lib/utils";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#071222",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.url),
  title: {
    default: "REBOOT INNOVATIONS | Websites, POS, Android Apps, ERP & Digital Marketing",
    template: "%s | REBOOT INNOVATIONS",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "REBOOT INNOVATIONS",
    "Website Design and Development",
    "Digital Marketing",
    "POS Systems",
    "Android Mobile App Development",
    "Custom Software Development",
    "UI UX Design",
    "Business Automation",
    "ERP Solutions",
    "E-commerce Development",
    "IT Consulting",
    "Software Company Sri Lanka",
  ],
  icons: {
    icon: "/brand/reboot-logo.jpg",
    apple: "/brand/reboot-logo.jpg",
  },
  openGraph: {
    title: "REBOOT INNOVATIONS | Next-Gen Digital Engineering",
    description: SITE_CONFIG.description,
    url: SITE_CONFIG.url,
    siteName: SITE_CONFIG.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "REBOOT INNOVATIONS | Websites, POS, Android Apps & ERP",
    description: SITE_CONFIG.description,
  },
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: SITE_CONFIG.name,
    url: SITE_CONFIG.url,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    logo: `${SITE_CONFIG.url}/brand/reboot-logo.jpg`,
    image: `${SITE_CONFIG.url}/opengraph-image`,
    areaServed: ["Sri Lanka", "Worldwide"],
    sameAs: SITE_CONFIG.socials.map((s) => s.href),
  };

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#071222] text-[#142E50] selection:bg-[#70C900] selection:text-[#071222]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ScrollProgressBar />
        <FloatingNavbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
