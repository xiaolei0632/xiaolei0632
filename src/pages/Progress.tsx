import { useMemo } from "react"
import { Flame, Target } from "lucide-react"
import { Card, CardDesc, CardHeader, CardTitle } from "@/components/ui/Card"
import Button from "@/components/ui/Button"
import { useAuthStore } from "@/stores/authStore"
import { useLearningStore } from "@/stores/learningStore"
import { usePreferenceStore } from "@/stores/preferenceStore"

function daysBack(n: number): string[] {
  const out: string[] = []
  const now = new Date()
  for (let i = 0; i < n; i++) {
    const d = new Date(now)
    d.setDate(now.getDate() - i)
    out.push(d.toISOString().slice(0, 10))
  }
  return out.reverse()
}

export default function Progress() {
  const user = useAuthStore((s) => s.user)!
  const activeLanguage = usePreferenceStore((s) => s.activeLanguage)
  const dailyMinutes = usePreferenceStore((s) => s.dailyMinutes)
  const state = useLearningStore((s) => s.byUserId[user.id])
  const logMinutes = useLearningStore((s) => s.logMinutes)

  const logs = state?.daily[activeLanguage] ?? []
  const map = useMemo(() => {
    const m = new Map<string, number>()
    for (const l of logs) m.set(l.date, l.minutes)
    return m
  }, [logs])

  const last14 = daysBack(14)
  const streak = state?.streakDays[activeLanguage] ?? 0
  const weak = Object.entries(state?.weakPoints[activeLanguage] ?? {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)

  return (
    <div className="space-y-5">
      <div>
        <div className="text-xs text-zinc-400">学习进度追踪</div>
        <div className="mt-1 text-2xl font-semibold tracking-tight">进度与复习</div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>学习日历（14 天）</CardTitle>
              <CardDesc className="mt-1">每次学习/练习都会累计分钟数</CardDesc>
            </div>
            <Button variant="ghost" size="sm" onClick={() => logMinutes(user.id, activeLanguage, 15)}>
              +15 分钟
            </Button>
          </CardHeader>

          <div className="mt-4 grid grid-cols-7 gap-2">
            {last14.map((d) => {
              const minutes = map.get(d) ?? 0
              const intensity =
                minutes === 0 ? "bg-white/5" : minutes < 10 ? "bg-emerald-400/15" : minutes < 25 ? "bg-emerald-400/28" : "bg-emerald-400/45"
              return (
                <div
                  key={d}
                  className={`h-10 rounded-xl shadow-[0_0_0_1px_rgba(255,255,255,.10)] ${intensity}`}
                  title={`${d} · ${minutes} 分钟`}
                />
              )
            })}
          </div>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>连击与目标</CardTitle>
              <CardDesc className="mt-1">让坚持变得有形</CardDesc>
            </div>
          </CardHeader>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-zinc-300">
                <Flame className="h-4 w-4 text-emerald-300" /> 连续打卡
              </div>
              <div className="text-sm font-semibold">{streak} 天</div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-zinc-300">
                <Target className="h-4 w-4 text-emerald-300" /> 今日目标
              </div>
              <div className="text-sm font-semibold">{dailyMinutes} 分钟</div>
            </div>
            <div className="rounded-2xl bg-black/40 p-4 text-xs leading-relaxed text-zinc-300 shadow-[0_0_0_1px_rgba(255,255,255,.08)]">
              建议：把今天拆成 3 段——课程 8 分钟 + 语法 3 分钟 + 听力 4 分钟。
            </div>
          </div>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>薄弱点（自动沉淀）</CardTitle>
            <CardDesc className="mt-1">练习错误会进入复习队列</CardDesc>
          </div>
        </CardHeader>
        {weak.length === 0 ? (
          <div className="mt-2 text-sm text-zinc-300">暂无薄弱点，保持推进即可。</div>
        ) : (
          <div className="mt-3 flex flex-wrap gap-2">
            {weak.map(([k, w]) => (
              <div
                key={k}
                className="rounded-full bg-rose-500/10 px-3 py-1 text-xs text-rose-200 shadow-[0_0_0_1px_rgba(244,63,94,.22)]"
              >
                {k} · {w}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
