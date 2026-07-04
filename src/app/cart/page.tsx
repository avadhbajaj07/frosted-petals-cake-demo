"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingBag, Trash2, ArrowRight, Heart, Calendar, Minus, Plus } from 'lucide-react'
import { useCartStore, CartItem } from '@/store/useCartStore'

export default function CartPage() {
  const [mounted, setMounted] = useState(false)
  const { items, updateQuantity, removeItem, getCartTotal } = useCartStore()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-[500px] flex items-center justify-center bg-[#FFF8F3]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blush-rose/30 border-t-deep-rose rounded-full animate-spin" />
          <p className="text-xs text-slate-400">Loading your shopping cart...</p>
        </div>
      </div>
    )
  }

  const subtotal = getCartTotal()
  const deliveryFee = subtotal > 0 ? 100 : 0 // flat dummy delivery fee of ₹100
  const grandTotal = subtotal + deliveryFee

  // Helper: render customizations details
  const renderCustomizationDetails = (item: CartItem) => {
    const c = item.customizations
    const details = []

    details.push(`Weight: ${c.weight}`)
    details.push(`Flavor: ${c.flavor}`)
    details.push(`Shape: ${c.shape}`)
    details.push(c.eggless ? 'Eggless 🌱' : 'Contains Egg')

    if (c.message) {
      details.push(`Message: "${c.message}"`)
    }

    if (c.candles) {
      details.push(`Candles: Yes (${c.candleQuantity} pcs)`)
    }

    const selectedToppers = []
    if (c.toppers.photo) selectedToppers.push('Edible Photo')
    if (c.toppers.flowers) selectedToppers.push('Fresh Flowers')
    if (c.toppers.goldLeaf) selectedToppers.push('Gold Leaf')
    if (c.toppers.figurine) selectedToppers.push('Custom Figurine')

    if (selectedToppers.length > 0) {
      details.push(`Toppers: ${selectedToppers.join(', ')}`)
    }

    return (
      <div className="flex flex-wrap gap-x-3 gap-y-1 mt-1 text-[11px] text-slate-500 font-sans font-medium">
        {details.map((detail, idx) => (
          <span key={idx} className="flex items-center gap-1">
            {idx > 0 && <span className="text-[#FADDE1] font-black select-none">•</span>}
            <span>{detail}</span>
          </span>
        ))}
      </div>
    )
  }

  return (
    <div className="font-sans bg-[#FFF8F3] text-[#4A3538] py-12">
      <div className="max-w-6xl mx-auto px-6">
        
        <h1 className="font-cursive text-3xl md:text-4xl font-bold text-deep-rose mb-10 text-center">
          Your Shopping Cart 🌸
        </h1>

        {items.length === 0 ? (
          /* Empty State */
          <div className="max-w-md mx-auto bg-white/40 border border-[#FADDE1]/50 rounded-[32px] p-10 text-center shadow-pink-glow backdrop-blur-sm">
            <span className="w-16 h-16 rounded-full bg-baby-pink/30 flex items-center justify-center text-[#D4738A] mx-auto text-2xl mb-6">
              🧁
            </span>
            <h2 className="font-cursive text-xl font-bold text-[#4A3538] mb-2">
              Your cart is empty!
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed mb-8">
              Looks like you haven\'t added any custom celebration cakes to your cart yet. Let\'s explore the menu!
            </p>
            <Link
              href="/shop"
              className="bg-gradient-to-r from-blush-rose to-deep-rose hover:from-deep-rose hover:to-blush-rose text-white font-bold px-8 py-3.5 rounded-full text-xs shadow-md transition-all duration-300 flex items-center justify-center gap-1.5 active:scale-95"
            >
              <span>Explore Cakes Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          /* Cart List & Summary Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Cart items (8 cols) */}
            <div className="lg:col-span-8 flex flex-col gap-4">
              {items.map((item) => (
                <div
                  key={item.cartId}
                  className="bg-white/40 border border-[#FADDE1]/50 rounded-3xl p-4 md:p-6 shadow-sm backdrop-blur-sm flex flex-col sm:flex-row gap-4 items-center relative overflow-hidden"
                >
                  {/* Item Image */}
                  <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 border border-[#FADDE1] bg-baby-pink/10">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex-grow flex flex-col text-center sm:text-left">
                    <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400">
                      {item.category}
                    </span>
                    <h3 className="font-cursive text-lg font-bold text-[#4A3538] mt-0.5">
                      {item.name}
                    </h3>
                    
                    {/* Render customized details pill row */}
                    {renderCustomizationDetails(item)}

                    {/* Delivery Date banner */}
                    <div className="inline-flex items-center gap-1.5 text-[10px] text-[#B8C9A8] font-bold mt-2 self-center sm:self-start">
                      <Calendar className="w-3.5 h-3.5 text-[#B8C9A8]" />
                      <span>Delivery: {item.customizations.deliveryDate}</span>
                    </div>
                  </div>

                  {/* Quantity and Price */}
                  <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-start w-full sm:w-auto gap-4 pt-4 sm:pt-0 border-t border-[#FADDE1]/30 sm:border-0 shrink-0">
                    
                    {/* Price calculation */}
                    <div className="flex flex-col text-left sm:text-right">
                      <span className="text-[10px] text-slate-400">Price</span>
                      <span className="font-sans font-bold text-deep-rose text-base">₹{item.price * item.quantity}</span>
                      {item.quantity > 1 && (
                        <span className="text-[9px] text-slate-400 font-sans">₹{item.price} each</span>
                      )}
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center border border-[#FADDE1] rounded-full bg-white">
                      <button
                        onClick={() => updateQuantity(item.cartId, item.quantity - 1)}
                        className="px-2.5 py-1 text-slate-500 hover:text-deep-rose transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold text-[#4A3538] w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.cartId, item.quantity + 1)}
                        className="px-2.5 py-1 text-slate-500 hover:text-deep-rose transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    {/* Remove Action */}
                    <button
                      onClick={() => removeItem(item.cartId)}
                      className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                      aria-label="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                  </div>

                </div>
              ))}
            </div>

            {/* Right Column: Order Summary Sidebar (4 cols) */}
            <div className="lg:col-span-4 bg-white/40 border border-[#FADDE1]/50 rounded-3xl p-6 shadow-sm backdrop-blur-sm self-start flex flex-col gap-6">
              
              <h2 className="font-cursive text-xl font-bold text-[#4A3538] border-b border-[#FADDE1]/50 pb-3">
                Order Summary
              </h2>

              <div className="flex flex-col gap-3 font-sans text-xs">
                
                <div className="flex justify-between text-slate-500">
                  <span>Cart Subtotal</span>
                  <span className="font-bold text-[#4A3538]">₹{subtotal}</span>
                </div>

                <div className="flex justify-between text-slate-500">
                  <span>Delivery Fee (Flat)</span>
                  <span className="font-bold text-[#4A3538]">₹{deliveryFee}</span>
                </div>

                <div className="border-t border-[#FADDE1]/50 pt-3 flex justify-between text-sm font-bold text-[#4A3538]">
                  <span>Total Bill</span>
                  <span className="text-lg text-deep-rose">₹{grandTotal}</span>
                </div>

              </div>

              {/* Checkout Action */}
              <Link
                href="/checkout"
                className="w-full bg-gradient-to-r from-blush-rose to-deep-rose hover:from-deep-rose hover:to-blush-rose text-white font-bold py-4 rounded-full text-xs shadow-md shadow-rose-900/10 flex items-center justify-center gap-2 transition-all duration-300 active:scale-95"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              {/* Extra reassurance badges */}
              <div className="border-t border-[#FADDE1]/30 pt-4 flex flex-col gap-2.5 text-[10px] text-slate-400 font-sans text-center">
                <span className="flex items-center gap-1.5 justify-center">
                  <Heart className="w-3.5 h-3.5 text-[#B8C9A8] shrink-0" />
                  <span>Handcrafted fresh right before delivery.</span>
                </span>
                <span className="text-[9px]">Orders must be placed at least 24h in advance.</span>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  )
}
