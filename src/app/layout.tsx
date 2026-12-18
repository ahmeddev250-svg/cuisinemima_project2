import type { Metadata } from "next"
import "./globals.css"
import { LanguageProvider } from "@/context/LanguageContext"
import { CartProvider } from "@/context/CartContext"
import { StorefrontUIProvider } from "@/context/StorefrontUIContext"
import { SiteShell } from "@/components/SiteShell"
import { RESTAURANT_INFO } from "@/data/menu"

const SHARE_TITLE = `${RESTAURANT_INFO.name} | Cuisine Marocaine Fait Maison · ${RESTAURANT_INFO.city}`
const SHARE_DESCRIPTION =
  "Cuisine marocaine 100% fait maison avec la touche de grand-mère : tajines mijotés en terre cuite, couscous royal, salades beldi, pastilla Johara et boissons pressées minute."

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://cuisinemima.ma")

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SHARE_TITLE,
  description: SHARE_DESCRIPTION,
  icons: {
    icon: RESTAURANT_INFO.logoImage,
    shortcut: RESTAURANT_INFO.logoImage,
    apple: RESTAURANT_INFO.logoImage,
  },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    siteName: RESTAURANT_INFO.name,
    title: SHARE_TITLE,
    description: SHARE_DESCRIPTION,
    images: [
      {
        url: "/media/og-preview.jpg",
        width: 1200,
        height: 630,
        alt: `${RESTAURANT_INFO.name} · Cuisine marocaine 100% fait maison`,
        type: "image/jpeg",
      },
    ],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" dir="ltr" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800&family=Outfit:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col bg-[#F7F8FA] text-[#101828]">
        <LanguageProvider>
          <CartProvider>
            <StorefrontUIProvider>
              <SiteShell>{children}</SiteShell>
            </StorefrontUIProvider>
          </CartProvider>
        </LanguageProvider>
      </body>
    </html>
  )
}
