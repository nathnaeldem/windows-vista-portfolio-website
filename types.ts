import { LucideIcon } from 'lucide-react';
import { ReactNode } from 'react';

export interface AppConfig {
  id: string;
  title: string;
  icon: LucideIcon;
  component: ReactNode;
  width?: number;
  height?: number;
  canResize?: boolean;
}

export interface WindowState {
  id: string;
  appId: string;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isMinimized: boolean;
  isMaximized: boolean;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  link?: string;
  year: string;
}

export interface Skill {
  category: string;
  items: string[];
}
