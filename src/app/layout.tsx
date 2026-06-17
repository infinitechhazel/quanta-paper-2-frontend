import type React from "react"
import type { Metadata } from "next"
import ClientLayout from "./ClientLayout"
import ServiceWorkerProvider from "@/components/ServiceWorkerProvider"
import "./globals.css"

export const metadata: Metadata = {
  metadataBase: new URL("https://quantapaper.com"),

  title: {
    default: "Quanta Paper Corporation",
    template: "%s | Quanta Paper Corporation",
  },

  description:
    "Quanta Paper Corporation is a Philippine manufacturer of tissue and paper products committed to quality, sustainability, and innovation.",

  keywords: [
    "Quanta Paper",
    "paper manufacturer Philippines",
    "tissue manufacturer Philippines",
    "toilet tissue supplier",
    "paper products Philippines",
    "facial tissue manufacturer",
    "paper mill Philippines",
    "sustainable paper products",
    "commercial tissue supplier",
    "industrial paper products",
  ],

  authors: [{ name: "Quanta Paper Corporation" }],
  creator: "Quanta Paper Corporation",
  publisher: "Quanta Paper Corporation",

  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "https://quantapaper.com",
    siteName: "Quanta Paper Corporation",
    title: "Quanta Paper Corporation",
    description:
      "Quality paper products manufactured in the Philippines with a commitment to sustainability and innovation.",
    images: [
      {
        url: "https://quantapaper.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Quanta Paper Corporation",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Quanta Paper Corporation",
    description:
      "Philippine manufacturer of quality tissue and paper products.",
    images: ["https://quantapaper.com/og-image.jpg"],
  },
}

export const viewport = {
  themeColor: "#062c22",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  viewportFit: "cover",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  // Business Schema - Dental & Aesthetic Clinic
  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": "https://quanta.com/#clinic",
    name: "MDS Dental & Aesthetic Clinic",
    image: [
      "https://quanta.com/clinic-exterior.jpg",
      "https://quanta.com/clinic-interior.jpg",
      "https://quanta.com/dental-services.jpg",
    ],
    description:
      "Premium dental and aesthetic clinic in Batangas, Philippines. Offering general dentistry, cosmetic dentistry, orthodontics, dental implants, and a full range of aesthetic skin treatments in a modern, comfortable environment.",
    medicalSpecialty: [
      "Dentistry",
      "Cosmetic Dentistry",
      "Orthodontics",
      "Aesthetic Medicine",
      "Dermatology",
    ],
    priceRange: "₱₱-₱₱₱",
    currenciesAccepted: "PHP",
    paymentAccepted: "Cash, Credit Card, Debit Card, GCash, Maya, PhilHealth",

    telephone: "+63-XX-XXX-XXXX", // Replace with actual phone
    email: "appointments@quanta.com",
    url: "https://quanta.com",

    hasMap: "https://maps.google.com/?q=MDS+Dental+Aesthetic+Clinic+Batangas",
    acceptsReservations: true,

    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "09:00",
        closes: "18:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "09:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Sunday"],
        opens: "10:00",
        closes: "15:00",
      },
    ],

    address: {
      "@type": "PostalAddress",
      streetAddress: "Your Street Address", // Replace with actual address
      addressLocality: "Batangas City",
      addressRegion: "Batangas",
      postalCode: "4200",
      addressCountry: "PH",
    },

    geo: {
      "@type": "GeoCoordinates",
      latitude: "13.7565", // Batangas City approximate — replace with exact
      longitude: "121.0583",
    },

    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "214",
      bestRating: "5",
      worstRating: "1",
    },

    amenityFeature: [
      {
        "@type": "LocationFeatureSpecification",
        name: "Free Wi-Fi",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Air Conditioned",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Wheelchair Accessible",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Parking Available",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Child-Friendly",
        value: true,
      },
      {
        "@type": "LocationFeatureSpecification",
        name: "Online Booking",
        value: true,
      },
    ],

    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://quanta.com/appointments",
        actionPlatform: [
          "http://schema.org/DesktopWebPlatform",
          "http://schema.org/MobileWebPlatform",
        ],
      },
      result: {
        "@type": "Reservation",
        name: "Dental or Aesthetic Appointment",
      },
    },
  }

  // Organization Schema
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalOrganization",
    "@id": "https://quanta.com/#organization",
    name: "MDS Dental & Aesthetic Clinic",
    url: "https://quanta.com",
    logo: "https://quanta.com/logo.png",
    image: "https://quanta.com/og-image.jpg",
    description:
      "Premium dental and aesthetic clinic serving Batangas, Philippines with expert dental care and advanced aesthetic treatments.",
    email: "info@quanta.com",
    telephone: "+63-XX-XXX-XXXX",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Your Street Address", // Replace with actual address
      addressLocality: "Batangas City",
      addressRegion: "Batangas",
      postalCode: "4200",
      addressCountry: "PH",
    },
    sameAs: [
      "https://www.facebook.com/quanta",
      "https://www.instagram.com/quanta",
      "https://twitter.com/quanta",
    ],
    foundingDate: "2020",
    numberOfEmployees: {
      "@type": "QuantitativeValue",
      value: "10-25",
    },
  }

  // WebSite Schema
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://quanta.com/#website",
    url: "https://quanta.com",
    name: "MDS Dental & Aesthetic Clinic - Batangas, Philippines",
    description:
      "Premium dental and aesthetic clinic in Batangas offering comprehensive dental care and skin aesthetic treatments.",
    publisher: {
      "@id": "https://quanta.com/#organization",
    },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: "https://quanta.com/search?q={search_term_string}",
      },
      "query-input": "required name=search_term_string",
    },
    inLanguage: "en-PH",
  }

  // Breadcrumb Schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://quanta.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Dental Services",
        item: "https://quanta.com/dental-services",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Aesthetic Services",
        item: "https://quanta.com/aesthetic-services",
      },
      {
        "@type": "ListItem",
        position: 4,
        name: "Book an Appointment",
        item: "https://quanta.com/appointments",
      },
    ],
  }

  // FAQ Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What services does MDS Dental & Aesthetic Clinic offer?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "MDS Dental & Aesthetic Clinic offers a comprehensive range of services including general dentistry, cosmetic dentistry, orthodontics (braces and Invisalign), dental implants, teeth whitening, and aesthetic treatments such as facial rejuvenation, skin care, botox, and dermal fillers.",
        },
      },
      {
        "@type": "Question",
        name: "Where is MDS Dental & Aesthetic Clinic located?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "MDS Dental & Aesthetic Clinic is located in Batangas City, Batangas, Philippines. Visit our website or contact us directly for the exact address and directions.",
        },
      },
      {
        "@type": "Question",
        name: "How do I book an appointment?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can book an appointment online through our website, call us directly, or send us a message via our social media pages. Walk-ins are also welcome subject to availability.",
        },
      },
      {
        "@type": "Question",
        name: "What are your clinic hours?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We are open Monday to Friday from 9:00 AM to 6:00 PM, Saturday from 9:00 AM to 5:00 PM, and Sunday from 10:00 AM to 3:00 PM.",
        },
      },
      {
        "@type": "Question",
        name: "What payment methods do you accept?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We accept cash, major credit cards, debit cards, GCash, Maya, and PhilHealth for eligible procedures.",
        },
      },
      {
        "@type": "Question",
        name: "Is MDS Dental & Aesthetic Clinic child-friendly?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes! We have a welcoming, child-friendly environment and offer pediatric dental services to ensure your little ones receive the best dental care in a comfortable setting.",
        },
      },
      {
        "@type": "Question",
        name: "Do you offer dental payment plans or installment options?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, we offer flexible payment arrangements for certain procedures. Please speak with our front desk staff or contact us directly to learn about available installment plans.",
        },
      },
    ],
  }

  // Medical Service Schema
  const medicalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "@id": "https://quanta.com/#services",
    name: "MDS Dental & Aesthetic Clinic Services",
    description:
      "Comprehensive dental and aesthetic services in Batangas, Philippines",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Dental & Aesthetic Services",
      itemListElement: [
        {
          "@type": "OfferCatalog",
          name: "General Dentistry",
          description:
            "Routine check-ups, teeth cleaning, fillings, extractions, and preventive dental care",
        },
        {
          "@type": "OfferCatalog",
          name: "Cosmetic Dentistry",
          description:
            "Teeth whitening, veneers, smile makeovers, and dental bonding",
        },
        {
          "@type": "OfferCatalog",
          name: "Orthodontics",
          description:
            "Metal braces, ceramic braces, Invisalign, and retainers",
        },
        {
          "@type": "OfferCatalog",
          name: "Restorative Dentistry",
          description:
            "Dental implants, crowns, bridges, dentures, and root canal treatment",
        },
        {
          "@type": "OfferCatalog",
          name: "Aesthetic Treatments",
          description:
            "Facial rejuvenation, botox, dermal fillers, chemical peels, and skin care treatments",
        },
        {
          "@type": "OfferCatalog",
          name: "Pediatric Dentistry",
          description:
            "Gentle and comprehensive dental care for children of all ages",
        },
      ],
    },
    inLanguage: "en-PH",
  }

  return (
    <html lang="en-PH">
      <head>
        {/* Primary Structured Data - Dental Business */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />

        {/* Organization Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />

        {/* Website Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />

        {/* Breadcrumb Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
        />

        {/* FAQ Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />

        {/* Medical Service Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(medicalServiceSchema),
          }}
        />

        {/* Open Graph Image Tags */}
        <meta
          property="og:image"
          content="https://quanta.com/og-image.jpg"
        />
        <meta
          property="og:image:secure_url"
          content="https://quanta.com/og-image.jpg"
        />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="MDS Dental & Aesthetic Clinic - Batangas Philippines"
        />

        {/* Twitter Card Image */}
        <meta
          name="twitter:image"
          content="https://quanta.com/og-image.jpg"
        />
        <meta
          name="twitter:image:alt"
          content="MDS Dental & Aesthetic Clinic"
        />

        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />

        {/* Preload critical assets */}
        <link rel="preload" as="image" href="/logo.png" />

        {/* Geographic meta tags — Batangas City */}
        <meta name="geo.region" content="PH-BAN" />
        <meta
          name="geo.placename"
          content="Batangas City, Batangas, Philippines"
        />
        <meta name="geo.position" content="13.7565;121.0583" />
        <meta name="ICBM" content="13.7565, 121.0583" />

        {/* Additional meta tags */}
        <meta name="format-detection" content="telephone=yes" />
        <meta name="language" content="English" />
        <meta name="revisit-after" content="7 days" />
        <meta name="distribution" content="global" />
        <meta name="rating" content="general" />
        <meta name="target" content="all" />
        <meta name="HandheldFriendly" content="True" />
        <meta name="MobileOptimized" content="320" />

        {/* Canonical URL */}
        <link rel="canonical" href="https://quanta.com" />

        {/* Sitemap */}
        <link
          rel="sitemap"
          type="application/xml"
          href="https://quanta.com/sitemap.xml"
        />

        {/* Alternative languages */}
        <link rel="alternate" hrefLang="en-ph" href="https://quanta.com" />
        <link rel="alternate" hrefLang="en" href="https://quanta.com/en" />
        <link
          rel="alternate"
          hrefLang="x-default"
          href="https://quanta.com"
        />
      </head>

      <body className="text-white font-sans antialiased">
        <ServiceWorkerProvider />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
