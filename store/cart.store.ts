import { create, StateCreator } from "zustand";
import { persist } from "zustand/middleware";

export interface Item {
  id: number;
  name: string;
  price: number;
}

interface CartState {
  items: Item[];
  addToCart: (item: Item) => void;
  removeFromCart: (itemId: number) => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

const CartState: StateCreator<CartState> = (set, get) => ({
  items: [],
  addToCart: (item: Item) =>
    set((state) => ({
      items: [...state.items, item],
    })),
  removeFromCart: (itemId: number) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== itemId),
    })),
  getTotalItems: () => get().items.length,
  getTotalPrice: () =>
    get().items.reduce((total, item) => total + item.price, 0),
});
export const useCartStore = create<CartState>()(
  persist(CartState, {
    name: "cart-storage",
    skipHydration: true,
  })
);
