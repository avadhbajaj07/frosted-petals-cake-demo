"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { CheckCircle, Heart, Calendar, Clock, MapPin, User, ArrowRight, ShoppingBag, Phone } from 'lucide-react'

interface OrderSummary {
  orderId: string
  customer: { name: string; email: string; phone: string; address: string }
  delivery: { date: string; timeSlot: string; notes?: string }
  items: Array<{
    name: string
    price: number
    quantity: number
    customizations: {
      weight: string
      flavor: string
      shape: string
      eggless: boolean
      message?: string
      candles: boolean
      candleQuantity: number
      toppers: { photo: boolean; flowers: boolean; goldLeaf: boolean; figurine: boolean }
      deliveryDate: string
    }
    image: string
  }>
  totals: { subtotal: number; deliveryFee: number; grandTotal: number }
}

export default function OrderConfirmedPage() {
  const [mounted, setMounted] = useState(false)
  const [order, setOrder] = useState<OrderSummary | null>(null)

  useEffect(() => {
    setMounted(true)
    const stored = sessionStorage.getItem('lastOrderSummary')
    if (stored) {
      setOrder(JSON.parse(stored))
    }
  }, [])

  if (!mounted) {
    return (
      <div className="min-h-[500px] flex items-center justify-center bg-[#FFF8F3]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blush-rose/30 border-t-deep-rose rounded-full animate-spin" />
          <p className="text-xs text-slate-400">Loading order summary...</p>
        </div>
      </div>
    )
  }

  // Helper: render customizations details
  const renderCustomizationDetails = (item: any) => {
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
      <div className="flex flex-wrap gap-x-2 gap-y-0.5 mt-1 text-[10px] text-slate-400 font-sans">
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
      <div className="max-w-3xl mx-auto px-6">
        
        {order ? (
          /* Confirmation details */
          <div className="flex flex-col gap-8 animate-fade-in-up">
            
            {/* Success Box */}
            <div className="bg-white/40 border border-[#FADDE1] rounded-[36px] p-8 text-center shadow-pink-glow backdrop-blur-sm flex flex-col items-center gap-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-baby-pink/30 rounded-full blur-[70px] pointer-events-none" />
              
              <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-200 flex items-center justify-center text-emerald-600 shadow-sm">
                <CheckCircle className="w-8 h-8" />
              </div>

              <span className="text-[10px] uppercase font-bold tracking-widest text-[#B8C9A8]">Order Confirmed</span>
              <h1 className="font-cursive text-3xl md:text-4xl font-bold text-deep-rose leading-tight">
                Thank You For Your Order!
              </h1>
              <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed font-sans">
                Your order **{order.orderId}** has been recorded successfully in our demo database. Priya Malhotra will reach out to you on WhatsApp to confirm delivery details.
              </p>
              
              {/* WhatsApp CTA */}
              <a
                href={`https://wa.me/918878933778?text=${encodeURIComponent(
                  `Hi Priya, I just placed a demo order ${order.orderId} for my celebration on avadhbajaj.com!`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 bg-[#25D366] hover:bg-[#20ba59] text-white font-bold px-6 py-3 rounded-full text-xs shadow-md flex items-center gap-1.5 transition-all duration-300"
              >
                <Phone className="w-3.5 h-3.5 fill-white" />
                <span>Confirm on WhatsApp</span>
              </a>
            </div>

            {/* Receipt Summary Card */}
            <div className="bg-white/40 border border-[#FADDE1]/50 rounded-[30px] p-6 md:p-8 shadow-sm backdrop-blur-sm flex flex-col gap-6">
              
              <div className="flex items-center justify-between border-b border-[#FADDE1]/40 pb-4">
                <span className="text-sm font-bold text-[#4A3538] uppercase tracking-wider">Receipt Summary</span>
                <span className="font-mono text-xs font-bold text-slate-500">Order ID: {order.orderId}</span>
              </div>

              {/* Items Column */}
              <div className="flex flex-col gap-4 border-b border-[#FADDE1]/30 pb-6">
                {order.items.map((item, idx) => (
                  <div key={idx} className="flex gap-4 items-center justify-between">
                    <div className="flex gap-3 items-center">
                      <div className="w-12 h-12 rounded-xl overflow-hidden border border-[#FADDE1] shrink-0 bg-baby-pink/10">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-xs font-bold text-[#4A3538] leading-tight">{item.name}</span>
                        <span className="text-[10px] text-slate-400 mt-0.5">Quantity: {item.quantity}</span>
                        {renderCustomizationDetails(item)}
                      </div>
                    </div>
                    <span className="font-sans font-bold text-deep-rose text-xs shrink-0">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Delivery and Customer details */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-b border-[#FADDE1]/30 pb-6 text-xs text-[#4A3538]/90">
                
                {/* Delivery */}
                <div className="flex flex-col gap-2.5">
                  <span className="font-bold text-deep-rose uppercase tracking-wider text-[10px]">Delivery Slot</span>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#B8C9A8]" />
                    <span>{order.delivery.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#B8C9A8]" />
                    <span>{order.delivery.timeSlot}</span>
                  </div>
                  {order.delivery.notes && (
                    <p className="text-[10px] text-slate-400 italic bg-baby-pink/10 p-2 rounded-lg mt-1 font-sans">
                      Note: "{order.delivery.notes}"
                    </p>
                  )}
                </div>

                {/* Customer */}
                <div className="flex flex-col gap-2">
                  <span className="font-bold text-deep-rose uppercase tracking-wider text-[10px]">Deliver To</span>
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4 text-[#B8C9A8]" />
                    <span className="font-semibold">{order.customer.name}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-4 h-4 text-[#B8C9A8] shrink-0 mt-0.5" />
                    <span>{order.customer.address}</span>
                  </div>
                </div>

              </div>

              {/* Totals */}
              <div className="flex flex-col gap-2.5 font-sans text-xs max-w-xs ml-auto w-full">
                <div className="flex justify-between text-slate-500">
                  <span>Subtotal</span>
                  <span className="font-bold text-[#4A3538]">₹{order.totals.subtotal}</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Delivery Charge</span>
                  <span className="font-bold text-[#4A3538]">₹{order.totals.deliveryFee}</span>
                </div>
                <div className="border-t border-[#FADDE1]/50 pt-2.5 flex justify-between text-sm font-extrabold text-[#4A3538]">
                  <span>Amount Paid</span>
                  <span className="text-lg text-deep-rose">₹{order.totals.grandTotal}</span>
                </div>
              </div>

            </div>

            {/* Back Button */}
            <div className="text-center">
              <Link
                href="/shop"
                className="inline-flex items-center gap-1.5 bg-gradient-to-r from-blush-rose to-deep-rose hover:from-deep-rose hover:to-blush-rose text-white font-bold px-8 py-3.5 rounded-full text-xs shadow-md transition-all duration-300"
              >
                <span>Continue Shopping</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>
        ) : (
          /* Stale route fallback */
          <div className="max-w-md mx-auto bg-white/40 border border-[#FADDE1]/50 rounded-[32px] p-10 text-center shadow-pink-glow backdrop-blur-sm">
            <span className="w-16 h-16 rounded-full bg-baby-pink/30 flex items-center justify-center text-[#D4738A] mx-auto text-2xl mb-6">
              🧁
            </span>
            <h2 className="font-cursive text-xl font-bold text-[#4A3538] mb-2">
              No Active Order Found
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed mb-8 font-sans">
              We couldn\'t find any recent orders placed in this session. Let\'s head back to the main shop to design a custom cake.
            </p>
            <Link
              href="/shop"
              className="bg-gradient-to-r from-blush-rose to-deep-rose hover:from-deep-rose hover:to-blush-rose text-white font-bold px-8 py-3.5 rounded-full text-xs shadow-md transition-all duration-300 flex items-center justify-center gap-1.5"
            >
              <span>Explore Cakes Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        )}

      </div>
    </div>
  )
}
