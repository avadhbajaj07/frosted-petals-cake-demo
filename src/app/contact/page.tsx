"use client"

import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, Check } from 'lucide-react'

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
      setName('')
      setEmail('')
      setMessage('')
      setTimeout(() => setSubmitted(false), 3000)
    }, 1000)
  }

  return (
    <div className="font-sans bg-[#FFF8F3] text-[#4A3538] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#B8C9A8] font-bold px-3 py-1 bg-white border border-[#FADDE1] rounded-full">
            Say Hello
          </span>
          <h1 className="font-cursive text-4xl md:text-5xl font-bold text-deep-rose mt-4 mb-4">
            Contact Our Kitchen
          </h1>
          <p className="text-[#4A3538]/70 text-xs sm:text-sm md:text-base leading-relaxed">
            Have questions about cake sizes, delivery, or custom designs? Send us a message or chat with us on WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Contact Cards & Info (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Info Cards */}
            <div className="bg-white/40 border border-[#FADDE1]/50 rounded-[30px] p-6 shadow-sm backdrop-blur-sm flex flex-col gap-6">
              
              <h2 className="font-cursive text-2xl font-bold text-deep-rose border-b border-[#FADDE1]/40 pb-3">
                Details & Hours
              </h2>

              <div className="flex flex-col gap-5 text-xs sm:text-sm text-[#4A3538]/90">
                {/* Location */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-2xl bg-baby-pink/30 text-deep-rose shrink-0 shadow-sm">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold">Home Bakery Location</span>
                    <span className="text-slate-500 mt-0.5">Geeta Bhawan Area, Indore, MP, India</span>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-2xl bg-baby-pink/30 text-deep-rose shrink-0 shadow-sm">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold">WhatsApp / Mobile</span>
                    <a href="https://wa.me/918878933778" target="_blank" rel="noopener noreferrer" className="text-deep-rose hover:underline mt-0.5 font-sans font-bold">
                      +91 8878933778
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-3.5">
                  <div className="p-2.5 rounded-2xl bg-baby-pink/30 text-deep-rose shrink-0 shadow-sm">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold">Email Support</span>
                    <a href="mailto:hello@frostedpetals.com" className="text-[#4A3538]/80 hover:text-deep-rose mt-0.5">
                      hello@frostedpetals.com
                    </a>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-start gap-3.5 border-t border-[#FADDE1]/30 pt-5 mt-2">
                  <div className="p-2.5 rounded-2xl bg-baby-pink/30 text-deep-rose shrink-0 shadow-sm">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold">Baking & Delivery Hours</span>
                    <span className="text-slate-500 mt-1">Monday - Saturday: 9:00 AM - 9:00 PM</span>
                    <span className="text-slate-500 mt-0.5">Sunday: 10:00 AM - 6:00 PM</span>
                  </div>
                </div>

              </div>

            </div>

            {/* Map Placeholder */}
            <div className="bg-white/40 border border-[#FADDE1]/50 rounded-[30px] p-4 shadow-sm backdrop-blur-sm relative overflow-hidden flex flex-col gap-3">
              <div className="aspect-[16/9] w-full rounded-2xl bg-baby-pink/20 relative overflow-hidden border border-[#FADDE1] flex items-center justify-center text-center p-6">
                {/* Simulated cute pastel map texture */}
                <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#d4738a_1px,transparent_1px)] [background-size:16px_16px]" />
                <div className="flex flex-col items-center gap-2">
                  <span className="text-2xl animate-float">📍</span>
                  <span className="text-xs font-bold text-[#4A3538]">Frosted Petals Boutique Kitchen</span>
                  <span className="text-[10px] text-slate-400">Geeta Bhawan Square, Indore</span>
                </div>
              </div>
              <span className="text-[10px] text-center text-slate-400 font-sans">Self-pickup available on checkout</span>
            </div>

          </div>

          {/* RIGHT: Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-white/40 border border-[#FADDE1]/50 rounded-[36px] p-6 md:p-10 shadow-pink-glow backdrop-blur-sm flex flex-col gap-6">
            
            <h2 className="font-cursive text-2xl font-bold text-deep-rose border-b border-[#FADDE1]/40 pb-3">
              Send an Inquiry
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-sans text-xs">
              
              {/* Name */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Your Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Rohan Malhotra"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-white border border-[#FADDE1] rounded-full px-6 py-3.5 text-xs focus:outline-none focus:border-deep-rose shadow-sm"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. rohan@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white border border-[#FADDE1] rounded-full px-6 py-3.5 text-xs focus:outline-none focus:border-deep-rose shadow-sm"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">How can we help? *</label>
                <textarea
                  required
                  rows={5}
                  placeholder="Tell us about your celebration date, guest count, or any queries..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="w-full bg-white border border-[#FADDE1] rounded-[24px] px-6 py-3.5 text-xs focus:outline-none focus:border-deep-rose shadow-sm resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || submitted}
                className={`w-full bg-gradient-to-r from-blush-rose to-deep-rose hover:from-deep-rose hover:to-blush-rose text-white font-bold py-4 rounded-full text-xs shadow-md shadow-rose-900/10 flex items-center justify-center gap-2 transition-all duration-300 ${
                  submitted ? 'bg-emerald-500 shadow-emerald-100' : ''
                } active:scale-95 disabled:opacity-75`}
              >
                {isSubmitting ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : submitted ? (
                  <>
                    <Check className="w-4.5 h-4.5" />
                    <span>Inquiry Sent Successfully!</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>

            </form>

          </div>

        </div>

      </div>
    </div>
  )
}
