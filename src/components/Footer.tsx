import Link from 'next/link'
import { Instagram, Facebook, Compass, Heart, Phone, Mail, MapPin } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-[#FFF8F3] border-t border-[#FADDE1] pt-16 pb-8 text-[#4A3538]/80 font-sans relative overflow-hidden">
      
      {/* Sparkle SVG Decors */}
      <div className="absolute top-10 left-[10%] w-4 h-4 text-baby-pink animate-twinkle pointer-events-none">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>
      </div>
      <div className="absolute bottom-20 right-[8%] w-5 h-5 text-blush-rose animate-twinkle pointer-events-none delay-100">
        <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>
      </div>

      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative z-10">
        
        {/* Brand Column */}
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="w-8 h-8 rounded-full bg-blush-rose flex items-center justify-center text-white">
              <Heart className="w-4 h-4 fill-white" />
            </span>
            <span className="font-cursive text-2xl text-deep-rose font-bold">Frosted Petals</span>
          </Link>
          <p className="text-xs md:text-sm leading-relaxed text-[#4A3538]/70">
            Artisanal custom celebration cakes, cupcakes, and handcrafted dessert boxes. Baked fresh daily with love in our boutique home kitchen.
          </p>
          {/* Social Icons */}
          <div className="flex items-center gap-3 mt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-[#FADDE1]/40 flex items-center justify-center text-deep-rose hover:bg-deep-rose hover:text-white transition-all duration-200"
              aria-label="Instagram"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-[#FADDE1]/40 flex items-center justify-center text-deep-rose hover:bg-deep-rose hover:text-white transition-all duration-200"
              aria-label="Facebook"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="https://pinterest.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-full bg-[#FADDE1]/40 flex items-center justify-center text-deep-rose hover:bg-deep-rose hover:text-white transition-all duration-200"
              aria-label="Pinterest"
            >
              {/* Using Compass icon as placeholder for Pinterest */}
              <Compass className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h3 className="text-deep-rose font-bold text-sm uppercase tracking-wider mb-6">Explore</h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <Link href="/shop" className="hover:text-deep-rose transition-colors duration-200">Shop Catalog</Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-deep-rose transition-colors duration-200">Our Story</Link>
            </li>
            <li>
              <Link href="/custom-order" className="hover:text-deep-rose transition-colors duration-200">Design Custom Cake</Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-deep-rose transition-colors duration-200">FAQs & Sizing</Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-deep-rose transition-colors duration-200">Contact Us</Link>
            </li>
          </ul>
        </div>

        {/* Categories Column */}
        <div>
          <h3 className="text-deep-rose font-bold text-sm uppercase tracking-wider mb-6">Cakes</h3>
          <ul className="flex flex-col gap-3 text-sm">
            <li>
              <Link href="/shop?category=Birthday Cakes" className="hover:text-deep-rose transition-colors duration-200">Birthday Cakes</Link>
            </li>
            <li>
              <Link href="/shop?category=Anniversary Cakes" className="hover:text-deep-rose transition-colors duration-200">Anniversary Cakes</Link>
            </li>
            <li>
              <Link href="/shop?category=Designer Cakes" className="hover:text-deep-rose transition-colors duration-200">Designer Cakes</Link>
            </li>
            <li>
              <Link href="/shop?category=Cupcakes" className="hover:text-deep-rose transition-colors duration-200">Cupcakes & Boxes</Link>
            </li>
            <li>
              <Link href="/shop?category=Eggless Cakes" className="hover:text-deep-rose transition-colors duration-200">Eggless Options</Link>
            </li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div className="flex flex-col gap-4">
          <h3 className="text-deep-rose font-bold text-sm uppercase tracking-wider mb-2">Our Kitchen</h3>
          <ul className="flex flex-col gap-4 text-sm text-[#4A3538]/70">
            <li className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#D4738A] shrink-0 mt-0.5" />
              <span>Boutique Home Bakery,<br />Indore, MP, India</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-[#D4738A]" />
              <a href="https://wa.me/918878933778" target="_blank" rel="noopener noreferrer" className="hover:text-deep-rose">
                +91 8878933778
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#D4738A]" />
              <a href="mailto:hello@frostedpetals.com" className="hover:text-deep-rose">
                hello@frostedpetals.com
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="max-w-6xl mx-auto px-6 border-t border-[#FADDE1]/50 mt-12 pt-8 text-center text-xs text-[#4A3538]/60 relative z-10">
        <p>© {currentYear} Frosted Petals cakes. Baked with love, dressed in petals. All rights reserved.</p>
        <p className="mt-1.5 text-[10px] text-[#4A3538]/40">For demo purposes under cake.avadhbajaj.com</p>
      </div>

    </footer>
  )
}
