"use client"

import { useState } from 'react'
import { Plus, Minus, ChevronDown, Sparkles } from 'lucide-react'

interface FaqItem {
  question: string
  answer: string | React.ReactNode
}

export default function FaqPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index)
  }

  const faqData: FaqItem[] = [
    {
      question: 'What is your cake sizing guide? How much should I order?',
      answer: (
        <div className="flex flex-col gap-3 font-sans">
          <p>Here is our recommended sizing chart for custom celebration cakes based on average portion servings:</p>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse border border-[#FADDE1]/50">
              <thead>
                <tr className="bg-baby-pink/30 text-deep-rose font-bold">
                  <th className="p-2 border border-[#FADDE1]/50">Weight</th>
                  <th className="p-2 border border-[#FADDE1]/50">Servings (Party Slices)</th>
                  <th className="p-2 border border-[#FADDE1]/50">Best For</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-2 border border-[#FADDE1]/50 font-bold">0.5 kg</td>
                  <td className="p-2 border border-[#FADDE1]/50">4 - 6 portions</td>
                  <td className="p-2 border border-[#FADDE1]/50">Intimate family gatherings, dinner table</td>
                </tr>
                <tr className="bg-[#FFF8F3]/55">
                  <td className="p-2 border border-[#FADDE1]/50 font-bold">1.0 kg</td>
                  <td className="p-2 border border-[#FADDE1]/50">8 - 12 portions</td>
                  <td className="p-2 border border-[#FADDE1]/50">Standard birthday parties, small groups</td>
                </tr>
                <tr>
                  <td className="p-2 border border-[#FADDE1]/50 font-bold">1.5 kg</td>
                  <td className="p-2 border border-[#FADDE1]/50">12 - 18 portions</td>
                  <td className="p-2 border border-[#FADDE1]/50">Larger family reunions, friends get-together</td>
                </tr>
                <tr className="bg-[#FFF8F3]/55">
                  <td className="p-2 border border-[#FADDE1]/50 font-bold">2.0 kg</td>
                  <td className="p-2 border border-[#FADDE1]/50">18 - 25 portions</td>
                  <td className="p-2 border border-[#FADDE1]/50">Milestone anniversaries, double-tier cakes</td>
                </tr>
                <tr>
                  <td className="p-2 border border-[#FADDE1]/50 font-bold">3.0 kg</td>
                  <td className="p-2 border border-[#FADDE1]/50">30 - 45 portions</td>
                  <td className="p-2 border border-[#FADDE1]/50">Large corporate events, mini wedding events</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      ),
    },
    {
      question: 'How do you bake eggless cakes? Are they soft?',
      answer: 'Yes! All our eggless cakes are extremely soft and moist. Instead of commercial egg substitutes or gelatins, we use our signature recipe blending organic condensed milk, whipped yogurt, and home-fermented milk vinegars. This creates the exact same structure, loft, and silky crumb as standard sponge cakes. We bake in separated pans to guarantee 100% vegetarian safety.',
    },
    {
      question: 'How far in advance do I need to book my cake?',
      answer: 'For standard cakes, cupcakes, and dessert boxes in our shop menu, we require at least 24 hours notice. For complex designer cakes, geode cakes, or multi-tier wedding cakes, we recommend ordering 2 to 3 days in advance as structural elements like chocolate models, sugar flowers, and dry piping take time to cure and set.',
    },
    {
      question: 'Where do you deliver in Indore? What are the charges?',
      answer: 'We cover all primary locations in Indore (including Vijay Nagar, Palasia, Saket, Rajendra Nagar, Geeta Bhawan, and Bypass roads). We charge a flat ₹100 delivery fee on standard orders. The delivery is carried out in specialized secure boxes to ensure your cake does not slide or melt. Self-pickup is also available from our kitchen in Geeta Bhawan.',
    },
    {
      question: 'What is your refund and cancellation policy?',
      answer: 'Since all our cakes are custom-baked to order, cancellations made at least 24 hours prior to the scheduled delivery date are eligible for a full refund or credit. Cancellations made within 24 hours of delivery cannot be refunded, as raw ingredients have already been processed and the design work is underway.',
    },
  ]

  return (
    <div className="font-sans bg-[#FFF8F3] text-[#4A3538] py-12 md:py-16">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-[#B8C9A8] font-bold px-3 py-1 bg-white border border-[#FADDE1] rounded-full">
            Help Hub
          </span>
          <h1 className="font-cursive text-4xl md:text-5xl font-bold text-deep-rose mt-4 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-[#4A3538]/70 text-xs sm:text-sm md:text-base leading-relaxed">
            Everything you need to know about portions, vegetarian recipes, delivery slots, and booking policies.
          </p>
        </div>

        {/* Accordions */}
        <div className="flex flex-col gap-4">
          {faqData.map((faq, idx) => {
            const isOpen = openIndex === idx
            return (
              <div
                key={idx}
                className="bg-white/40 border border-[#FADDE1]/50 rounded-3xl p-5 md:p-6 shadow-sm backdrop-blur-sm transition-all duration-300"
              >
                {/* Accordion Header */}
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full flex items-center justify-between text-left gap-4 font-sans font-bold text-sm md:text-base text-[#4A3538] hover:text-deep-rose transition-colors duration-200"
                >
                  <span>{faq.question}</span>
                  <span className={`p-1.5 rounded-full bg-baby-pink/30 text-deep-rose transition-transform duration-300 ${
                    isOpen ? 'rotate-180 bg-deep-rose text-white' : ''
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>

                {/* Accordion Body */}
                {isOpen && (
                  <div className="mt-4 pt-4 border-t border-[#FADDE1]/30 text-xs sm:text-sm text-slate-500 leading-relaxed animate-fade-in-up">
                    {faq.answer}
                  </div>
                )}

              </div>
            )
          })}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 bg-[#FADDE1]/25 border border-[#FADDE1]/60 rounded-[32px] p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 text-baby-pink/40 animate-twinkle pointer-events-none">
            <Sparkles className="w-full h-full" />
          </div>
          <h3 className="font-cursive text-xl font-bold text-deep-rose mb-2">Have a Different Question?</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto mb-6 leading-relaxed">
            Can\'t find what you\'re looking for? Ping us on WhatsApp directly and Priya will answer your queries personally.
          </p>
          <a
            href="https://wa.me/918878933778"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex bg-gradient-to-r from-blush-rose to-deep-rose text-white font-bold px-8 py-3.5 rounded-full text-xs shadow-md"
          >
            Chat With Priya
          </a>
        </div>

      </div>
    </div>
  )
}
