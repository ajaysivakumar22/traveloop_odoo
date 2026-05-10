// src/api/notesApi.js
import api from "../utils/axiosInstance.js";

export const getNotes    = (tripId)       => api.get(`/trips/${tripId}/notes`);
export const createNote  = (tripId, data) => api.post(`/trips/${tripId}/notes`, data);
export const updateNote  = (tripId, id, data) => api.patch(`/trips/${tripId}/notes/${id}`, data);
export const deleteNote  = (tripId, id)   => api.delete(`/trips/${tripId}/notes/${id}`);
