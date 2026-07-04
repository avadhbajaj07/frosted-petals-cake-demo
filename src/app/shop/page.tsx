"use client"

import { useState, useEffect, useMemo, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import { Search, SlidersHorizontal, Sliders, X, Check, Star } from 'lucide-react'
import { products, CATEGORIES, Product } from '@/lib/products'
import CakeCard from '@/components/CakeCard'

function ShopContent() {
  const searchParams = useSearchParams()
  const router = useRouter()

  // Read URL params initially
  const categoryParam = searchParams.get('category')

  // Search & Filter States
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [maxPrice, setMaxPrice] = useState(5500)
  const [egglessOnly, setEgglessOnly] = useState(false)
  const [sortBy, setSortBy] = useState('bestseller')
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  // Sync category param if it changes (e.g. clicking from home/footer)
  useEffect(() => {
    if (categoryParam && CATEGORIES.includes(categoryParam)) {
      setSelectedCategory(categoryParam)
    } else if (!categoryParam) {
      setSelectedCategory('All')
    }
  }, [categoryParam])

  // Get absolute maximum price from products array to scale price range
  const absoluteMaxPrice = useMemo(() => {
    return Math.max(...products.map((p) => p.basePrice), 5500)
  }, [])

  // Initialize slider limit
  useEffect(() => {
    setMaxPrice(absoluteMaxPrice)
  }, [absoluteMaxPrice])

  // Filter Logic
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Category Match
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory

      // Search Query Match
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())

      // Price Match
      const matchesPrice = product.basePrice <= maxPrice

      // Eggless Match (if toggled, must match egglessDefault)
      const matchesEggless = !egglessOnly || product.egglessDefault

      return matchesCategory && matchesSearch && matchesPrice && matchesEggless
    })
  }, [selectedCategory, searchQuery, maxPrice, egglessOnly])

  // Sort Logic
  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts]
    switch (sortBy) {
      case 'price-asc':
        return list.sort((a, b) => a.basePrice - b.basePrice)
      case 'price-desc':
        return list.sort((a, b) => b.basePrice - a.basePrice)
      case 'rating':
        return list.sort((a, b) => b.rating - a.rating)
      case 'newest':
        // Mock sorting: items with tag 'New' first
        return list.sort((a, b) => {
          if (a.tag === 'New' && b.tag !== 'New') return -1
          if (a.tag !== 'New' && b.tag === 'New') return 1
          return 0
        })
      case 'bestseller':
      default:
        // Mock sorting: items with tag 'Bestseller' first
        return list.sort((a, b) => {
          if (a.tag === 'Bestseller' && b.tag !== 'Bestseller') return -1
          if (a.tag !== 'Bestseller' && b.tag === 'Bestseller') return 1
          return 0
        })
    }
  }, [filteredProducts, sortBy])

  const handleCategorySelect = (category: string) => {
    setSelectedCategory(category)
    // Update URL query parameter
    if (category === 'All') {
      router.push('/shop')
    } else {
      router.push(`/shop?category=${encodeURIComponent(category)}`)
    }
  }

  const resetFilters = () => {
    setSearchQuery('')
    setSelectedCategory('All')
    setMaxPrice(absoluteMaxPrice)
    setEgglessOnly(false)
    setSortBy('bestseller')
    router.push('/shop')
  }

  return (
    <div className="font-sans bg-[#FFF8F3] text-[#4A3538] py-10">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Title Header */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <h1 className="font-cursive text-3xl md:text-5xl font-bold text-deep-rose mb-3">Our Sweet Menu</h1>
          <p className="text-slate-400 text-xs md:text-sm">
            Browse our catalog of artisanal celebration cakes, cupcakes, and dessert hampers. Fully customizable.
          </p>
        </div>

        {/* Search and Sort Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-8 bg-white/40 border border-[#FADDE1]/50 rounded-2xl p-4 shadow-sm backdrop-blur-sm">
          {/* Search Box */}
          <div className="relative w-full sm:max-w-xs">
            <input
              type="text"
              placeholder="Search cakes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-[#FADDE1] rounded-full pl-10 pr-4 py-2.5 text-xs focus:outline-none focus:border-deep-rose focus:ring-1 focus:ring-deep-rose placeholder-slate-400"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
            <button
              onClick={() => setShowMobileFilters(true)}
              className="lg:hidden flex items-center gap-1.5 bg-white border border-[#FADDE1] rounded-full px-4 py-2.5 text-xs font-semibold text-[#4A3538]/80"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Filters</span>
            </button>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-400">
              <span>Sort By:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-white border border-[#FADDE1] rounded-full px-3 py-2 text-xs text-[#4A3538] font-bold focus:outline-none focus:border-deep-rose cursor-pointer"
              >
                <option value="bestseller">Bestseller ⭐</option>
                <option value="newest">Newest 💫</option>
                <option value="rating">Top Rated 💖</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* LEFT COLUMN: Sidebar Filters (Desktop only) */}
          <aside className="hidden lg:flex flex-col gap-6 bg-white/40 border border-[#FADDE1]/50 rounded-3xl p-6 shadow-sm backdrop-blur-sm self-start h-auto">
            <div className="flex items-center justify-between border-b border-[#FADDE1]/50 pb-3">
              <span className="font-cursive text-xl font-bold text-deep-rose">Filters</span>
              <button onClick={resetFilters} className="text-[10px] uppercase tracking-wider text-slate-400 font-bold hover:text-deep-rose transition-colors">
                Clear All
              </button>
            </div>

            {/* Categories */}
            <div className="flex flex-col gap-2">
              <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2">Category</h3>
              <button
                onClick={() => handleCategorySelect('All')}
                className={`text-left text-xs font-semibold py-1.5 px-3 rounded-full transition-all duration-150 ${
                  selectedCategory === 'All'
                    ? 'bg-deep-rose text-white shadow-sm'
                    : 'text-[#4A3538]/80 hover:bg-baby-pink/30 hover:text-[#4A3538]'
                }`}
              >
                All Cakes
              </button>
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategorySelect(category)}
                  className={`text-left text-xs font-semibold py-1.5 px-3 rounded-full transition-all duration-150 ${
                    selectedCategory === category
                      ? 'bg-deep-rose text-white shadow-sm'
                      : 'text-[#4A3538]/80 hover:bg-baby-pink/30 hover:text-[#4A3538]'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Eggless Toggle */}
            <div className="border-t border-[#FADDE1]/30 pt-4 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-[#4A3538]">Eggless Only 🌱</span>
                <span className="text-[9px] text-slate-400 mt-0.5">Vegetarian recipes</span>
              </div>
              <button
                onClick={() => setEgglessOnly(!egglessOnly)}
                className={`w-10 h-6 flex items-center rounded-full p-0.5 transition-colors ${
                  egglessOnly ? 'bg-emerald-500' : 'bg-slate-300'
                }`}
              >
                <span className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${
                  egglessOnly ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Price Filter */}
            <div className="border-t border-[#FADDE1]/30 pt-4 flex flex-col gap-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-400">Max Price</span>
                <span className="text-deep-rose">₹{maxPrice}</span>
              </div>
              <input
                type="range"
                min="350"
                max={absoluteMaxPrice}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1 bg-baby-pink rounded-lg appearance-none cursor-pointer accent-deep-rose"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>₹350</span>
                <span>₹{absoluteMaxPrice}</span>
              </div>
            </div>

          </aside>

          {/* RIGHT COLUMN: Grid catalog list */}
          <section className="lg:col-span-3">
            {sortedProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {sortedProducts.map((product) => (
                  <CakeCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="bg-white/40 border border-[#FADDE1]/50 rounded-3xl p-12 text-center shadow-sm">
                <p className="text-slate-400 text-sm italic">No delicious cakes found matching your filter selection.</p>
                <button
                  onClick={resetFilters}
                  className="mt-4 bg-deep-rose text-white font-bold px-6 py-2.5 rounded-full text-xs shadow-sm"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </section>

        </div>

      </div>

      {/* MOBILE FILTERS SIDE DRAWER */}
      {showMobileFilters && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 lg:hidden">
          <div className="w-full max-w-[280px] h-full bg-[#FFF8F3] shadow-lg p-6 flex flex-col overflow-y-auto gap-6 animate-fade-in-up">
            <div className="flex items-center justify-between border-b border-[#FADDE1] pb-3">
              <span className="font-cursive text-xl font-bold text-deep-rose">Filters</span>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="p-1 rounded-full hover:bg-baby-pink/30 text-[#4A3538]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Categories */}
            <div className="flex flex-col gap-2">
              <h3 className="text-xs uppercase font-bold text-slate-400 tracking-wider mb-2">Category</h3>
              <button
                onClick={() => {
                  handleCategorySelect('All')
                  setShowMobileFilters(false)
                }}
                className={`text-left text-xs font-semibold py-2 px-3 rounded-full ${
                  selectedCategory === 'All'
                    ? 'bg-deep-rose text-white shadow-sm'
                    : 'text-[#4A3538]/80 hover:bg-baby-pink/30'
                }`}
              >
                All Cakes
              </button>
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    handleCategorySelect(category)
                    setShowMobileFilters(false)
                  }}
                  className={`text-left text-xs font-semibold py-2 px-3 rounded-full ${
                    selectedCategory === category
                      ? 'bg-deep-rose text-white shadow-sm'
                      : 'text-[#4A3538]/80 hover:bg-baby-pink/30'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Eggless Toggle */}
            <div className="border-t border-[#FADDE1]/30 pt-4 flex items-center justify-between">
              <div className="flex flex-col">
                <span className="text-xs font-bold text-[#4A3538]">Eggless Only 🌱</span>
                <span className="text-[9px] text-slate-400 mt-0.5">Vegetarian recipes</span>
              </div>
              <button
                onClick={() => setEgglessOnly(!egglessOnly)}
                className={`w-10 h-6 flex items-center rounded-full p-0.5 transition-colors ${
                  egglessOnly ? 'bg-emerald-500' : 'bg-slate-300'
                }`}
              >
                <span className={`bg-white w-5 h-5 rounded-full shadow-md transform transition-transform ${
                  egglessOnly ? 'translate-x-4' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Price Filter */}
            <div className="border-t border-[#FADDE1]/30 pt-4 flex flex-col gap-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-400">Max Price</span>
                <span className="text-deep-rose">₹{maxPrice}</span>
              </div>
              <input
                type="range"
                min="350"
                max={absoluteMaxPrice}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="w-full h-1 bg-baby-pink rounded-lg appearance-none cursor-pointer accent-deep-rose"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>₹350</span>
                <span>₹{absoluteMaxPrice}</span>
              </div>
            </div>

            <button
              onClick={() => {
                resetFilters()
                setShowMobileFilters(false)
              }}
              className="w-full mt-auto py-2.5 rounded-full border border-slate-300 text-xs font-semibold text-slate-500 hover:bg-slate-100"
            >
              Clear All Filters
            </button>
          </div>
        </div>
      )}

    </div>
  )
}

export default function ShopPage() {
  return (
    <Suspense fallback={
      <div className="min-h-[500px] flex items-center justify-center bg-[#FFF8F3]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-blush-rose/30 border-t-deep-rose rounded-full animate-spin" />
          <p className="text-xs text-slate-400">Loading our sweet menu...</p>
        </div>
      </div>
    }>
      <ShopContent />
    </Suspense>
  )
}
