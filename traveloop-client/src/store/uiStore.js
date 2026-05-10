// src/store/uiStore.js
// UI Zustand store — manages modals, sidebar state, and toast queue.
// Pure client concern — no server data here.

import { create } from "zustand";

export const useUiStore = create((set) => ({
  sidebarOpen: window.innerWidth > 1024,
  activeModal: null, // string key of the currently open modal
  modalData: null,   // payload passed to the modal

  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

  openModal: (key, data = null) => set({ activeModal: key, modalData: data }),
  closeModal: () => set({ activeModal: null, modalData: null }),
}));
