import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Footer from "@/components/footer"
import { HalloweenCornerImage } from "@/components/halloween/HalloweenCornerImage"
import { SeasonalBackground } from "@/components/halloween/SeasonalBackground"
import Navbar from "@/components/navbar"
import { ThemeProvider } from "@/components/theme-provider"

const inter = Inter({ subsets: ["latin"] })

const siteTitle = "lvncer's Portfolio"
const siteDescription = "lvncer's portfolio website"

function getMetadataBase(): URL {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return new URL(process.env.NEXT_PUBLIC_SITE_URL)
  }
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`)
  }
  return new URL("http://localhost:3000")
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: siteTitle,
  description: siteDescription,
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "/",
    siteName: siteTitle,
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "/ogimage.png",
        width: 1200,
        height: 630,
        alt: siteTitle,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: ["/ogimage.png"],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          // ブラウザの保存値や OS 設定に左右されないようダーク固定 (トップは globals.css で白)
          forcedTheme="dark"
          disableTransitionOnChange
        >
          <div className="relative z-10 min-h-screen bg-background gradient-bg">
            <SeasonalBackground />
            <Navbar />
            <main>{children}</main>
            <Footer />
            <HalloweenCornerImage />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
