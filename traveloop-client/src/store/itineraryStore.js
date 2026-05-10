// src/store/itineraryStore.js
// Itinerary Zustand store — tracks active city and drag state.

import { create } from "zustand";

export const useItineraryStore = create((set) => ({
  activeCityId: null,
  // activities keyed by dayId: { [dayId]: Activity[] }
  activities: {},
  dragState: null,

  setActiveCity: (cityId) => set({ activeCityId: cityId }),

  setActivities: (dayId, activities) =>
    set((state) => ({ activities: { ...state.activities, [dayId]: activities } })),

  addActivity: (dayId, activity) =>
    set((state) => ({
      activities: {
        ...state.activities,
        [dayId]: [...(state.activities[dayId] || []), activity],
      },
    })),

  updateActivity: (dayId, updatedActivity) =>
    set((state) => {
      const dayActivities = state.activities[dayId] || [];
      return {
        activities: {
          ...state.activities,
          [dayId]: dayActivities.map((a) => (a.id === updatedActivity.id ? updatedActivity : a)),
        },
      };
    }),

  removeActivity: (dayId, activityId) =>
    set((state) => {
      const dayActivities = state.activities[dayId] || [];
      return {
        activities: {
          ...state.activities,
          [dayId]: dayActivities.filter((a) => a.id !== activityId),
        },
      };
    }),

  reorderActivities: (dayId, reordered) =>
    set((state) => ({ activities: { ...state.activities, [dayId]: reordered } })),

  setDragState: (dragState) => set({ dragState }),
}));
