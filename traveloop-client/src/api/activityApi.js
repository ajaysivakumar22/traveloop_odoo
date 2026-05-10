// src/api/activityApi.js
import api from "../utils/axiosInstance.js";

export const getActivities     = (dayId)            => api.get(`/trips/days/${dayId}/activities`);
export const addActivity       = (dayId, data)       => api.post(`/trips/days/${dayId}/activities`, data);
export const updateActivity    = (activityId, data)  => api.patch(`/trips/activities/${activityId}`, data);
export const deleteActivity    = (activityId)        => api.delete(`/trips/activities/${activityId}`);
export const reorderActivities = (activities)        => api.patch(`/trips/activities/reorder`, { activities });
