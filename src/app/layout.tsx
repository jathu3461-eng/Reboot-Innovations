import type { Metadata, Viewport } from "next";
import "./globals.css";
import { FloatingNavbar } from "@/components/layout/FloatingNavbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppWidget } from "@/components/layout/WhatsAppWidget";
import { CursorSpotlight } from "@/components/ui/CursorSpotlight";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { SITE_CONFIG } from "@/lib/utils";

export const viewport: Viewport = {
  themeColor: "#030712",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://reboot-innovations.vercel.app"),
  title: {
    default: "REBOOT INNOVATIONS (PVT) LTD | We Reboot The Future",
    template: "%s | REBOOT INNOVATIONS (PVT) LTD",
  },
  description: SITE_CONFIG.description,
  keywords: [
    "REBOOT INNOVATIONS",
    "REBOOT INNOVATIONS (PVT) LTD",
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
    title: "REBOOT INNOVATIONS (PVT) LTD | We Reboot The Future",
    description: SITE_CONFIG.description,
    type: "website",
    images: [
      {
        url: "/brand/reboot-logo.jpg",
        width: 1024,
        height: 1024,
        alt: "REBOOT INNOVATIONS (PVT) LTD Logo",
      },
    ],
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
    address: SITE_CONFIG.location,
    sameAs: [
      SITE_CONFIG.socials.instagram,
      SITE_CONFIG.socials.facebook,
      SITE_CONFIG.socials.linkedin,
    ],
    logo: "/brand/reboot-logo.jpg",
  };

  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var p=new URLSearchParams(window.location.search).get("theme");var t=(p==="light"||p==="dark")?p:localStorage.getItem("reboot-theme");if(t==="light"){document.documentElement.classList.remove("dark");document.documentElement.classList.add("light");document.documentElement.dataset.theme="light";}}catch(e){}})();`,
          }}
        />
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
      <body className="min-h-screen flex flex-col bg-[#030712] text-slate-100 selection:bg-cyan-400 selection:text-[#020617]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-cyan-400 focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#020617]"
        >
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <ThemeProvider>
          <CursorSpotlight />
          <FloatingNavbar />
          <main id="main-content" className="flex-1">
            <SmoothScrollProvider>{children}</SmoothScrollProvider>
          </main>
          <Footer />
          <WhatsAppWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
