// src/utils/dateUtils.js
// Minimal date helpers — avoids pulling in date-fns for backend.

/**
 * Generate an array of Date objects for each day in [start, end] inclusive.
 * @param {Date} start
 * @param {Date} end
 * @returns {Date[]}
 */
export const eachDayOfInterval = (start, end) => {
  const days = [];
  const current = new Date(start);
  current.setUTCHours(0, 0, 0, 0);
  const last = new Date(end);
  last.setUTCHours(0, 0, 0, 0);

  while (current <= last) {
    days.push(new Date(current));
    current.setUTCDate(current.getUTCDate() + 1);
  }

  return days;
};
