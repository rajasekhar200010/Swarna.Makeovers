import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ScrollProgress } from "@/components/scroll-progress";
import { FloatingWhatsApp } from "@/components/floating-whatsapp";
import { LuxuryLoader } from "@/components/luxury-loader";
import { BookingAssistant } from "@/components/booking-assistant";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"]
});

const body = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700", "800"]
});

export const metadata: Metadata = {
  title: "Luxury Bridal Makeup Artist | Wedding & Party Makeup",
  description:
    "Professional bridal makeup artist offering luxury wedding, party, and fashion makeup services. Book appointments via WhatsApp and Instagram.",
  keywords: [
    "Bridal Makeup Artist",
    "Wedding Makeup Artist",
    "Professional Makeup Artist",
    "Bridal Makeup Near Me",
    "Party Makeup Artist"
  ],
  openGraph: {
    title: "Luxury Bridal Makeup Artist Portfolio",
    description:
      "Luxury makeup services for weddings, events, and photoshoots. Explore portfolio and book instantly.",
    type: "website",
    url: "https://luxury-mua-portfolio.example.com"
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxury Bridal Makeup Artist Portfolio",
    description:
      "Luxury makeup services for weddings, events, and photoshoots."
  }
};

const businessSchema = {
  "@context": "https://schema.org",
  "@type": "BeautySalon",
  name: "Swarna Makeovers",
  description:
    "Luxury bridal and event makeup artist specializing in bridal, party, and fashion makeup.",
  areaServed: "India",
  telephone: "+91-98765-43210",
  email: "hello@luxaura.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressCountry: "IN"
  },
  sameAs: [
    "https://instagram.com/luxaura.makeup",
    "https://wa.me/919618563638"
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "500"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable}`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <LuxuryLoader />
          <ScrollProgress />
          {children}
          <FloatingWhatsApp />
          <BookingAssistant />
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
      </body>
    </html>
  );
}
