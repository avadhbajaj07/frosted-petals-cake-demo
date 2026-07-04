import type { Metadata } from 'next'
import { Quicksand, Dancing_Script } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'

const quicksand = Quicksand({
  subsets: ['latin'],
  variable: '--font-sans',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const dancingScript = Dancing_Script({
  subsets: ['latin'],
  variable: '--font-cursive',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Frosted Petals — Cute, Premium Home Bakery',
  description: 'Baked with love, dressed in petals. Order custom celebration cakes, cupcakes, and handcrafted dessert boxes in Indore.',
  keywords: ['bakery', 'home bakery', 'custom cakes', 'birthday cakes Indore', 'eggless cakes', 'wedding cakes', 'dessert boxes'],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${quicksand.variable} ${dancingScript.variable}`}>
      <body className="font-sans bg-[#FFF8F3] text-[#4A3538] antialiased min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow pt-20">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  )
}
