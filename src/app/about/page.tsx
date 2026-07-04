import Link from 'next/link'
import { Heart, Sparkles, Award, Users, CheckCircle, ArrowRight } from 'lucide-react'

export default function AboutPage() {
  const stats = [
    { value: '500+', label: 'Happy Celebrations' },
    { value: '60+', label: 'Artisanal Recipes' },
    { value: '100%', label: 'Eggless Options' },
    { value: 'Based in', label: 'Indore, MP' },
  ]

  const processSteps = [
    {
      step: '01',
      title: 'Design & Custom Sketch',
      description: 'We listen to your occasion, colors, and layout theme. We sketch the cake so it matches your Pinterest vision.',
    },
    {
      step: '02',
      title: 'Premium Hand-Mixing',
      description: 'Zero artificial cake mixes. We whip our organic sponges from scratch using real vanilla bean pods and fine cocoa.',
    },
    {
      step: '03',
      title: 'Artisanal Assembly',
      description: 'We layer the cake with homemade compotes and ganaches, followed by precise, detailed piping work.',
    },
    {
      step: '04',
      title: 'Petals & Gold Finishes',
      description: 'The final crown: dressing the cake in organic edible flowers, fresh rosebuds, gold leaf overlays, or custom toppers.',
    },
  ]

  return (
    <div className="font-sans bg-[#FFF8F3] text-[#4A3538] py-12 md:py-16">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Page Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in-up">
          <span className="text-xs uppercase tracking-widest text-[#B8C9A8] font-bold px-3 py-1 bg-white border border-[#FADDE1] rounded-full">
            Our Story
          </span>
          <h1 className="font-cursive text-4xl md:text-5xl font-bold text-deep-rose mt-4 mb-4">
            Meet the Baker
          </h1>
          <p className="text-[#4A3538]/70 text-xs sm:text-sm md:text-base leading-relaxed">
            The flour, flowers, and dreams that brought Frosted Petals to life in our cozy home kitchen.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left: Founder Portrait Frame */}
          <div className="md:col-span-5 relative flex justify-center">
            <div className="absolute w-[90%] aspect-square bg-[#FADDE1]/50 rounded-full blur-[80px] pointer-events-none" />
            <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-[32px] overflow-hidden border-8 border-white shadow-pink-glow rotate-[-2deg] animate-float">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1556217477-d3252e73df78?w=800&auto=format&fit=crop&q=60"
                alt="Priya Malhotra — Founder & Head Baker"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent p-6 text-white">
                <span className="text-[10px] uppercase tracking-widest text-baby-pink font-bold">Founder & Head Baker</span>
                <h3 className="font-cursive text-xl font-bold">Priya Malhotra</h3>
              </div>
            </div>
          </div>

          {/* Right: Brand Narrative */}
          <div className="md:col-span-7 flex flex-col gap-6 text-[#4A3538]/90">
            <h2 className="font-cursive text-2xl md:text-3xl text-deep-rose font-bold">
              "Baking has always been my language of love."
            </h2>
            <p className="text-sm sm:text-base leading-relaxed">
              Hello! I\'m Priya. My journey with baking started in my early twenties, making birthday cakes for my siblings and anniversary bakes for my parents. What started as simple, flour-dusted weekend experiments soon grew into an obsession for creating cakes that don\'t just taste soft, but look like fairytale oil paintings.
            </p>
            <p className="text-sm sm:text-base leading-relaxed">
              In 2023, I founded **Frosted Petals** in Indore as a boutique home bakery. Our signature style blends rustic buttercream layers with fresh organic flowers, delicate piping, and gold leaf foils. I personally bake, assemble, and style every single order that leaves our kitchen.
            </p>
            
            {/* Stat Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
              {stats.map((stat, idx) => (
                <div 
                  key={idx} 
                  className="bg-white/60 border border-[#FADDE1]/50 rounded-2xl p-4 text-center shadow-pink-glow"
                >
                  <span className="block text-xl md:text-2xl font-bold text-deep-rose">{stat.value}</span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1 block">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Baking Philosophy & Kitchen Scene */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center mb-20">
          
          {/* Left: Text Details */}
          <div className="md:col-span-7 flex flex-col gap-6 order-2 md:order-1">
            <h2 className="font-cursive text-2xl md:text-3xl text-deep-rose font-bold">
              Only the Finest, Natural Ingredients
            </h2>
            <p className="text-sm sm:text-base leading-relaxed">
              We believe a cake is the heart of a celebration. That\'s why we never cut corners. We do not use commercial pre-mixes, gelatins, or hydrogenated oils. 
            </p>
            <ul className="flex flex-col gap-3 font-medium text-xs sm:text-sm">
              <li className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-[#B8C9A8] shrink-0" />
                <span>100% Organic fruits and home-cooked berry compotes.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-[#B8C9A8] shrink-0" />
                <span>Fine Belgian chocolates and cocoa powders.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-[#B8C9A8] shrink-0" />
                <span>Pure dairy butter, whipped fresh cream, and organic milk.</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle className="w-5 h-5 text-[#B8C9A8] shrink-0" />
                <span>Sanitized, temperature-regulated home kitchen workspace.</span>
              </li>
            </ul>
          </div>

          {/* Right: Kitchen Setup Portrait */}
          <div className="md:col-span-5 relative flex justify-center order-1 md:order-2">
            <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-[32px] overflow-hidden border-8 border-white shadow-pink-glow rotate-[2deg] animate-float-delayed">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&auto=format&fit=crop&q=60"
                alt="Cozy Home Bakery Kitchen"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm border border-[#FADDE1] rounded-full p-2.5 text-deep-rose shadow-sm">
                <Sparkles className="w-4 h-4 text-deep-rose animate-twinkle" />
              </div>
            </div>
          </div>

        </div>

        {/* Process Roadmap */}
        <div className="bg-white/40 border border-[#FADDE1]/50 rounded-[36px] p-8 md:p-12 shadow-pink-glow relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-baby-pink/30 rounded-full blur-3xl pointer-events-none" />
          
          <div className="text-center mb-12">
            <h2 className="font-cursive text-2xl md:text-3xl text-deep-rose font-bold">How Your Cake is Created</h2>
            <p className="text-slate-400 text-xs md:text-sm mt-1">Four loving steps from sketch to party table.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, idx) => (
              <div key={idx} className="flex flex-col gap-3 relative">
                <span className="font-cursive text-4xl font-extrabold text-[#FADDE1] leading-none select-none">
                  {step.step}
                </span>
                <h3 className="font-sans font-bold text-sm text-[#4A3538] tracking-tight">{step.title}</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12 pt-6 border-t border-[#FADDE1]/30">
            <Link
              href="/shop"
              className="bg-gradient-to-r from-blush-rose to-deep-rose hover:from-deep-rose hover:to-blush-rose text-white font-bold px-8 py-3.5 rounded-full text-xs shadow-md transition-all duration-300 flex items-center justify-center gap-1.5 inline-flex active:scale-95"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  )
}
