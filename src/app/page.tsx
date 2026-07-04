"use client"

import Link from 'next/link'
import { ArrowRight, Star, Heart, Check, Sparkles, Instagram, Send, ShieldCheck, Clock, Award, Smile } from 'lucide-react'
import { products } from '@/lib/products'
import CakeCard from '@/components/CakeCard'
import CelebrationsCarousel from '@/components/CelebrationsCarousel'

export default function HomePage() {
  // Get first 6 bestsellers for the featured grid
  const bestsellerCakes = products
    .filter((p) => p.tag === 'Bestseller' || p.rating >= 4.9)
    .slice(0, 6)

  const valueProps = [
    {
      icon: <Award className="w-6 h-6 text-deep-rose" />,
      title: 'Premium Ingredients',
      description: 'We use only organic extracts, fresh local fruits, and imported premium chocolate. No artificial mixes.',
    },
    {
      icon: <Smile className="w-6 h-6 text-deep-rose" />,
      title: 'Eggless Options',
      description: 'All our cakes can be prepared as 100% vegetarian/eggless sponges without compromising texture or taste.',
    },
    {
      icon: <Sparkles className="w-6 h-6 text-deep-rose" />,
      title: 'Bespoke Artistry',
      description: 'From vintage piping to geode crystals, every single cake is treated as a unique, edible masterpiece.',
    },
    {
      icon: <Clock className="w-6 h-6 text-deep-rose" />,
      title: 'Timely Delivery',
      description: 'Baked fresh and hand-delivered in temperature-controlled boxes so your cake arrives in pristine condition.',
    },
  ]

  const testimonials = [
    {
      name: 'Megha Sharma',
      text: 'I ordered the Strawberry Blossom Cake for my daughter\'s birthday and it was beautiful! It looked like a Pinterest dream and tasted even better.',
      rating: 5,
      date: '1 week ago',
    },
    {
      name: 'Aditya Sen',
      text: 'The Custom Polaroid Photo Cake was a huge surprise for my parents\' anniversary. High-quality print and the eggless chocolate was super soft.',
      rating: 5,
      date: '3 days ago',
    },
    {
      name: 'Nisha Patil',
      text: 'Best cupcakes in Indore, hands down! The rose buttercream is so light and floral. Ordered the dessert box twice already.',
      rating: 5,
      date: '2 weeks ago',
    },
    {
      name: 'Karan Malhotra',
      text: 'We got our wedding geode cake from Frosted Petals and it was spectacular. Priya is incredibly talented and easy to work with.',
      rating: 5,
      date: '1 month ago',
    },
  ]

  const instagramPhotos = [
    { id: 1, url: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=500&auto=format&fit=crop&q=60' },
    { id: 2, url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&auto=format&fit=crop&q=60' },
    { id: 3, url: 'https://images.unsplash.com/photo-1542826438-bd32f43d626f?w=500&auto=format&fit=crop&q=60' },
    { id: 4, url: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=500&auto=format&fit=crop&q=60' },
    { id: 5, url: 'https://images.unsplash.com/photo-1606890737304-57a1ca8a5b62?w=500&auto=format&fit=crop&q=60' },
    { id: 6, url: 'https://images.unsplash.com/photo-1535141192574-5d4897c13636?w=500&auto=format&fit=crop&q=60' },
    { id: 7, url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&auto=format&fit=crop&q=60' },
    { id: 8, url: 'https://images.unsplash.com/photo-1586985289688-ca9cf49d3ad3?w=500&auto=format&fit=crop&q=60' },
  ]

  return (
    <div className="font-sans bg-[#FFF8F3] overflow-hidden text-[#4A3538]">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-10 pb-20 md:py-24 bg-gradient-to-b from-[#FADDE1]/50 to-transparent">
        {/* Sparkle decors */}
        <div className="absolute top-24 left-[5%] text-blush-rose animate-twinkle pointer-events-none">
          <Sparkles className="w-5 h-5" />
        </div>
        <div className="absolute bottom-20 right-[5%] text-sage-green animate-float pointer-events-none">
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>
        </div>

        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left Hero Column */}
          <div className="flex flex-col gap-6 text-center md:text-left">
            <span className="text-xs uppercase tracking-widest text-deep-rose font-bold px-4 py-1.5 bg-[#FADDE1]/40 border border-[#FADDE1] rounded-full self-center md:self-start shadow-sm">
              ✨ Freshly Baked Home Creations
            </span>
            <h1 className="font-cursive text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#4A3538] leading-tight">
              Baked with love, <br className="hidden sm:inline" />
              <span className="text-deep-rose">dressed in petals.</span>
            </h1>
            <p className="text-sm sm:text-base leading-relaxed text-[#4A3538]/70 max-w-lg mx-auto md:mx-0">
              Welcome to Indore\'s boutique home kitchen, where we craft magical cakes, cupcakes, and desserts tailored for your dreamy celebrations.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 mt-2">
              <Link
                href="/shop"
                className="w-full sm:w-auto bg-gradient-to-r from-blush-rose to-deep-rose hover:from-deep-rose hover:to-blush-rose text-white font-bold px-8 py-4 rounded-full text-sm transition-all duration-300 shadow-md shadow-rose-900/10 flex items-center justify-center gap-2 active:scale-95"
              >
                <span>Order Your Dream Cake</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/custom-order"
                className="w-full sm:w-auto border border-[#D4738A] text-deep-rose hover:bg-[#FADDE1]/30 font-bold px-8 py-4 rounded-full text-sm transition-all duration-300 flex items-center justify-center"
              >
                Custom Design Request
              </Link>
            </div>
          </div>

          {/* Right Hero Column */}
          <div className="relative flex justify-center items-center">
            {/* Scalloped Backdrop frame */}
            <div className="absolute w-[80%] aspect-square bg-[#FADDE1]/60 rounded-full blur-[100px] pointer-events-none" />
            
            {/* Elegant Image Collage */}
            <div className="relative w-full max-w-[420px] aspect-square rounded-3xl overflow-hidden border-8 border-white shadow-pink-glow rotate-2 animate-float">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=60"
                alt="Pastel celebration cake"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#4A3538]/20 to-transparent pointer-events-none" />
            </div>

            {/* Cute floating badge */}
            <div className="absolute bottom-6 -left-6 bg-white border border-[#FADDE1] rounded-2xl p-3 shadow-pink-glow flex items-center gap-3 animate-float-delayed">
              <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border-2 border-blush-rose">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="https://images.unsplash.com/photo-1556217477-d3252e73df78?w=100&auto=format&fit=crop&q=60"
                  alt="Priya Malhotra"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[10px] text-slate-400 font-bold leading-none">HEAD BAKER</span>
                <span className="text-xs font-bold text-[#4A3538] leading-normal">Priya Malhotra</span>
                <span className="text-[9px] text-[#B8C9A8] font-bold">500+ happy smiles</span>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 2. HAPPY CELEBRATIONS CAROUSEL */}
      <CelebrationsCarousel />

      {/* 3. FEATURED CAKES GRID */}
      <section className="py-20 bg-gradient-to-b from-[#FFF8F3] to-[#FADDE1]/15 relative">
        
        {/* Background stars */}
        <div className="absolute top-20 right-[10%] w-5 h-5 text-baby-pink/30 animate-twinkle pointer-events-none">
          <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>
        </div>

        <div className="max-w-6xl mx-auto px-6">
          
          {/* Header */}
          <div className="text-center max-w-lg mx-auto mb-16 flex flex-col items-center">
            <h2 className="font-cursive text-3xl md:text-4xl text-deep-rose font-bold relative inline-block">
              Our Bestsellers 🎂
            </h2>
            {/* Squiggly underline decoration */}
            <svg viewBox="0 0 200 20" className="w-48 h-4 text-blush-rose mt-1" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
              <path d="M5,15 Q30,5 60,15 T120,15 T180,15" />
            </svg>
            <p className="text-slate-400 text-xs md:text-sm mt-3">
              Indore\'s most loved celebration cakes, baked fresh with local, organic ingredients.
            </p>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {bestsellerCakes.map((product) => (
              <CakeCard key={product.id} product={product} />
            ))}
          </div>

          {/* View All Button */}
          <div className="text-center mt-12">
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 border-2 border-[#D4738A] hover:bg-[#FADDE1]/30 text-deep-rose font-bold px-8 py-3.5 rounded-full text-xs transition-all duration-300"
            >
              <span>Explore Complete Catalog</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-20 bg-white/60 backdrop-blur-sm border-y border-[#FADDE1]/40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center max-w-lg mx-auto mb-16">
            <span className="text-xs uppercase tracking-widest text-[#B8C9A8] font-bold">Lovingly Handcrafted</span>
            <h2 className="font-cursive text-3xl md:text-4xl text-deep-rose font-bold mt-1">Why Choose Frosted Petals</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {valueProps.map((prop, idx) => (
              <div
                key={idx}
                className="bg-[#FFF8F3] border border-[#FADDE1]/30 rounded-3xl p-6 shadow-pink-glow text-center flex flex-col items-center gap-4 hover:-translate-y-1 transition-transform"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#FADDE1]/50 flex items-center justify-center shadow-sm">
                  {prop.icon}
                </div>
                <h3 className="font-cursive text-lg font-bold text-[#4A3538]">{prop.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">{prop.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INSTAGRAM FEED MOCKUP */}
      <section className="py-20 bg-[#FFF8F3] text-center">
        <div className="max-w-6xl mx-auto px-6">
          <div className="mb-12 flex flex-col items-center gap-2">
            <Instagram className="w-8 h-8 text-deep-rose" />
            <h2 className="font-cursive text-3xl font-bold text-deep-rose">Follow Our Sweet Journey</h2>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-bold text-[#B8C9A8] tracking-wider uppercase hover:text-deep-rose transition-colors mt-1"
            >
              @frostedpetals.cakes
            </a>
          </div>

          {/* Grid Mockup */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {instagramPhotos.map((photo) => (
              <div
                key={photo.id}
                className="aspect-square rounded-2xl overflow-hidden bg-baby-pink/20 relative group cursor-pointer shadow-pink-glow border border-white"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.url}
                  alt="Insta grid cake"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                {/* Instagram Hover Icon overlay */}
                <div className="absolute inset-0 bg-[#D4738A]/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300">
                  <Instagram className="w-8 h-8 text-white scale-75 group-hover:scale-100 transition-transform duration-300" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CUSTOMER TESTIMONIALS */}
      <section className="py-20 bg-gradient-to-b from-[#FFF8F3] to-[#FADDE1]/20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center max-w-lg mx-auto mb-16">
            <h2 className="font-cursive text-3xl md:text-4xl text-deep-rose font-bold">Sweet Reviews</h2>
            <p className="text-slate-400 text-xs md:text-sm mt-2">Hear what our regular clients say about their sweet celebrations.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((test, idx) => (
              <div
                key={idx}
                className="bg-white/60 border border-[#FADDE1]/40 rounded-3xl p-6 shadow-pink-glow relative flex flex-col justify-between"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex gap-0.5">
                    {Array.from({ length: test.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                    ))}
                  </div>
                  <p className="text-xs sm:text-sm italic text-[#4A3538]/80 leading-relaxed">
                    "{test.text}"
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-[#FADDE1]/30 pt-4 mt-4 text-xs font-bold">
                  <span className="text-[#4A3538]">{test.name}</span>
                  <span className="text-slate-400 font-sans font-normal text-[11px]">{test.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. NEWSLETTER SIGNUP */}
      <section className="py-16 px-6 max-w-5xl mx-auto mb-20 relative">
        <div className="bg-gradient-to-r from-[#FADDE1]/80 to-[#FFF8F3] border border-[#FADDE1] rounded-[36px] p-8 md:p-12 relative overflow-hidden shadow-pink-glow text-center">
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-white/40 rounded-full blur-[80px] pointer-events-none" />
          
          <h2 className="font-cursive text-3xl font-bold text-deep-rose mb-3">Join the Sweet Club</h2>
          <p className="text-xs sm:text-sm text-[#4A3538]/70 max-w-md mx-auto mb-8 leading-relaxed font-sans">
            Subscribe to get early notifications for seasonal cake menus, recipe tutorials, and exclusive home bakery discount codes.
          </p>

          <form onSubmit={(e) => e.preventDefault()} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto font-sans">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-grow bg-white/95 border border-[#FADDE1] rounded-full px-6 py-3.5 text-xs focus:outline-none focus:border-deep-rose focus:ring-1 focus:ring-deep-rose placeholder-slate-400 shadow-sm"
              required
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-blush-rose to-deep-rose hover:from-deep-rose hover:to-blush-rose text-white font-bold px-8 py-3.5 rounded-full text-xs shadow-md transition-all duration-300 flex items-center justify-center gap-1.5 shrink-0 active:scale-95"
            >
              <span>Subscribe</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </section>

    </div>
  )
}
