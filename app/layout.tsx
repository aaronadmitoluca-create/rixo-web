import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { site } from "@/lib/site";

const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700", "800"], variable: "--font-poppins", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "RIXO | Cremerías y minisúper en San Mateo Atenco",
    template: "%s | RIXO",
  },
  description: site.description,
  keywords: [
    "cremería San Mateo Atenco", "minisúper San Mateo Atenco", "abarrotes mayoreo", "queso Oaxaca",
    "chiles secos", "desechables mayoreo", "RIXO", "Estado de México",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_MX",
    siteName: "RIXO",
    title: "RIXO | Todo lo que necesitas, al mejor precio",
    description: site.description,
    images: [{ url: "/img/og-rixo.jpg", width: 1200, height: 675, alt: "Logotipo de RIXO" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#0b2076", width: "device-width", initialScale: 1 };

// Datos estructurados para SEO local. Se completan automáticamente cuando haya direcciones oficiales.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "RIXO",
  url: site.url,
  logo: `${site.url}/img/logo-rixo.webp`,
  description: site.description,
  areaServed: { "@type": "City", name: "San Mateo Atenco, Estado de México" },
  slogan: site.closing,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${poppins.variable} ${inter.variable}`}>
      <body>
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-white">
          Saltar al contenido
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {site.gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${site.gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${site.gaId}',{anonymize_ip:true});`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
