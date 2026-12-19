import {
  Bot,
  Brain,
  Code2,
  Cpu,
  Wrench,
  Zap,
  CircuitBoard,
  Factory,
  Gauge,
  Cog,
  type LucideIcon,
} from 'lucide-react'

/**
 * Icons available to content files by name (e.g. SkillGroup.icon).
 * Registering icons here keeps the bundle small: only these are included.
 * To add one, import it from lucide-react (https://lucide.dev/icons) and add a key.
 */
export const iconRegistry: Record<string, LucideIcon> = {
  code: Code2,
  cpu: Cpu,
  zap: Zap,
  bot: Bot,
  brain: Brain,
  wrench: Wrench,
  pcb: CircuitBoard,
  factory: Factory,
  gauge: Gauge,
  cog: Cog,
}

export const getIcon = (name: string): LucideIcon => iconRegistry[name] ?? Cog
