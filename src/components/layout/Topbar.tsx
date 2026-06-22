import { LogOut, Moon, Sun } from "lucide-react"
import Button from "@/components/ui/Button"
import { useTheme } from "@/hooks/useTheme"
import { useAuthStore } from "@/stores/authStore"

export default function Topbar() {
  const { isDark, toggleTheme } = useTheme()
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)

  return (
    <header className="flex h-16 items-center justify-between border-b border-white/10 bg-black/30 px-5 backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <div className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_6px_rgba(16,185,129,.10)]" />
        <div className="text-sm text-zinc-200">
          <span className="font-semibold text-zinc-100">沉浸学习</span>
          <span className="ml-2 text-zinc-400">·</span>
          <span className="ml-2 text-zinc-400">把语言泡在你的日常里</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={toggleTheme} aria-label="toggle theme">
          {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
        </Button>
        {user ? (
          <div className="flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 shadow-[0_0_0_1px_rgba(255,255,255,.08)]">
            <div className="min-w-0">
              <div className="truncate text-sm font-medium text-zinc-100">{user.displayName}</div>
              <div className="truncate text-xs text-zinc-400">{user.email}</div>
            </div>
            <Button variant="ghost" size="sm" onClick={logout} aria-label="logout">
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        ) : null}
      </div>
    </header>
  )
}

