// src/api/budgetApi.js
import api from "../utils/axiosInstance.js";

export const getBudget       = (tripId)       => api.get(`/trips/${tripId}/budget`);
export const addBudgetItem   = (tripId, data) => api.post(`/trips/${tripId}/budget`, data);
export const updateBudgetItem= (tripId, id, data) => api.patch(`/trips/${tripId}/budget/${id}`, data);
export const deleteBudgetItem= (tripId, id)   => api.delete(`/trips/${tripId}/budget/${id}`);
