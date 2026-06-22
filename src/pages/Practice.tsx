import { useMemo, useState } from "react"
import { BookOpen, Headphones, Mic, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"
import VocabPractice from "@/pages/practice/VocabPractice"
import GrammarPractice from "@/pages/practice/GrammarPractice"
import ShadowingPractice from "@/pages/practice/ShadowingPractice"
import ListeningPractice from "@/pages/practice/ListeningPractice"
import type { ComponentType } from "react"

type Tab = "vocab" | "grammar" | "shadowing" | "listening"

const tabs: Array<{ key: Tab; label: string; icon: ComponentType<{ className?: string }> }> = [
  { key: "vocab", label: "单词", icon: BookOpen },
  { key: "grammar", label: "语法", icon: Sparkles },
  { key: "shadowing", label: "跟读", icon: Mic },
  { key: "listening", label: "听力", icon: Headphones },
]

export default function Practice() {
  const [tab, setTab] = useState<Tab>("vocab")

  const panel = useMemo(() => {
    if (tab === "vocab") return <VocabPractice />
    if (tab === "grammar") return <GrammarPractice />
    if (tab === "shadowing") return <ShadowingPractice />
    return <ListeningPractice />
  }, [tab])

  return (
    <div className="space-y-5">
      <div>
        <div className="text-xs text-zinc-400">互动式学习模块</div>
        <div className="mt-1 text-2xl font-semibold tracking-tight">练习中心</div>
      </div>

      <div className="flex flex-wrap gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm transition",
              "shadow-[0_0_0_1px_rgba(255,255,255,.10)]",
              tab === t.key ? "bg-emerald-400/12 text-zinc-100" : "bg-white/5 text-zinc-300 hover:bg-white/8",
            )}
            onClick={() => setTab(t.key)}
          >
            <t.icon className="h-4 w-4" />
            {t.label}
          </button>
        ))}
      </div>

      {panel}
    </div>
  )
}
