import { Home, Wrench, CloudLightning, Layers, Hammer, Building2, Square, Search, Siren, FileCheck, Droplets, type LucideIcon } from "lucide-react";
export const ICONS: Record<string, LucideIcon> = { Home, Wrench, CloudLightning, Layers, Hammer, Building2, Square, Search, Siren, FileCheck, Droplets };
export const iconFor = (name: string): LucideIcon => ICONS[name] ?? Home;
