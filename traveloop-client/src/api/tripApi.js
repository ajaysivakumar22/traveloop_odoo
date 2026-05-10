// src/api/tripApi.js
import api from "../utils/axiosInstance.js";

export const getTrips       = ()         => api.get("/trips");
export const getTrip        = (id)       => api.get(`/trips/${id}`);
export const createTrip     = (data)     => api.post("/trips", data);
export const updateTrip     = (id, data) => api.patch(`/trips/${id}`, data);
export const deleteTrip     = (id)       => api.delete(`/trips/${id}`);
export const toggleShare    = (id)       => api.post(`/trips/${id}/share`);
export const getPublicTrip  = (token)    => api.get(`/share/${token}`);
