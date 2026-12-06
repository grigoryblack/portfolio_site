import {
  Atom,
  BookOpen,
  Boxes,
  Braces,
  Container,
  Database,
  FileCode2,
  GitBranch,
  Layers,
  Leaf,
  Radio,
  Server,
  Sparkles,
  TerminalSquare,
  Triangle,
  type LucideIcon,
} from 'lucide-react';

export const STACK_ICONS: Record<string, LucideIcon> = {
  react: Atom,
  typescript: FileCode2,
  nextjs: Triangle,
  redux: Boxes,
  tailwind: Layers,
  electron: Braces,
  nodejs: Server,
  nestjs: Radio,
  rails: TerminalSquare,
  spring: Leaf,
  postgresql: Database,
  docker: Container,
  git: GitBranch,
  storybook: BookOpen,
  ai: Sparkles,
};

export const DEFAULT_OPEN_GROUPS = [0, 1, 2];
