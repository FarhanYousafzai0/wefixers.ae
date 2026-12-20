import {
  Battery,
  Camera,
  Cpu,
  Droplets,
  Fan,
  HardDrive,
  Keyboard,
  type LucideIcon,
  Monitor,
  PencilLine,
  Plug,
  Power,
  Search,
  ShieldCheck,
  Tablet,
  Volume2,
  Wrench,
  Zap,
} from "lucide-react";
import type { DeviceIconName } from "@/content/devices";

const icons: Record<DeviceIconName, LucideIcon> = {
  monitor: Monitor,
  battery: Battery,
  keyboard: Keyboard,
  droplets: Droplets,
  harddrive: HardDrive,
  cpu: Cpu,
  fan: Fan,
  plug: Plug,
  zap: Zap,
  shield: ShieldCheck,
  wrench: Wrench,
  camera: Camera,
  tablet: Tablet,
  pencil: PencilLine,
  volume: Volume2,
  search: Search,
  power: Power,
};

export function DeviceIcon({ name }: { name: DeviceIconName }) {
  const Icon = icons[name];
  return <Icon className="w-5 h-5" />;
}
