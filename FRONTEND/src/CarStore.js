import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const CartStore = create(
  persist(
    (set) => ({
      cart: [],
      addToCart: (item) =>
        set((state) => ({
          cart: [...state.cart, item],
        })),
    }),
    {
      name: 'cart-storage', // key name in localStorage
      getStorage: () => localStorage, // default, can be sessionStorage if you prefer
    }
  )
)

export default CartStore
