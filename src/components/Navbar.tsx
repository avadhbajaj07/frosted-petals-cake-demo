"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShoppingBag, Menu, X, Heart } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'

export default function Navbar() {
  const pathname = usePathname()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [mounted, setMounted] = useState(false)
  const cartItems = useCartStore((state) => state.items)

  useEffect(() => {
    setMounted(true)
  }, [])

  const cartCount = mounted
    ? cartItems.reduce((acc, item) => acc + item.quantity, 0)
    : 0

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop Cakes', path: '/shop' },
    { name: 'Our Story', path: '/about' },
    { name: 'Custom Order', path: '/custom-order' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ]

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#FFF8F3]/90 backdrop-blur-md border-b border-[#FADDE1]">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <span className="w-8 h-8 rounded-full bg-blush-rose flex items-center justify-center text-white animate-float shadow-rose-glow">
            <Heart className="w-4 h-4 fill-white" />
          </span>
          <div className="flex flex-col">
            <span className="font-cursive text-2xl md:text-3xl text-deep-rose font-bold tracking-wide">
              Frosted Petals
            </span>
            <span className="text-[9px] uppercase tracking-widest text-[#B8C9A8] font-bold -mt-1 font-sans">
              dressed in petals
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8 font-sans">
          {navLinks.map((link) => {
            const isActive = pathname === link.path
            return (
              <Link
                key={link.path}
                href={link.path}
                className={`text-sm font-semibold transition-all duration-250 relative py-1 ${
                  isActive
                    ? 'text-deep-rose font-bold'
                    : 'text-[#4A3538]/80 hover:text-deep-rose'
                }`}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blush-rose rounded-full" />
                )}
              </Link>
            )
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <Link
            href="/cart"
            className="relative p-2.5 rounded-full hover:bg-baby-pink/30 text-[#4A3538] hover:text-deep-rose transition-colors duration-250"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-5.5 h-5.5" />
            {mounted && cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-deep-rose text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#FFF8F3] animate-pulse">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-[#4A3538] hover:text-deep-rose transition-colors duration-250"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-20 left-0 right-0 bg-[#FFF8F3] border-b border-[#FADDE1] shadow-pink-glow py-6 px-6 font-sans">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`text-base font-semibold py-2 border-b border-[#FADDE1]/40 ${
                  pathname === link.path ? 'text-deep-rose' : 'text-[#4A3538]/80'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  )
}
