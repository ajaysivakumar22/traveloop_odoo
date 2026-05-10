// src/store/tripStore.js
// Trip Zustand store.
// Caches the user's trip list and the currently active trip.

import { create } from "zustand";
import { getTrips } from "../api/tripApi.js";

export const useTripStore = create((set, get) => ({
  trips: [],
  activeTrip: null,
  isLoading: false,

  fetchTrips: async () => {
    const { trips } = get();
    // Only show full loading spinner if trips array is empty
    if (trips.length === 0) set({ isLoading: true });
    
    try {
      const { data } = await getTrips();
      set({ trips: data.data.trips || [] });
    } catch (error) {
      console.error("Failed to fetch trips", error);
    } finally {
      set({ isLoading: false });
    }
  },

  setTrips: (trips) => set({ trips }),

  addTrip: (trip) => set((state) => ({ trips: [trip, ...state.trips] })),

  updateTrip: (updatedTrip) =>
    set((state) => ({
      trips: state.trips.map((t) => (t.id === updatedTrip.id ? updatedTrip : t)),
      activeTrip: state.activeTrip?.id === updatedTrip.id ? updatedTrip : state.activeTrip,
    })),

  removeTrip: (tripId) =>
    set((state) => ({
      trips: state.trips.filter((t) => t.id !== tripId),
      activeTrip: state.activeTrip?.id === tripId ? null : state.activeTrip,
    })),

  setActiveTrip: (trip) => set({ activeTrip: trip }),

  clearActiveTrip: () => set({ activeTrip: null }),

  setLoading: (isLoading) => set({ isLoading }),
}));
