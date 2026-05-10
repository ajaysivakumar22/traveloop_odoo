// src/constants/activityCategories.js
import {
  Bus, Hotel, UtensilsCrossed, Landmark, Zap, ShoppingBag, MoreHorizontal,
} from "lucide-react";

export const ACTIVITY_CATEGORIES = [
  { value: "TRANSPORT",     label: "Transport",      icon: Bus,             color: "#60a5fa" },
  { value: "ACCOMMODATION", label: "Accommodation",  icon: Hotel,           color: "#a78bfa" },
  { value: "FOOD",          label: "Food & Drink",   icon: UtensilsCrossed, color: "#f97316" },
  { value: "SIGHTSEEING",   label: "Sightseeing",    icon: Landmark,        color: "#34d399" },
  { value: "ADVENTURE",     label: "Adventure",      icon: Zap,             color: "#fbbf24" },
  { value: "SHOPPING",      label: "Shopping",       icon: ShoppingBag,     color: "#f472b6" },
  { value: "OTHER",         label: "Other",          icon: MoreHorizontal,  color: "#71717a" },
];
