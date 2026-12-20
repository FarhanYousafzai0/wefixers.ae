import {
  Activity,
  BadgeCheck,
  BatteryCharging,
  Camera,
  CircleQuestionMark,
  ClipboardCheck,
  Droplets,
  GraduationCap,
  Laptop,
  type LucideIcon,
  MapPin,
  Microscope,
  PlugZap,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Tablet,
  Tag,
  Truck,
  Wrench,
  Zap,
} from "lucide-react";

/** First match wins, so specific subjects come before general ones. */
const TOPICS: [RegExp, LucideIcon][] = [
  [/faq|quer(y|ies)|question|answer/i, CircleQuestionMark],
  [/you need|signs|symptom|turning on|not turn|dead|boot/i, Activity],
  [/camera|lens/i, Camera],
  [/batter/i, BatteryCharging],
  [/water|liquid|pool|salt|spill/i, Droplets],
  [/cost|price|pricing|quote|tier|matrix/i, Tag],
  [/charg|port\b|usb/i, PlugZap],
  [/convenience|pickup|collection/i, Truck],
  [/training/i, GraduationCap],
  [/selector|calculator|model|menu|service list/i, SlidersHorizontal],
  [/screen|display|glass|lcd|oled/i, Smartphone],
  [/macbook|\bmac\b|keyboard/i, Laptop],
  [/ipad/i, Tablet],
  [/coverage|where|area|doorstep|service here|available|local/i, MapPin],
  [/standard|protocol|guideline|cleanroom|clinical/i, ClipboardCheck],
  [/quality|authentic|transparen|guarantee/i, ShieldCheck],
  [/diagnos|technical|engineering|laboratory|\blab\b|board/i, Microscope],
  [/immediate|response|same.day/i, Zap],
  [/repair|arsenal|fix/i, Wrench],
];

/** Decorative icon chosen from a heading's subject. */
export function TopicIcon({ topic, className }: { topic: string; className?: string }) {
  const Icon = TOPICS.find(([pattern]) => pattern.test(topic))?.[1] ?? BadgeCheck;
  return <Icon className={className} />;
}
