import {
  Code2,
  Globe,
  Layers,
  MonitorSmartphone,
  Network,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  TrendingUp,
  Workflow,
} from "lucide-react";
import type { ServiceItem } from "@/data/services";

export function ServiceIcon({
  name,
  className = "w-6 h-6",
}: {
  name: ServiceItem["iconName"];
  className?: string;
}) {
  switch (name) {
    case "Globe":
      return <Globe className={className} />;
    case "TrendingUp":
      return <TrendingUp className={className} />;
    case "MonitorSmartphone":
      return <MonitorSmartphone className={className} />;
    case "Smartphone":
      return <Smartphone className={className} />;
    case "Code2":
      return <Code2 className={className} />;
    case "Layers":
      return <Layers className={className} />;
    case "Workflow":
      return <Workflow className={className} />;
    case "Network":
      return <Network className={className} />;
    case "ShoppingBag":
      return <ShoppingBag className={className} />;
    case "ShieldCheck":
      return <ShieldCheck className={className} />;
  }
}
