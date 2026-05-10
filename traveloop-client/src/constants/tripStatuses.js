// src/constants/tripStatuses.js
export const TRIP_STATUS = {
  PLANNING:  { value: "PLANNING",  label: "Planning",   color: "blue" },
  ONGOING:   { value: "ONGOING",   label: "Ongoing",    color: "green" },
  COMPLETED: { value: "COMPLETED", label: "Completed",  color: "purple" },
  CANCELLED: { value: "CANCELLED", label: "Cancelled",  color: "red" },
};

export const TRIP_STATUS_OPTIONS = Object.values(TRIP_STATUS);
