import { NavLink } from "react-router-dom"
import { cn } from "@/lib/utils"
import { navItems } from "./nav"

export default function Sidebar() {
  return (
    <aside className="hidden h-screen w-[280px] flex-col border-r border-white/10 bg-black/40 p-4 backdrop-blur-xl lg:flex">
      <div className="flex items-center justify-between">
        <div className="text-sm font-semibold tracking-[0.12em] text-zinc-200">LINGO IMMERSIVE</div>
        <div className="rounded-full bg-emerald-400/15 px-2 py-1 text-[11px] text-emerald-300">MVP</div>
      </div>

      <div className="mt-6 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to === "/learn/demo" ? "/learn/en-a1-survival/en-a1-l1" : item.to}
            className={({ isActive }) =>
              cn(
                "group flex items-center gap-3 rounded-xl px-3 py-2 text-sm text-zinc-300 transition",
                "hover:bg-white/5 hover:text-zinc-100",
                isActive &&
                  "bg-emerald-400/10 text-zinc-100 shadow-[0_0_0_1px_rgba(16,185,129,.22)]",
              )
            }
          >
            <item.icon className="h-4 w-4 opacity-80 transition group-hover:opacity-100" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </div>

      <div className="mt-auto rounded-2xl bg-gradient-to-b from-emerald-400/15 to-transparent p-4 shadow-[0_0_0_1px_rgba(16,185,129,.20)]">
        <div className="text-sm font-semibold text-zinc-100">今日目标</div>
        <div className="mt-1 text-xs leading-relaxed text-zinc-300">
          15 分钟听力 + 10 分钟跟读 + 1 组语法短练
        </div>
      </div>
    </aside>
  )
}

