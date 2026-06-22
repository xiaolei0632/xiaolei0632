import {
  BookOpen,
  Compass,
  Flame,
  GraduationCap,
  Home,
  Medal,
  MessageSquare,
  Settings,
  Sparkles,
} from "lucide-react"
import type { ComponentType } from "react"

export type NavItem = {
  to: string
  label: string
  icon: ComponentType<{ className?: string }>
}

export const navItems: NavItem[] = [
  { to: "/", label: "概览", icon: Home },
  { to: "/courses", label: "课程", icon: GraduationCap },
  { to: "/practice", label: "练习", icon: BookOpen },
  { to: "/progress", label: "进度", icon: Flame },
  { to: "/path", label: "路径", icon: Sparkles },
  { to: "/community", label: "社区", icon: MessageSquare },
  { to: "/achievements", label: "成就", icon: Medal },
  { to: "/settings", label: "设置", icon: Settings },
  { to: "/learn/demo", label: "沉浸学习", icon: Compass },
]
