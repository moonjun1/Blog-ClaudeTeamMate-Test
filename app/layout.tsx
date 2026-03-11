import type { Metadata } from "next"
import { geistSans, geistMono } from "@/lib/fonts"
import { ThemeProvider } from "@/components/theme/ThemeProvider"
import { Header } from "@/components/layout/Header"
import { Footer } from "@/components/layout/Footer"
import { cn } from "@/lib/utils"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    default: "xl8.ai",
    template: "%s | xl8.ai",
  },
  description: "개발 경험과 기술적 인사이트를 공유하는 개발자 블로그",
  keywords: ["개발", "Next.js", "React", "TypeScript", "블로그"],
  authors: [{ name: "xl8" }],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: "https://xl8.ai",
    siteName: "xl8.ai",
  },
  twitter: {
    card: "summary_large_image",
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
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          geistSans.variable,
          geistMono.variable,
          "flex min-h-svh flex-col antialiased"
        )}
      >
        <ThemeProvider>
          <Header />
          <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-8">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}
