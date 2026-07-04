"use client"

import { useState, useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, Quote, Sparkles } from 'lucide-react'

interface Slide {
  id: number
  customerName: string
  occasion: string
  quote: string
  image: string
}

const slides: Slide[] = [
  {
    id: 1,
    customerName: 'Ravi & Simran',
    occasion: 'Anniversary Surprise',
    quote: "She cried happy tears! The heart shape was perfect and the red velvet flavor was out of this world. Edible petals made it look so dreamlike. 🥹💕",
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?w=1000&auto=format&fit=crop&q=60',
  },
  {
    id: 2,
    customerName: 'Aarav\'s 5th Birthday',
    occasion: 'Kids\' Dino Theme Party',
    quote: "Aarav loved the baby dinosaurs! Every kid at the party wanted a photo with the cake. The chocolate mud flavor was extremely moist and yummy! 🦕🦖",
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000&auto=format&fit=crop&q=60',
  },
  {
    id: 3,
    customerName: 'The Malhotra Family',
    occasion: 'Grandmother\'s 80th birthday',
    quote: "The fresh floral decorations were breathtaking. Nani was so touched by the soft, elegant design. The eggless pistachio raspberry was a hit with everyone! 🌸👵",
    image: 'https://images.unsplash.com/photo-1513278974582-3e1b4a4fa21e?w=1000&auto=format&fit=crop&q=60',
  },
  {
    id: 4,
    customerName: 'Priya & Rahul',
    occasion: 'Intimate Backyard Wedding',
    quote: "Our naked berry wedding cake was the centerpiece of our dreams. It tasted exactly like fresh lavender and summer berries. Thank you for making our day magical! 💍✨",
    image: 'https://images.unsplash.com/photo-1522336572468-97b06e8ef143?w=1000&auto=format&fit=crop&q=60',
  },
  {
    id: 5,
    customerName: 'Ananya\'s Graduation',
    occasion: 'Polaroid Memory Cake',
    quote: "The printed Polaroid photo looked so clear and real! She couldn't believe it was fully edible. A super unique touch for a milestone celebration. 🎓📸",
    image: 'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=1000&auto=format&fit=crop&q=60',
  },
]

export default function CelebrationsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const startTimer = () => {
    stopTimer()
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length)
    }, 4500)
  }

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current)
    }
  }

  useEffect(() => {
    startTimer()
    return () => stopTimer()
  }, [])

  const handlePrev = () => {
    stopTimer()
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length)
    startTimer()
  }

  const handleNext = () => {
    stopTimer()
    setActiveIndex((prev) => (prev + 1) % slides.length)
    startTimer()
  }

  const handleDotClick = (index: number) => {
    stopTimer()
    setActiveIndex(index)
    startTimer()
  }

  return (
    <section className="py-16 bg-[#FFF8F3] relative overflow-hidden font-sans">
      
      {/* Background stars */}
      <div className="absolute top-12 left-[12%] w-6 h-6 text-baby-pink/40 animate-twinkle pointer-events-none">
        <Sparkles className="w-full h-full fill-current" />
      </div>
      <div className="absolute bottom-16 right-[15%] w-8 h-8 text-[#B8C9A8]/30 animate-float pointer-events-none">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full"><path d="M12 0l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/></svg>
      </div>

      <div className="max-w-4xl mx-auto px-6">
        
        {/* Section Heading */}
        <div className="text-center mb-10">
          <h2 className="font-cursive text-3xl md:text-4xl text-deep-rose font-bold">
            Happy Celebrations 💖
          </h2>
          <p className="text-slate-400 text-xs md:text-sm mt-2">
            Real smiles, sweet moments, and the memories we dressed in petals.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative bg-white/70 border border-[#FADDE1]/50 rounded-3xl p-6 md:p-8 shadow-pink-glow backdrop-blur-sm">
          
          {/* Main Content Area */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center min-h-[300px]">
            
            {/* Left: Fairytale Scalloped Picture Frame */}
            <div className="relative group mx-auto md:mx-0 w-full max-w-[320px] aspect-square rounded-3xl overflow-hidden border-8 border-baby-pink shadow-rose-glow animate-float">
              {/* Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={slides[activeIndex].image}
                alt={slides[activeIndex].customerName}
                className="w-full h-full object-cover transition-all duration-700"
              />
              {/* Scallop Overlay border decoration */}
              <div className="absolute inset-0 border-[4px] border-white/40 pointer-events-none rounded-2xl" />
            </div>

            {/* Right: Customer Quote */}
            <div className="flex flex-col justify-center text-center md:text-left gap-4">
              <Quote className="w-10 h-10 text-blush-rose/60 mx-auto md:mx-0" />
              
              <p className="text-sm md:text-base text-[#4A3538] font-medium leading-relaxed italic">
                "{slides[activeIndex].quote}"
              </p>

              <div>
                <h4 className="font-bold text-deep-rose text-base md:text-lg">
                  {slides[activeIndex].customerName}
                </h4>
                <p className="text-[11px] text-[#B8C9A8] uppercase tracking-wider font-bold">
                  {slides[activeIndex].occasion}
                </p>
              </div>
            </div>

          </div>

          {/* Manual Arrow Controls */}
          <button
            onClick={handlePrev}
            className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-[#FADDE1]/60 flex items-center justify-center text-[#4A3538]/70 hover:bg-baby-pink hover:text-deep-rose transition-colors shadow-sm"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <button
            onClick={handleNext}
            className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-[#FADDE1]/60 flex items-center justify-center text-[#4A3538]/70 hover:bg-baby-pink hover:text-deep-rose transition-colors shadow-sm"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Dot Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`w-2.5 h-2.5 rounded-full transition-all ${
                  index === activeIndex ? 'bg-deep-rose w-6' : 'bg-blush-rose/40'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  )
}
