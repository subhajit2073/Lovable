import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Cosmaya - Generative AI Studio",
  description: "Innovative solutions powered by generative AI",
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex flex-col min-h-screen relative">
          <Navbar />
          <main className="flex-grow relative">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  )
}



import './globals.css'