import {
  ArrowUpRight,
  Braces,
  Coffee,
  Code,
  GitBranch,
  Layers,
  Mail,
  MapPin,
  Menu,
  Monitor,
  Palette,
  Send,
  Shield,
  Sparkles,
  Terminal,
  X,
  type LucideIcon,
} from 'lucide-react';
import type { IconName } from '../types';

const icons: Record<Exclude<IconName, 'github'>, LucideIcon> = {
  code: Code,
  palette: Palette,
  braces: Braces,
  terminal: Terminal,
  coffee: Coffee,
  monitor: Monitor,
  git: GitBranch,
  layers: Layers,
  shield: Shield,
  sparkles: Sparkles,
  menu: Menu,
  close: X,
  arrow: ArrowUpRight,
  mail: Mail,
  map: MapPin,
  send: Send,
};

interface IconProps {
  name: IconName;
  className?: string;
}

export function Icon({ name, className }: IconProps) {
  const classes = className ? `icon ${className}` : 'icon';

  if (name === 'github') {
    return (
      <svg
        className={classes}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.7}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.2-1.5 6.2-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6S17.6.7 15 2.6a13.4 13.4 0 0 0-7 0C5.4.7 4.2 1.5 4.2 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.2 6.4 6.2 6.7A3.4 3.4 0 0 0 8 18v4" />
      </svg>
    );
  }

  const IconComponent = icons[name];

  return (
    <IconComponent
      className={classes}
      aria-hidden="true"
      focusable="false"
      strokeWidth={1.7}
    />
  );
}
