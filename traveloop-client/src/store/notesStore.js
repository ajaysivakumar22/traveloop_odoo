// src/store/notesStore.js
import { create } from "zustand";

export const useNotesStore = create((set) => ({
  notes: [],
  isLoading: false,

  setNotes: (notes) => set({ notes }),
  
  addNote: (note) => set((state) => ({ notes: [note, ...state.notes] })),
  
  updateNote: (updatedNote) =>
    set((state) => ({
      notes: state.notes.map((n) => (n.id === updatedNote.id ? updatedNote : n)),
    })),
    
  removeNote: (noteId) =>
    set((state) => ({
      notes: state.notes.filter((n) => n.id !== noteId),
    })),
    
  setLoading: (isLoading) => set({ isLoading }),
}));
