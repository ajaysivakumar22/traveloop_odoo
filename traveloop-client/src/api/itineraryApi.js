// src/api/itineraryApi.js
import api from "../utils/axiosInstance.js";

export const addCity       = (tripId, data)            => api.post(`/trips/${tripId}/cities`, data);
export const updateCity    = (cityId, data)             => api.patch(`/trips/cities/${cityId}`, data);
export const deleteCity    = (cityId)                   => api.delete(`/trips/cities/${cityId}`);
export const reorderCities = (tripId, cities)           => api.patch(`/trips/${tripId}/cities/reorder`, { cities });
