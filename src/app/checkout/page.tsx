"use client"

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ShoppingBag, ArrowRight, Heart, Calendar, Clock, MapPin, User, Mail, Phone, CreditCard } from 'lucide-react'
import { useCartStore } from '@/store/useCartStore'

export default function CheckoutPage() {
  const router = useRouter()
  const [mounted, setMounted] = useState(false)
  const { items, getCartTotal, clearCart } = useCartStore()

  // Form States
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [deliveryDate, setDeliveryDate] = useState('')
  const [timeSlot, setTimeSlot] = useState('10 AM - 1 PM')
  const [notes, setNotes] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    setMounted(true)
    // If cart is empty and mounted, redirect to cart page
    if (mounted && items.length === 0) {
      router.push('/cart')
    }
  }, [mounted, items, router])

  if (!mounted || items.length === 0) {
    return (
      <div className="min-h-[500px] flex items-center justify-center bg-[#FFF8F3]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blush-rose/30 border-t-deep-rose rounded-full animate-spin" />
          <p className="text-xs text-slate-400">Loading checkout details...</p>
        </div>
      </div>
    )
  }

  const subtotal = getCartTotal()
  const deliveryFee = 100 // flat dummy delivery fee
  const grandTotal = subtotal + deliveryFee

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Generate fake order ID FP-XXXXX (e.g. FP-84729)
    const randomDigits = Math.floor(10000 + Math.random() * 90000)
    const orderId = `FP-${randomDigits}`

    // Compile order details
    const orderSummary = {
      orderId,
      customer: { name, email, phone, address },
      delivery: { date: deliveryDate, timeSlot, notes },
      items: items.map(item => ({
        name: item.name,
        price: item.price,
        quantity: item.quantity,
        customizations: item.customizations,
        image: item.image
      })),
      totals: { subtotal, deliveryFee, grandTotal }
    }

    // Save to sessionStorage for /order-confirmed page
    sessionStorage.setItem('lastOrderSummary', JSON.stringify(orderSummary))

    setTimeout(() => {
      // Clear cart
      clearCart()
      setIsSubmitting(false)
      // Redirect to thank you page
      router.push('/order-confirmed')
    }, 1500)
  }

  const timeSlots = [
    '10 AM - 1 PM (Morning Delivery)',
    '1 PM - 4 PM (Afternoon Delivery)',
    '4 PM - 7 PM (Evening Delivery)',
    '7 PM - 10 PM (Night Delivery)',
  ]

  return (
    <div className="font-sans bg-[#FFF8F3] text-[#4A3538] py-12">
      <div className="max-w-6xl mx-auto px-6">
        
        <h1 className="font-cursive text-3xl md:text-4xl font-bold text-deep-rose mb-10 text-center">
          Place Your Order 🌸
        </h1>

        <form onSubmit={handlePlaceOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Customer Details & Shipping Form (8 cols) */}
          <div className="lg:col-span-8 bg-white/40 border border-[#FADDE1]/50 rounded-[36px] p-6 md:p-10 shadow-pink-glow backdrop-blur-sm flex flex-col gap-6">
            
            <h2 className="font-cursive text-2xl font-bold text-deep-rose border-b border-[#FADDE1]/50 pb-3 flex items-center gap-2">
              <User className="w-5 h-5 text-deep-rose" />
              <span>Contact Details</span>
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Full Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Full Name *</label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Priyanshu Bajaj"
                    className="w-full bg-white border border-[#FADDE1] rounded-full pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-deep-rose shadow-sm"
                  />
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              {/* Phone Number */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">WhatsApp / Phone *</label>
                <div className="relative">
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +91 9876543210"
                    className="w-full bg-white border border-[#FADDE1] rounded-full pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-deep-rose shadow-sm"
                  />
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>

            {/* Email Address */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Email Address *</label>
              <div className="relative">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. hello@avadhbajaj.com"
                  className="w-full bg-white border border-[#FADDE1] rounded-full pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-deep-rose shadow-sm"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>

            {/* Delivery Details */}
            <h2 className="font-cursive text-2xl font-bold text-deep-rose border-b border-[#FADDE1]/50 pb-3 mt-4 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-deep-rose" />
              <span>Delivery Details</span>
            </h2>

            {/* Delivery Address */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Delivery Address *</label>
              <div className="relative flex items-start">
                <textarea
                  required
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Street address, apartment, sector details in Indore"
                  className="w-full bg-white border border-[#FADDE1] rounded-[20px] pl-10 pr-4 py-3 text-xs focus:outline-none focus:border-deep-rose shadow-sm resize-none"
                />
                <MapPin className="w-4 h-4 text-slate-400 absolute left-3.5 top-4" />
              </div>
            </div>

            {/* Delivery Date & Time slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Date */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Delivery Date *</label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full bg-white border border-[#FADDE1] rounded-full px-6 py-3 text-xs text-[#4A3538] font-bold focus:outline-none focus:border-deep-rose cursor-pointer shadow-sm"
                  />
                </div>
              </div>

              {/* Time Slot */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Preferred Time Slot *</label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full bg-white border border-[#FADDE1] rounded-full px-6 py-3 text-xs text-[#4A3538] font-bold focus:outline-none focus:border-deep-rose cursor-pointer shadow-sm"
                >
                  {timeSlots.map(slot => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Baker Notes */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Special Instructions for Priya (Optional)</label>
              <textarea
                rows={2}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g. Please make the flowers lavender instead of pink, less sugar, eggless sponge details, etc."
                className="w-full bg-white border border-[#FADDE1] rounded-[20px] px-6 py-3 text-xs focus:outline-none focus:border-deep-rose shadow-sm resize-none"
              />
            </div>

            {/* Payment Warning */}
            <div className="bg-[#FFF8F3] border border-[#FADDE1] rounded-2xl p-4 flex gap-3 text-xs mt-4">
              <CreditCard className="w-5 h-5 text-deep-rose shrink-0" />
              <div className="flex flex-col gap-1">
                <span className="font-bold text-[#4A3538]">Cash on Delivery / UPI Transfer</span>
                <p className="text-[11px] text-slate-500 leading-relaxed font-sans">
                  This is a **storefront demo**. No payment gateway is attached. Priya will contact you on WhatsApp to confirm details and collect payment via UPI once you place the order.
                </p>
              </div>
            </div>

          </div>

          {/* RIGHT: Order Summary Sidebar (4 cols) */}
          <div className="lg:col-span-4 bg-white/40 border border-[#FADDE1]/50 rounded-[30px] p-6 shadow-pink-glow backdrop-blur-sm self-start flex flex-col gap-6">
            
            <h2 className="font-cursive text-xl font-bold text-[#4A3538] border-b border-[#FADDE1]/50 pb-3">
              Your Order
            </h2>

            {/* Line Items Preview */}
            <div className="flex flex-col gap-4 max-h-[220px] overflow-y-auto no-scrollbar border-b border-[#FADDE1]/30 pb-4">
              {items.map(item => (
                <div key={item.cartId} className="flex gap-3 items-center justify-between text-xs">
                  <div className="flex gap-2.5 items-center">
                    <div className="w-10 h-10 rounded-lg overflow-hidden border border-[#FADDE1] shrink-0 bg-baby-pink/10">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-semibold line-clamp-1">{item.name}</span>
                      <span className="text-[10px] text-slate-400">Qty: {item.quantity} · {item.customizations.weight}</span>
                    </div>
                  </div>
                  <span className="font-bold text-deep-rose shrink-0">₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            {/* Bill Summary */}
            <div className="flex flex-col gap-3 font-sans text-xs">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span>
                <span className="font-bold text-[#4A3538]">₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Delivery Charge (Flat)</span>
                <span className="font-bold text-[#4A3538]">₹{deliveryFee}</span>
              </div>
              <div className="border-t border-[#FADDE1]/50 pt-3 flex justify-between text-sm font-bold text-[#4A3538]">
                <span>Total Amount</span>
                <span className="text-lg text-deep-rose">₹{grandTotal}</span>
              </div>
            </div>

            {/* Action Place Order */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-blush-rose to-deep-rose hover:from-deep-rose hover:to-blush-rose text-white font-bold py-4 rounded-full text-xs shadow-md shadow-rose-900/10 flex items-center justify-center gap-2 transition-all duration-300 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <span>Place Order (Demo)</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Reassurance */}
            <div className="border-t border-[#FADDE1]/30 pt-4 flex flex-col gap-2.5 text-[10px] text-slate-400 font-sans text-center">
              <span className="flex items-center gap-1.5 justify-center">
                <Heart className="w-3.5 h-3.5 text-[#B8C9A8] shrink-0" />
                <span>Handcrafted fresh right before delivery.</span>
              </span>
            </div>

          </div>

        </form>

      </div>
    </div>
  )
}
