// src/utils/formatDate.js
import { format, formatDistanceToNow } from "date-fns";

export const formatDate = (date, pattern = "MMM d, yyyy") =>
  format(new Date(date), pattern);

export const formatDateRange = (start, end) =>
  `${format(new Date(start), "MMM d")} – ${format(new Date(end), "MMM d, yyyy")}`;

export const fromNow = (date) => formatDistanceToNow(new Date(date), { addSuffix: true });

export const tripDuration = (start, end) => {
  const diff = new Date(end) - new Date(start);
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return `${days} day${days !== 1 ? "s" : ""}`;
};
