"use client"

import { useState } from 'react'
import { Sparkles, Send, Check, Upload, HelpCircle } from 'lucide-react'

export default function CustomOrderPage() {
  // Form States
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [deliveryDate, setDeliveryDate] = useState('')
  const [occasion, setOccasion] = useState('Birthday')
  const [guestCount, setGuestCount] = useState('10-20')
  const [eggless, setEggless] = useState('Yes')
  const [designNotes, setDesignNotes] = useState('')
  const [flavorNotes, setFlavorNotes] = useState('')
  const [budget, setBudget] = useState('1500-2500')
  const [fileName, setFileName] = useState('')

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name)
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    setTimeout(() => {
      setIsSubmitting(false)
      setSubmitted(true)
      // Reset form
      setName('')
      setPhone('')
      setEmail('')
      setDeliveryDate('')
      setDesignNotes('')
      setFlavorNotes('')
      setFileName('')
      setTimeout(() => setSubmitted(false), 3000)
    }, 1500)
  }

  const occasions = ['Birthday', 'Anniversary', 'Wedding', 'Baby Shower', 'Corporate Event', 'Other Celebration']
  const guestRanges = ['Less than 10', '10-20 guests', '20-40 guests', '40-70 guests', '70+ guests (Grand Multi-Tier)']
  const budgets = ['Under ₹1500', '₹1500 - ₹3000', '₹3000 - ₹5000', '₹5000+', 'Bespoke (No limit)']

  return (
    <div className="font-sans bg-[#FFF8F3] text-[#4A3538] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <span className="text-xs uppercase tracking-widest text-[#B8C9A8] font-bold px-3 py-1 bg-white border border-[#FADDE1] rounded-full">
            Bespoke Art
          </span>
          <h1 className="font-cursive text-4xl md:text-5xl font-bold text-deep-rose mt-4 mb-4">
            Design Your Own Cake
          </h1>
          <p className="text-[#4A3538]/70 text-xs sm:text-sm md:text-base leading-relaxed">
            Have a unique theme, color scheme, or a Pinterest reference? Tell us about your dream cake, and Priya will sketch and quote it for you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Guidelines & Details (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Guidelines Card */}
            <div className="bg-white/40 border border-[#FADDE1]/50 rounded-[30px] p-6 shadow-sm backdrop-blur-sm flex flex-col gap-6">
              
              <h2 className="font-cursive text-2xl font-bold text-deep-rose border-b border-[#FADDE1]/40 pb-3 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-deep-rose" />
                <span>Baking Guidelines</span>
              </h2>

              <ul className="flex flex-col gap-4 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                <li>
                  <strong className="text-[#4A3538]">1. Lead Times:</strong> Custom order requests must be submitted at least **48 to 72 hours** prior to the event date to allow sketch approvals and custom mold prep.
                </li>
                <li>
                  <strong className="text-[#4A3538]">2. Handcrafted Sponges:</strong> Like our catalog, custom cakes are available in 100% eggless/vegetarian options.
                </li>
                <li>
                  <strong className="text-[#4A3538]">3. Reference Photos:</strong> You can upload standard image references (cakes, invitations, mood boards) so we match the color theme exactly.
                </li>
                <li>
                  <strong className="text-[#4A3538]">4. Quotation & Approvals:</strong> Priya will contact you via WhatsApp with a custom sketch and price breakdown within 12 hours of submitting this form.
                </li>
              </ul>

            </div>

            {/* Custom Support Banner */}
            <div className="bg-gradient-to-tr from-[#FADDE1]/80 to-[#FFF8F3] border border-[#FADDE1] rounded-[30px] p-6 shadow-pink-glow text-center">
              <span className="text-2xl animate-float">👩‍🍳</span>
              <h3 className="font-cursive text-lg font-bold text-deep-rose mt-2">Baking Consultation</h3>
              <p className="text-[11px] text-slate-500 leading-relaxed mt-2 font-sans">
                Prefer to talk directly? Click below to start an interactive consultation on WhatsApp. Share drawings, details, or voices.
              </p>
              <a
                href="https://wa.me/918878933778?text=Hi%20Priya!%20I\'m%20interested%20in%20ordering%20a%20fully%20custom%20cake%20for%20an%20upcoming%20celebration."
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex bg-deep-rose hover:bg-rose-700 text-white font-bold px-6 py-2.5 rounded-full text-xs transition-colors shadow-sm"
              >
                WhatsApp Inquiry
              </a>
            </div>

          </div>

          {/* RIGHT: Bespoke Inquiry Form (7 cols) */}
          <div className="lg:col-span-7 bg-white/40 border border-[#FADDE1]/50 rounded-[36px] p-6 md:p-10 shadow-pink-glow backdrop-blur-sm flex flex-col gap-6">
            
            <h2 className="font-cursive text-2xl font-bold text-deep-rose border-b border-[#FADDE1]/40 pb-3">
              Custom Cake Specifications
            </h2>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4 font-sans text-xs">
              
              {/* Contact info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Shikha Bajaj"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-white border border-[#FADDE1] rounded-full px-5 py-3 text-xs focus:outline-none focus:border-deep-rose shadow-sm"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">WhatsApp / Mobile *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +91 8878933778"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-white border border-[#FADDE1] rounded-full px-5 py-3 text-xs focus:outline-none focus:border-deep-rose shadow-sm"
                  />
                </div>
              </div>

              {/* Delivery date & Occasion */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Celebration Date *</label>
                  <input
                    type="date"
                    required
                    value={deliveryDate}
                    onChange={(e) => setDeliveryDate(e.target.value)}
                    className="w-full bg-white border border-[#FADDE1] rounded-full px-5 py-3 text-xs text-[#4A3538] font-bold focus:outline-none focus:border-deep-rose shadow-sm cursor-pointer"
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Occasion *</label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full bg-white border border-[#FADDE1] rounded-full px-5 py-3 text-xs text-[#4A3538] font-bold focus:outline-none focus:border-deep-rose shadow-sm cursor-pointer"
                  >
                    {occasions.map(o => (
                      <option key={o} value={o}>{o}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Guest Servings & Eggless */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Servings Needed (Guest Count) *</label>
                  <select
                    value={guestCount}
                    onChange={(e) => setGuestCount(e.target.value)}
                    className="w-full bg-white border border-[#FADDE1] rounded-full px-5 py-3 text-xs text-[#4A3538] font-bold focus:outline-none focus:border-deep-rose shadow-sm cursor-pointer"
                  >
                    {guestRanges.map(g => (
                      <option key={g} value={g}>{g}</option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">100% Eggless Sponges? *</label>
                  <div className="grid grid-cols-2 gap-2">
                    {['Yes', 'No'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setEggless(opt)}
                        className={`py-3 rounded-full text-xs font-bold border transition-all ${
                          eggless === opt
                            ? 'bg-deep-rose text-white border-deep-rose'
                            : 'bg-white border-[#FADDE1] text-[#4A3538]'
                        }`}
                      >
                        {opt === 'Yes' ? 'Yes 🌱' : 'No 🥚'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Flavor Preference */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Flavor Preferences (Describe or select from catalog)</label>
                <input
                  type="text"
                  placeholder="e.g. Vanilla with raspberry compote, or dark chocolate hazelnut..."
                  value={flavorNotes}
                  onChange={(e) => setFlavorNotes(e.target.value)}
                  className="w-full bg-white border border-[#FADDE1] rounded-full px-6 py-3.5 text-xs focus:outline-none focus:border-deep-rose shadow-sm"
                />
              </div>

              {/* Design Theme description */}
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Design Theme & Details *</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Describe your theme: colors, shapes, cake message, custom topper requests, or overall Pinterest aesthetic..."
                  value={designNotes}
                  onChange={(e) => setDesignNotes(e.target.value)}
                  className="w-full bg-white border border-[#FADDE1] rounded-[24px] px-6 py-3.5 text-xs focus:outline-none focus:border-deep-rose shadow-sm resize-none"
                />
              </div>

              {/* Upload Reference Photo & Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                
                {/* Photo Upload */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Upload Reference Image (Optional)</label>
                  <label className="w-full bg-white border border-dashed border-[#FADDE1] hover:border-deep-rose rounded-full px-5 py-3 text-xs text-slate-400 hover:text-deep-rose flex items-center justify-between cursor-pointer transition-colors shadow-sm">
                    <span className="truncate">{fileName || 'Choose image file...'}</span>
                    <Upload className="w-4 h-4 shrink-0 text-slate-400" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Budget */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Target Budget Range *</label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full bg-white border border-[#FADDE1] rounded-full px-5 py-3 text-xs text-[#4A3538] font-bold focus:outline-none focus:border-deep-rose shadow-sm cursor-pointer"
                  >
                    {budgets.map(b => (
                      <option key={b} value={b}>{b}</option>
                    ))}
                  </select>
                </div>

              </div>

              {/* Submit Custom Order */}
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
                    <span>Inquiry Submitted!</span>
                  </>
                ) : (
                  <>
                    <span>Submit Custom Inquiry</span>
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
