import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"

import "./globals.css"
import { ScrollFade } from "@/components/scroll-fade"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"

const fontSans = Geist({
  subsets: ["latin"],
  variable: "--font-sans",
})

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

const name = "Vasilis Diakomanolis"
const title = name
const description =
  "Software Engineer based in Athens, Greece. Specializing in the JavaScript ecosystem, Node-based backends and AI-native applications."
const url = "https://potm.dev"

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(url),
  icons: {
    icon: [
      { url: "/favicon/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    shortcut: "/favicon/favicon.ico",
    apple: "/favicon/apple-touch-icon.png",
  },
  manifest: "/favicon/site.webmanifest",
  openGraph: {
    title,
    description,
    url,
    siteName: name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/logo.png", width: 1024, height: 1024, alt: name }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/logo.png"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        fontSans.variable
      )}
    >
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfilePage",
              dateCreated: "2026-03-11T00:00:00+02:00",
              dateModified: new Date().toISOString(),
              mainEntity: {
                "@type": "Person",
                name: "Vasilis Diakomanolis",
                url,
                jobTitle: "Fullstack Engineer",
                worksFor: {
                  "@type": "Organization",
                  name: "POTM Labs",
                },
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Athens",
                  addressCountry: "GR",
                },
                image: `${url}/logo.png`,
                sameAs: [
                  "https://github.com/ihym",
                  "https://linkedin.com/in/vasilis-diakomanolis",
                ],
              },
            }),
          }}
        />
        <ThemeProvider>
          <ScrollFade />
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
