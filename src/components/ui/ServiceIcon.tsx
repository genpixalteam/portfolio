import {
  Cpu,
  Globe,
  LayoutDashboard,
  PenTool,
  SearchCheck,
  ShoppingBag,
  Wrench,
} from "lucide-react";
import type { ServiceCategory } from "@/data/services";

const iconMap = {
  browser: Globe,
  dashboard: LayoutDashboard,
  architecture: Cpu,
  wireframe: PenTool,
  commerce: ShoppingBag,
  support: Wrench,
  seo: SearchCheck,
} as const;

export function ServiceIcon({
  type,
  className = "h-4 w-4 text-accent",
}: {
  type: ServiceCategory["visualType"];
  className?: string;
}) {
  const Icon = iconMap[type] ?? Globe;
  return <Icon className={className} aria-hidden="true" strokeWidth={1.5} />;
}
