import React from 'react';
import {
  Award,
  BookOpen,
  Brush,
  CheckCircle2,
  Clapperboard,
  Code2,
  Compass,
  Cpu,
  Feather,
  FileText,
  Film,
  Globe,
  GraduationCap,
  Landmark,
  Layers,
  LayoutTemplate,
  Palette,
  PenTool,
  Rocket,
  Scale,
  ShoppingBag,
  Sparkles,
  Target,
  Terminal,
  TrendingUp,
  Users,
  Workflow,
  Zap,
} from 'lucide-react';
import type { IconKey } from '../../data/portfolioData';

const FigmaGlyph: React.FC<{ className?: string; strokeWidth?: number }> = ({
  className = 'h-5 w-5',
  strokeWidth = 1.35,
}) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 5.5A3.5 3.5 0 0 1 8.5 2H12v7H8.5A3.5 3.5 0 0 1 5 5.5Z" />
    <path d="M12 2h3.5a3.5 3.5 0 1 1 0 7H12V2Z" />
    <path d="M12 12.5a3.5 3.5 0 1 1 7 0 3.5 3.5 0 1 1-7 0Z" />
    <path d="M5 19.5A3.5 3.5 0 0 1 8.5 16H12v3.5a3.5 3.5 0 1 1-7 0Z" />
    <path d="M5 12.5A3.5 3.5 0 0 1 8.5 9H12v7H8.5A3.5 3.5 0 0 1 5 12.5Z" />
  </svg>
);

interface EditorialIconProps {
  name: IconKey;
  className?: string;
  strokeWidth?: number;
}

const iconMap: Record<
  IconKey,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  graduation: GraduationCap,
  book: BookOpen,
  feather: Feather,
  code: Code2,
  terminal: Terminal,
  palette: Palette,
  pen: PenTool,
  film: Film,
  sparkles: Sparkles,
  clapperboard: Clapperboard,
  workflow: Workflow,
  cpu: Cpu,
  award: Award,
  layers: Layers,
  users: Users,
  compass: Compass,
  target: Target,
  rocket: Rocket,
  figma: FigmaGlyph,
  brush: Brush,
  globe: Globe,
  layout: LayoutTemplate,
  zap: Zap,
  shopping: ShoppingBag,
  scale: Scale,
  landmark: Landmark,
  trending: TrendingUp,
  'file-text': FileText,
  'check-circle': CheckCircle2,
};

export const EditorialIcon: React.FC<EditorialIconProps> = ({
  name,
  className = 'h-5 w-5',
  strokeWidth = 1.35,
}) => {
  const Icon = iconMap[name] ?? Layers;
  return <Icon className={className} strokeWidth={strokeWidth} aria-hidden="true" />;
};
