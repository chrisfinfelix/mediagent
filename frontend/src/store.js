import { create } from "zustand";

// ── Global app state ─────────────────────────────────────────
const useStore = create((set) => ({
  // Chat
  messages: [],
  isLoading: false,
  addMessage: (msg) => set((s) => ({ messages: [...s.messages, msg] })),
  setLoading: (v) => set({ isLoading: v }),
  clearMessages: () => set({ messages: [] }),

  // Last AI result
  currentResult: null,
  setResult: (result) => set({ currentResult: result }),

  // Cart
  cartItems: [],
  addToCart: (item) =>
    set((s) => {
      const exists = s.cartItems.find((i) => i.asin === item.asin);
      if (exists) return s;
      return { cartItems: [...s.cartItems, item] };
    }),
  removeFromCart: (asin) =>
    set((s) => ({ cartItems: s.cartItems.filter((i) => i.asin !== asin) })),
  clearCart: () => set({ cartItems: [] }),
}));

export default useStore;
