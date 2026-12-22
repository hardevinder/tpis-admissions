import {
  Baby,
  BookOpen,
  Building2,
  Dumbbell,
  Flag,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Laptop,
  Mic,
  Music,
  Palette,
  Presentation,
  ShieldCheck,
  Sparkles,
  Trees,
  Trophy,
  Users,
  type LucideProps,
} from "lucide-react";

const icons = {
  Baby,
  BookOpen,
  Building2,
  Dumbbell,
  Flag,
  GraduationCap,
  Handshake,
  HeartHandshake,
  Laptop,
  Mic,
  Music,
  Palette,
  Presentation,
  ShieldCheck,
  Sparkles,
  Trees,
  Trophy,
  Users,
};

export type IconName = keyof typeof icons;

export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Component = icons[name as IconName] ?? Sparkles;
  return <Component aria-hidden="true" {...props} />;
}
