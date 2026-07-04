"use client"

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { Star, Calendar, Clock, ShoppingBag, Sparkles, Check, ChevronLeft } from 'lucide-react'
import { Product } from '@/lib/products'
import { useCartStore } from '@/store/useCartStore'
import CakeCard from '@/components/CakeCard'

interface CakeDetailClientProps {
  product: Product
  relatedCakes: Product[]
}

export default function CakeDetailClient({ product, relatedCakes }: CakeDetailClientProps) {
  // Cart Add Action
  const addItem = useCartStore((state) => state.addItem)

  // Customization States
  const [selectedWeight, setSelectedWeight] = useState(product.category === 'Wedding Cakes' ? '2kg' : '0.5kg')
  const [selectedFlavor, setSelectedFlavor] = useState('Vanilla')
  const [selectedShape, setSelectedShape] = useState('Round')
  const [isEggless, setIsEggless] = useState(product.egglessDefault)
  const [cakeMessage, setCakeMessage] = useState('')
  const [includeCandles, setIncludeCandles] = useState(false)
  const [candleQty, setCandleQty] = useState(1)
  const [deliveryDate, setDeliveryDate] = useState('')
  
  // Toppers multi-select state
  const [toppers, setToppers] = useState({
    photo: false,
    flowers: false,
    goldLeaf: false,
    figurine: false,
  })

  // Gallery States
  const [activeImage, setActiveImage] = useState(product.image)
  const galleryImages = [
    product.image,
    'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=800&auto=format&fit=crop&q=60', // close-up slice
    'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&auto=format&fit=crop&q=60', // kitchen baking
    'https://images.unsplash.com/photo-1535254973040-607b474cb50d?w=800&auto=format&fit=crop&q=60', // detail piping
  ]

  // Set tomorrows date as default delivery date on mount
  useEffect(() => {
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const formattedDate = tomorrow.toISOString().split('T')[0]
    setDeliveryDate(formattedDate)
  }, [])

  // Live Price Calculator
  const livePrice = useMemo(() => {
    let total = product.basePrice

    // 1. Scale price by weight selection
    switch (selectedWeight) {
      case '1kg':
        total = product.basePrice * 1.8
        break
      case '1.5kg':
        total = product.basePrice * 2.6
        break
      case '2kg':
        total = product.basePrice * 3.4
        break
      case '3kg':
        total = product.basePrice * 5.0
        break
      case '0.5kg':
      default:
        total = product.basePrice
        break
    }

    // 2. Eggless surcharge (+₹50)
    if (isEggless) {
      total += 50
    }

    // 3. Toppers cost
    if (toppers.photo) total += 150
    if (toppers.flowers) total += 200
    if (toppers.goldLeaf) total += 250
    if (toppers.figurine) total += 300

    // 4. Candles cost
    if (includeCandles) {
      total += candleQty * 10
    }

    return Math.round(total)
  }, [product.basePrice, selectedWeight, isEggless, toppers, includeCandles, candleQty])

  // UI state feedback
  const [isAdding, setIsAdding] = useState(false)
  const [added, setAdded] = useState(false)

  const handleAddToCart = () => {
    setIsAdding(true)
    
    const cartItem = {
      id: product.id,
      name: product.name,
      slug: product.slug,
      category: product.category,
      basePrice: product.basePrice,
      price: livePrice,
      quantity: 1,
      image: product.image,
      customizations: {
        weight: selectedWeight,
        flavor: selectedFlavor,
        shape: selectedShape,
        eggless: isEggless,
        message: cakeMessage,
        candles: includeCandles,
        candleQuantity: includeCandles ? candleQty : 0,
        toppers: { ...toppers },
        deliveryDate: deliveryDate,
      },
    }

    setTimeout(() => {
      addItem(cartItem)
      setIsAdding(false)
      setAdded(true)
      setTimeout(() => setAdded(false), 2000)
    }, 600)
  }

  const toggleTopper = (key: 'photo' | 'flowers' | 'goldLeaf' | 'figurine') => {
    setToppers((prev) => ({
      ...prev,
      [key]: !prev[key],
    }))
  }

  const weightOptions = ['0.5kg', '1kg', '1.5kg', '2kg', '3kg']
  const flavorOptions = ['Chocolate', 'Vanilla', 'Red Velvet', 'Butterscotch', 'Black Forest', 'Pineapple', 'Blueberry']
  const shapeOptions = ['Round', 'Square', 'Heart']

  return (
    <div className="font-sans bg-[#FFF8F3] text-[#4A3538] py-10">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Back Link */}
        <Link href="/shop" className="inline-flex items-center gap-1 text-xs font-bold text-deep-rose hover:text-rose-700 mb-8 transition-colors">
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Sweet Menu</span>
        </Link>

        {/* Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start bg-white/40 border border-[#FADDE1]/50 rounded-[36px] p-6 md:p-10 shadow-pink-glow backdrop-blur-sm">
          
          {/* LEFT: Image Gallery Column */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="aspect-square w-full rounded-3xl overflow-hidden border-4 border-white shadow-pink-glow bg-baby-pink/20 relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeImage}
                alt={product.name}
                className="w-full h-full object-cover transition-all duration-300"
              />
              <span className="absolute top-4 right-4 text-deep-rose animate-twinkle">
                <Sparkles className="w-5 h-5" />
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {galleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                    activeImage === img ? 'border-deep-rose scale-[0.96] shadow-sm' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Customization Column */}
          <div className="lg:col-span-7 flex flex-col gap-6 font-sans">
            
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <span className="text-xs uppercase font-extrabold tracking-widest text-[#B8C9A8]">
                  {product.category}
                </span>
                {product.tag && (
                  <span className="text-[10px] bg-rose-100 text-rose-700 font-bold px-2 py-0.5 rounded-full border border-rose-200">
                    {product.tag}
                  </span>
                )}
              </div>
              <h1 className="font-cursive text-3xl md:text-4xl font-bold text-deep-rose leading-tight">
                {product.name}
              </h1>
              <div className="flex items-center gap-1.5 text-amber-500 text-xs font-bold mt-1">
                <div className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(product.rating) ? 'fill-amber-500 text-amber-500' : 'text-slate-200'
                      }`}
                    />
                  ))}
                </div>
                <span>{product.rating} / 5.0 Rating</span>
              </div>
            </div>

            <p className="text-xs sm:text-sm leading-relaxed text-[#4A3538]/70">
              {product.description}
            </p>

            <div className="border-t border-[#FADDE1]/50 pt-6 flex flex-col gap-6">
              <h3 className="font-cursive text-lg font-bold text-deep-rose">Customize Your Cake</h3>
              
              {/* Weight */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Select Weight</span>
                <div className="flex flex-wrap gap-2.5">
                  {weightOptions.map((weight) => (
                    <button
                      key={weight}
                      onClick={() => setSelectedWeight(weight)}
                      className={`px-4 py-2 rounded-full text-xs font-bold border transition-all ${
                        selectedWeight === weight
                          ? 'bg-deep-rose text-white border-deep-rose shadow-rose-glow scale-[0.98]'
                          : 'bg-white border-[#FADDE1] text-[#4A3538] hover:bg-baby-pink/30'
                      }`}
                    >
                      {weight}
                    </button>
                  ))}
                </div>
              </div>

              {/* Flavor & Shape */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Flavor Selection</span>
                  <select
                    value={selectedFlavor}
                    onChange={(e) => setSelectedFlavor(e.target.value)}
                    className="w-full bg-white border border-[#FADDE1] rounded-full px-4 py-2.5 text-xs text-[#4A3538] font-bold focus:outline-none focus:border-deep-rose cursor-pointer shadow-sm"
                  >
                    {flavorOptions.map((flavor) => (
                      <option key={flavor} value={flavor}>{flavor}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Cake Shape</span>
                  <div className="grid grid-cols-3 gap-2">
                    {shapeOptions.map((shape) => (
                      <button
                        key={shape}
                        type="button"
                        onClick={() => setSelectedShape(shape)}
                        className={`py-2.5 rounded-full text-xs font-bold border transition-all ${
                          selectedShape === shape
                            ? 'bg-deep-rose text-white border-deep-rose shadow-rose-glow'
                            : 'bg-white border-[#FADDE1] text-[#4A3538] hover:bg-baby-pink/30'
                        }`}
                      >
                        {shape}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Eggless */}
              <div className="bg-[#FFF8F3] border border-[#FADDE1] rounded-2xl p-4 flex items-center justify-between shadow-sm">
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-[#4A3538] flex items-center gap-1">
                    <span>Eggless Recipe (Vegetarian) 🌱</span>
                    <span className="text-[10px] text-emerald-600 font-extrabold px-1.5 py-0.5 bg-emerald-50 rounded">Pure</span>
                  </span>
                  <span className="text-[10px] text-slate-400 mt-1">Baked with organic yogurt (+₹50)</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsEggless(!isEggless)}
                  className={`w-12 h-7 flex items-center rounded-full p-0.5 transition-colors ${
                    isEggless ? 'bg-emerald-500' : 'bg-slate-300'
                  }`}
                >
                  <span className={`bg-white w-6 h-6 rounded-full shadow-md transform transition-transform ${
                    isEggless ? 'translate-x-5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Message on Cake (Max 30 Letters)</span>
                <input
                  type="text"
                  maxLength={30}
                  placeholder="e.g. Happy Birthday Riya!"
                  value={cakeMessage}
                  onChange={(e) => setCakeMessage(e.target.value)}
                  className="w-full bg-white border border-[#FADDE1] rounded-full px-6 py-3 text-xs focus:outline-none focus:border-deep-rose focus:ring-1 focus:ring-deep-rose placeholder-slate-400 shadow-sm"
                />
              </div>

              {/* Toppers */}
              <div className="flex flex-col gap-3 bg-white/50 border border-[#FADDE1]/50 rounded-2xl p-4 shadow-sm">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Premium Cake Toppers / Add-ons</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={toppers.photo}
                      onChange={() => toggleTopper('photo')}
                      className="w-4 h-4 rounded text-deep-rose focus:ring-deep-rose border-[#FADDE1] cursor-pointer"
                    />
                    <div className="flex flex-col text-xs">
                      <span className="font-semibold">Custom Edible Photo (+₹150)</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={toppers.flowers}
                      onChange={() => toggleTopper('flowers')}
                      className="w-4 h-4 rounded text-deep-rose focus:ring-deep-rose border-[#FADDE1] cursor-pointer"
                    />
                    <div className="flex flex-col text-xs">
                      <span className="font-semibold">Fresh Floral Cascade (+₹200)</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={toppers.goldLeaf}
                      onChange={() => toggleTopper('goldLeaf')}
                      className="w-4 h-4 rounded text-deep-rose focus:ring-deep-rose border-[#FADDE1] cursor-pointer"
                    />
                    <div className="flex flex-col text-xs">
                      <span className="font-semibold">Edible Gold Leaf Flakes (+₹250)</span>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={toppers.figurine}
                      onChange={() => toggleTopper('figurine')}
                      className="w-4 h-4 rounded text-deep-rose focus:ring-deep-rose border-[#FADDE1] cursor-pointer"
                    />
                    <div className="flex flex-col text-xs">
                      <span className="font-semibold">Custom Toy Figurine (+₹300)</span>
                    </div>
                  </label>
                </div>
              </div>

              {/* Candles */}
              <div className="flex flex-col gap-3 bg-white/50 border border-[#FADDE1]/50 rounded-2xl p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-[#4A3538]">Include Magic Candles</span>
                    <span className="text-[10px] text-slate-400">Piped wax candles (+₹10 each)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIncludeCandles(!includeCandles)}
                    className={`w-10 h-6 flex items-center rounded-full p-0.5 transition-colors ${
                      includeCandles ? 'bg-deep-rose' : 'bg-slate-300'
                    }`}
                  >
                    <span className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${
                      includeCandles ? 'translate-x-4' : 'translate-x-0'
                    }`} />
                  </button>
                </div>

                {includeCandles && (
                  <div className="flex items-center gap-3 pt-2 border-t border-[#FADDE1]/30 mt-1 animate-fade-in-up">
                    <span className="text-xs font-semibold text-slate-500">Quantity:</span>
                    <div className="flex items-center border border-[#FADDE1] rounded-full bg-white">
                      <button
                        type="button"
                        onClick={() => setCandleQty((q) => Math.max(1, q - 1))}
                        className="px-3 py-1 text-sm font-bold text-[#4A3538]"
                      >
                        -
                      </button>
                      <span className="px-2 text-xs font-bold text-[#4A3538] w-6 text-center">{candleQty}</span>
                      <button
                        type="button"
                        onClick={() => setCandleQty((q) => Math.min(30, q + 1))}
                        className="px-3 py-1 text-sm font-bold text-[#4A3538]"
                      >
                        +
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Delivery Date */}
              <div className="flex flex-col gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Choose Delivery Date</span>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  className="w-full bg-white border border-[#FADDE1] rounded-full px-6 py-3 text-xs text-[#4A3538] font-bold focus:outline-none focus:border-deep-rose cursor-pointer shadow-sm"
                />
              </div>
            </div>

            {/* Total / Add to Cart Bar */}
            <div className="border-t-2 border-dashed border-[#FADDE1] pt-6 mt-4 flex flex-col sm:flex-row gap-4 items-center justify-between bg-[#FADDE1]/15 p-6 rounded-3xl">
              <div className="flex flex-col text-center sm:text-left">
                <span className="text-[10px] uppercase font-bold text-slate-400">Total Price Calculated</span>
                <span className="font-sans font-extrabold text-2xl text-deep-rose">₹{livePrice}</span>
                <span className="text-[9px] text-[#B8C9A8] font-bold">Inclusive of all add-ons</span>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={isAdding || added}
                className={`w-full sm:w-auto bg-gradient-to-r from-blush-rose to-deep-rose hover:from-deep-rose hover:to-blush-rose text-white font-bold px-10 py-4 rounded-full text-xs shadow-md shadow-rose-900/10 flex items-center justify-center gap-2 transition-all duration-300 ${
                  added ? 'bg-emerald-500 shadow-emerald-100 animate-pulse' : ''
                } active:scale-95`}
              >
                {isAdding ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : added ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add Custom Cake</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </div>

        {/* RELATED CAKES SECTION */}
        {relatedCakes.length > 0 && (
          <section className="mt-20 border-t border-[#FADDE1]/50 pt-16">
            <div className="text-center mb-10">
              <h2 className="font-cursive text-2xl md:text-3xl text-[#4A3538] font-bold">
                You May Also Love
              </h2>
              <p className="text-slate-400 text-xs mt-1">More cakes from our {product.category} category.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {relatedCakes.map((related) => (
                <CakeCard key={related.id} product={related} />
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  )
}
