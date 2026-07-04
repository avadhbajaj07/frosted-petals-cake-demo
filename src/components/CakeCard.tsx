"use client"

import { useState } from 'react'
import Link from 'next/link'
import { ShoppingBag, Star, Cake, Sparkles, Check } from 'lucide-react'
import { Product } from '@/lib/products'
import { useCartStore } from '@/store/useCartStore'

interface CakeCardProps {
  product: Product
}

export default function CakeCard({ product }: CakeCardProps) {
  const [isAdding, setIsAdding] = useState(false)
  const [addedSuccessfully, setAddedSuccessfully] = useState(false)
  const addItem = useCartStore((state) => state.addItem)

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault() // Prevent navigating to detail page on card click
    setIsAdding(true)

    // Set tomorrows date as default delivery date
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const formattedDate = tomorrow.toISOString().split('T')[0]

    // Default weight is 0.5kg except for Wedding Cakes which default to 2kg
    const defaultWeight = product.category === 'Wedding Cakes' ? '2kg' : '0.5kg'
    // Scale price: 0.5kg = basePrice, 2kg = 3.5 * basePrice
    let finalPrice = product.basePrice
    if (defaultWeight === '2kg') {
      finalPrice = product.basePrice * 3.5
    }

    const defaultCartItem = {
      id: product.id,
      name: product.name,
      slug: product.slug,
      category: product.category,
      basePrice: product.basePrice,
      price: finalPrice,
      quantity: 1,
      image: product.image,
      customizations: {
        weight: defaultWeight,
        flavor: 'Vanilla',
        shape: 'Round',
        eggless: product.egglessDefault,
        message: '',
        candles: false,
        candleQuantity: 0,
        toppers: {
          photo: false,
          flowers: false,
          goldLeaf: false,
          figurine: false,
        },
        deliveryDate: formattedDate,
      },
    }

    setTimeout(() => {
      addItem(defaultCartItem)
      setIsAdding(false)
      setAddedSuccessfully(true)
      setTimeout(() => setAddedSuccessfully(false), 2000)
    }, 600)
  }

  // Get tag color schemes
  const getTagStyles = (tag: string) => {
    switch (tag) {
      case 'Bestseller':
        return 'bg-amber-100 text-amber-700 border-amber-200'
      case 'New':
        return 'bg-blue-100 text-blue-700 border-blue-200'
      case 'Customer Favorite':
        return 'bg-rose-100 text-rose-700 border-rose-200'
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200'
    }
  }

  return (
    <Link 
      href={`/cake/${product.slug}`}
      className="group bg-[#FFF8F3] border border-[#FADDE1]/60 rounded-3xl p-4 shadow-pink-glow transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-rose-glow flex flex-col relative overflow-hidden"
    >
      {/* Pixie Dust Sparkle Hover Effect */}
      <span className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-deep-rose animate-twinkle">
        <Sparkles className="w-4 h-4" />
      </span>

      {/* Product Image Container */}
      <div className="aspect-square w-full rounded-2xl overflow-hidden bg-baby-pink/20 relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Floating pill badge */}
        {product.tag && (
          <span className={`absolute top-3 left-3 text-[10px] font-bold px-2.5 py-1 rounded-full border shadow-sm ${getTagStyles(product.tag)}`}>
            {product.tag}
          </span>
        )}
      </div>

      {/* Info */}
      <div className="flex flex-col flex-grow mt-4 gap-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
            {product.category}
          </span>
          <div className="flex items-center gap-0.5 text-amber-500 text-xs font-bold">
            <Star className="w-3 h-3 fill-amber-500" />
            <span>{product.rating}</span>
          </div>
        </div>

        <h3 className="font-cursive text-lg font-bold text-[#4A3538] leading-tight group-hover:text-deep-rose transition-colors">
          {product.name}
        </h3>

        <div className="flex items-baseline gap-1 mt-auto">
          <span className="text-[11px] text-slate-400">Starts at</span>
          <span className="font-sans font-bold text-deep-rose text-lg">₹{product.basePrice}</span>
        </div>

        {/* Small Icons Specifications Row */}
        <div className="flex items-center gap-3 border-t border-[#FADDE1]/40 pt-3 mt-2 text-[10px] text-slate-500 font-sans">
          <span className="flex items-center gap-1">
            <Cake className="w-3.5 h-3.5 text-[#B8C9A8]" />
            <span>{product.category === 'Wedding Cakes' ? '2.0+ kg' : '0.5+ kg'}</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-emerald-600 flex items-center justify-center text-[5px] text-white font-black font-sans">
              •
            </span>
            <span>{product.egglessDefault ? 'Eggless' : 'Contains Egg'}</span>
          </span>
          <span className="flex items-center gap-1">
            <span className="text-[10px] text-slate-400">⏱️</span>
            <span>{product.deliveryTime}</span>
          </span>
        </div>

        {/* Quick Add Button */}
        <button
          onClick={handleQuickAdd}
          disabled={isAdding || addedSuccessfully}
          className={`w-full mt-4 py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-all duration-300 shadow-md ${
            addedSuccessfully
              ? 'bg-emerald-500 text-white shadow-emerald-200'
              : 'bg-gradient-to-r from-blush-rose to-deep-rose hover:from-deep-rose hover:to-blush-rose text-white shadow-rose-glow'
          } active:scale-95`}
        >
          {isAdding ? (
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : addedSuccessfully ? (
            <>
              <Check className="w-4 h-4" />
              <span>Added!</span>
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Add to Cart</span>
            </>
          )}
        </button>

      </div>
    </Link>
  )
}
