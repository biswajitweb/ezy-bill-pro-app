import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";

import "./globals.css";

import BootstrapClient from "./BootstrapClient";

const inter = Inter({
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://ebillnext.com"),
  title: "eBillNext — Fast GST Billing & Invoicing Software",
  description: "Create GST invoices, track inventory, manage expenses, and send payment reminders in seconds. Simple billing software for small businesses and retail shops.",
  keywords: [
    "billing software",
    "Free billing software",
    "GST billing software",
    "invoicing software",
    "small business billing app",
    "inventory and billing software",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "eBillNext — Fast GST Billing & Invoicing Software",
    description: "Create invoices, track stock, and get paid faster with eBillNext billing software.",
    url: "https://ebillnext.com",
    siteName: "eBillNext",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "eBillNext Billing Software Dashboard",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "eBillNext — Fast GST Billing & Invoicing Software",
    description:
      "Simple GST billing, invoicing, and inventory software for businesses.",
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "eBillNext Billing Software",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web, Windows",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "INR",
  },
  description:
    "GST billing, invoicing, and inventory management software for small businesses.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.className} antialiased`}>
      <body>
       <BootstrapClient />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}