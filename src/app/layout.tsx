import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

export const metadata: Metadata = {
  title: "Style IA Studio | Asesoría de Imagen y Peluquería con IA en Madrid",
  description:
    "Prueba tu nuevo look con nuestra demostración interactiva. Asesoría personalizada en coloración, balayage, mechas y cortes de pelo. Reserva por WhatsApp.",
  keywords: [
    "peluquería Madrid",
    "cambio de look",
    "coloración pelo",
    "balayage",
    "mechas pelo",
    "asesoría de imagen",
    "inteligencia artificial peluquería",
    "probador virtual pelo",
    "corte pelo mujer",
    "corte pelo hombre",
    "tratamientos capilares",
    "peluquería online",
    "reservar peluquería WhatsApp",
    "Style IA Studio",
  ],
  authors: [{ name: "Style IA Studio" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title:
      "Style IA Studio | Asesoría de Imagen y Peluquería con IA en Madrid",
    description:
      "Prueba tu nuevo look con nuestra demostración interactiva. Asesoría personalizada en coloración, balayage, mechas y cortes de pelo. Reserva por WhatsApp.",
    type: "website",
    locale: "es_ES",
    siteName: "Style IA Studio",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Style IA Studio | Asesoría de Imagen y Peluquería con IA en Madrid",
    description:
      "Prueba tu nuevo look con nuestra demostración interactiva. Asesoría personalizada en coloración, balayage, mechas y cortes de pelo. Reserva por WhatsApp.",
  },
  alternates: {
    canonical: "https://styleiastudio.com",
  },
  robots: {
    index: true,
    follow: true,
  },
};

const schemaData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://styleiastudio.com",
  name: "Style IA Studio",
  description:
    "Peluquería con asesoría de imagen e inteligencia artificial en Madrid. Prueba tu nuevo look con nuestra demostración interactiva antes de reservar tu cita.",
  url: "https://styleiastudio.com",
  telephone: "+34600000000",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Calle Principal 42",
    addressLocality: "Madrid",
    addressCountry: "ES",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 40.4168,
    longitude: -3.7038,
  },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: [
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ],
    opens: "09:00",
    closes: "20:00",
  },
  priceRange: "€€",
  image: "https://styleiastudio.com/logo.svg",
  sameAs: ["https://instagram.com/styleiastudio"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
