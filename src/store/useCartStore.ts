import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface CartItem {
  cartId: string // Unique identifier combining slug and customizations
  id: string
  name: string
  slug: string
  category: string
  basePrice: number
  price: number // Calculated single unit price with weight and add-ons
  quantity: number
  image: string
  customizations: {
    weight: string // "0.5kg" | "1kg" | "1.5kg" | "2kg" | "3kg"
    flavor: string
    shape: string
    eggless: boolean
    message: string
    candles: boolean
    candleQuantity: number
    toppers: {
      photo: boolean
      flowers: boolean
      goldLeaf: boolean
      figurine: boolean
    }
    deliveryDate: string
  }
}

interface CartState {
  items: CartItem[]
  addItem: (item: Omit<CartItem, 'cartId'>) => void
  removeItem: (cartId: string) => void
  updateQuantity: (cartId: string, quantity: number) => void
  clearCart: () => void
  getCartTotal: () => number
}

// Generate a deterministic cartId based on customizations
export const getCustomizationKey = (item: Omit<CartItem, 'cartId'>) => {
  const { slug, customizations } = item
  const t = customizations.toppers
  return `${slug}-${customizations.weight}-${customizations.flavor}-${customizations.shape}-${customizations.eggless ? 'eggless' : 'egg'}-${customizations.message.replace(/\s+/g, '')}-${t.photo ? 't_photo' : ''}-${t.flowers ? 't_flowers' : ''}-${t.goldLeaf ? 't_gold' : ''}-${t.figurine ? 't_fig' : ''}`
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (newItem) => {
        const cartId = getCustomizationKey(newItem)
        const currentItems = get().items
        const existingItemIndex = currentItems.findIndex((item) => item.cartId === cartId)

        if (existingItemIndex > -1) {
          const updatedItems = [...currentItems]
          updatedItems[existingItemIndex].quantity += newItem.quantity
          set({ items: updatedItems })
        } else {
          set({ items: [...currentItems, { ...newItem, cartId }] })
        }
      },

      removeItem: (cartId) => {
        set({
          items: get().items.filter((item) => item.cartId !== cartId),
        })
      },

      updateQuantity: (cartId, quantity) => {
        if (quantity <= 0) {
          get().removeItem(cartId)
          return
        }
        set({
          items: get().items.map((item) =>
            item.cartId === cartId ? { ...item, quantity } : item
          ),
        })
      },

      clearCart: () => set({ items: [] }),

      getCartTotal: () => {
        return get().items.reduce((total, item) => total + item.price * item.quantity, 0)
      },
    }),
    {
      name: 'frosted-petals-cart',
    }
  )
)
