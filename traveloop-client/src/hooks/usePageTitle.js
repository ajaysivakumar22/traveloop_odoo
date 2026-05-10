// src/hooks/usePageTitle.js
import { useEffect } from "react";

export const usePageTitle = (title) => {
  useEffect(() => {
    const previous = document.title;
    document.title = title ? `${title} — Traveloop` : "Traveloop — Plan Your Journey";
    return () => { document.title = previous; };
  }, [title]);
};
