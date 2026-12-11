import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";
import MainLayoutWrapper from "@/components/layout-wrapper";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Noé Hidalgo | Cofundador & COO en Deskly · ADE & Tecnología",
  description:
    "Portfolio profesional de Noé Hidalgo. Cofundador y COO en Deskly (IA operativa B2B) y estudiante de ADE en la Universidad de Sevilla. Operaciones, desarrollo de negocio y producto digital.",
  keywords: [
    "Noé Hidalgo",
    "Deskly",
    "COO",
    "Estudiante ADE",
    "Operaciones B2B",
    "IA Operativa",
    "Producto Digital",
    "Next.js",
  ],
  metadataBase: new URL("https://www.hidalgonoe.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Noé Hidalgo | Cofundador & COO en Deskly · ADE & Tecnología",
    description:
      "Portfolio profesional de Noé Hidalgo. Cofundador y COO en Deskly (IA operativa B2B) y estudiante de ADE en la Universidad de Sevilla.",
    url: "https://www.hidalgonoe.com",
    siteName: "Noé Hidalgo",
    locale: "es_ES",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Noé Hidalgo | Cofundador & COO en Deskly · ADE & Tecnología",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Noé Hidalgo | Cofundador & COO en Deskly · ADE & Tecnología",
    description:
      "Portfolio profesional de Noé Hidalgo. Cofundador y COO en Deskly (IA operativa B2B) y estudiante de ADE.",
    images: ["/og-image.png"],
    site: "@nooehf",
    creator: "@nooehf",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${outfit.variable} h-full antialiased overflow-x-hidden max-w-full`}
      data-scroll-behavior="smooth"
    >
      <body className="min-h-full flex flex-col font-sans bg-brand-bg text-brand-text overflow-x-hidden max-w-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://www.hidalgonoe.com/#website",
                  "url": "https://www.hidalgonoe.com",
                  "name": "Noé Hidalgo | Portfolio Profesional",
                  "inLanguage": "es",
                  "publisher": { "@id": "https://www.hidalgonoe.com/#person" }
                },
                {
                  "@type": "Organization",
                  "@id": "https://desklyy.com/#organization",
                  "name": "Deskly",
                  "url": "https://desklyy.com/",
                  "description": "Startup tecnológica B2B fundada en Sevilla en 2026 que desarrolla una plataforma de IA operativa on-premise para pymes industriales y distribuidoras técnicas."
                },
                {
                  "@type": "Person",
                  "@id": "https://www.hidalgonoe.com/#person",
                  "name": "Noé Hidalgo Fernández",
                  "url": "https://www.hidalgonoe.com",
                  "image": "https://www.hidalgonoe.com/noe-hidalgo.jpg",
                  "jobTitle": "Cofundador & COO en Deskly | Estudiante de ADE",
                  "description": "Cofundador y Chief Operating Officer (COO) en Deskly, startup B2B de IA operativa. Estudiante de ADE en la Universidad de Sevilla. Operaciones B2B, desarrollo de negocio y producto digital.",
                  "worksFor": { "@id": "https://desklyy.com/#organization" },
                  "alumniOf": {
                    "@type": "CollegeOrUniversity",
                    "name": "Universidad de Sevilla"
                  },
                  "sameAs": [
                    "https://www.linkedin.com/in/no%C3%A9-hidalgo-fern%C3%A1ndez-67bb43231",
                    "https://github.com/nooehf",
                    "https://desklyy.com/"
                  ]
                }
              ]
            })
          }}
        />
        <MainLayoutWrapper>{children}</MainLayoutWrapper>
      </body>
    </html>
  );
}
