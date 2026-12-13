import type { Metadata, Viewport } from "next";
import "./globals.css";
import { FloatingNavbar } from "@/components/layout/FloatingNavbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppWidget } from "@/components/layout/WhatsAppWidget";
import { SITE_CONFIG } from "@/lib/utils";

export const viewport: Viewport = {
  themeColor: "#071222",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://rebootinnovations.com"),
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
  ],
  icons: {
    icon: "/brand/reboot-logo.jpg",
    apple: "/brand/reboot-logo.jpg",
  },
  openGraph: {
    title: "REBOOT INNOVATIONS | Futuristic Digital Engineering",
    description: SITE_CONFIG.description,
    type: "website",
    images: [{ url: "/brand/reboot-logo.jpg", width: 1024, height: 1024, alt: "REBOOT INNOVATIONS Logo" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    description: SITE_CONFIG.description,
    email: SITE_CONFIG.email,
    telephone: SITE_CONFIG.phone,
    logo: "/brand/reboot-logo.jpg",
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#071222] text-[#142E50] selection:bg-[#70C900] selection:text-[#071222]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <FloatingNavbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
