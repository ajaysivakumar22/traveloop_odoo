// src/store/packingStore.js
import { create } from "zustand";

export const usePackingStore = create((set) => ({
  items: [],
  isLoading: false,

  setItems: (items) => set({ items }),
  
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  
  updateItem: (updatedItem) =>
    set((state) => ({
      items: state.items.map((i) => (i.id === updatedItem.id ? updatedItem : i)),
    })),
    
  removeItem: (itemId) =>
    set((state) => ({
      items: state.items.filter((i) => i.id !== itemId),
    })),
    
  setLoading: (isLoading) => set({ isLoading }),
}));
