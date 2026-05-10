// src/constants/packingCategories.js
import { Shirt, Droplets, Cpu, FileText, Heart, Package } from "lucide-react";

export const PACKING_CATEGORIES = [
  { value: "CLOTHING",    label: "Clothing",    icon: Shirt },
  { value: "TOILETRIES",  label: "Toiletries",  icon: Droplets },
  { value: "ELECTRONICS", label: "Electronics", icon: Cpu },
  { value: "DOCUMENTS",   label: "Documents",   icon: FileText },
  { value: "HEALTH",      label: "Health",      icon: Heart },
  { value: "MISC",        label: "Misc",        icon: Package },
];
