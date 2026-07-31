import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "LuxeDental | Premium Dental Clinic - Crafting Perfect Smiles",
  description: "Experience world-class dental care at LuxeDental. Our award-winning specialists use cutting-edge technology to craft your perfect smile. Book your appointment today.",
  keywords: ["dental clinic", "dentist", "cosmetic dentistry", "dental implants", "teeth whitening", "orthodontics", "premium dental care"],
  authors: [{ name: "LuxeDental" }],
  openGraph: {
    title: "LuxeDental | Premium Dental Clinic - Crafting Perfect Smiles",
    description: "Experience world-class dental care with advanced technology and experienced specialists.",
    type: "website",
    locale: "en_US",
    siteName: "LuxeDental",
  },
  twitter: {
    card: "summary_large_image",
    title: "LuxeDental | Premium Dental Clinic",
    description: "Crafting Perfect Smiles With Modern Dentistry",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Dentist",
              name: "LuxeDental",
              description: "Premium dental clinic offering comprehensive dental services with advanced technology.",
              url: "https://luxedental.com",
              telephone: "+1-555-DENTAL-1",
              address: {
                "@type": "PostalAddress",
                streetAddress: "123 Luxury Dental Boulevard",
                addressLocality: "Beverly Hills",
                addressRegion: "CA",
                postalCode: "90210",
                addressCountry: "US",
              },
              openingHoursSpecification: [
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
                  opens: "09:00",
                  closes: "20:00",
                },
                {
                  "@type": "OpeningHoursSpecification",
                  dayOfWeek: "Saturday",
                  opens: "10:00",
                  closes: "16:00",
                },
              ],
            }),
          }}
        />
      </head>
      <body className="font-body bg-white text-dark antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
