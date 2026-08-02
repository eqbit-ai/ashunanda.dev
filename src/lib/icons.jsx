import {
  Sparkles,
  ShieldCheck,
  Layers,
  Bot,
  Zap,
  Home,
  User,
  FolderClosed,
  Cpu,
  HelpCircle,
  Gauge,
  Boxes,
  LayoutGrid,
  Code2,
  Rocket,
  ArrowUpRight,
  Copy,
  Check,
  Plus,
  Mail,
  Github,
  MessageCircle,
  MapPin,
  Phone,
} from 'lucide-react'

const MAP = {
  sparkles: Sparkles,
  shield: ShieldCheck,
  layers: Layers,
  bot: Bot,
  zap: Zap,
  home: Home,
  user: User,
  folder: FolderClosed,
  cpu: Cpu,
  help: HelpCircle,
  gauge: Gauge,
  boxes: Boxes,
  layout: LayoutGrid,
  code: Code2,
  rocket: Rocket,
  arrow: ArrowUpRight,
  copy: Copy,
  check: Check,
  plus: Plus,
  mail: Mail,
  github: Github,
  whatsapp: MessageCircle,
  pin: MapPin,
  phone: Phone,
}

export function Icon({ name, className = 'w-4 h-4', strokeWidth = 2 }) {
  const C = MAP[name] || Sparkles
  return <C className={className} strokeWidth={strokeWidth} aria-hidden="true" />
}

export {
  ArrowUpRight,
  Copy,
  Check,
  Plus,
  Mail,
  Github,
  MessageCircle,
  MapPin,
}
