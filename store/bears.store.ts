import {create} from 'zustand'

interface BearState {
  bears: number, 
  increasePulation: () => void
}

export const useBearStore = create<BearState>()((set) => ({
  bears: 0,
  increasePulation: () => set((state) => ({bears: state.bears + 1}))
}))
