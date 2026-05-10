// src/api/packingApi.js
import api from "../utils/axiosInstance.js";

export const getPackingList    = (tripId)       => api.get(`/trips/${tripId}/packing`);
export const addPackingItem    = (tripId, data) => api.post(`/trips/${tripId}/packing`, data);
export const updatePackingItem = (tripId, id, data) => api.patch(`/trips/${tripId}/packing/${id}`, data);
export const deletePackingItem = (tripId, id)   => api.delete(`/trips/${tripId}/packing/${id}`);
export const reorderPacking    = (tripId, items) => api.patch(`/trips/${tripId}/packing/reorder`, { items });
