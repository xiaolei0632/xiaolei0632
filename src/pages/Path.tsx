import { useMemo, useState } from "react"
import { Sparkles, Wand2 } from "lucide-react"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import { Card, CardDesc, CardHeader, CardTitle } from "@/components/ui/Card"
import { useAuthStore } from "@/stores/authStore"
import { useLearningStore } from "@/stores/learningStore"
import { usePreferenceStore } from "@/stores/preferenceStore"

export default function Path() {
  const user = useAuthStore((s) => s.user)!
  const activeLanguage = usePreferenceStore((s) => s.activeLanguage)
  const dailyMinutes = usePreferenceStore((s) => s.dailyMinutes)
  const target = usePreferenceStore((s) => s.target)
  const setDailyMinutes = usePreferenceStore((s) => s.setDailyMinutes)
  const setTarget = usePreferenceStore((s) => s.setTarget)

  const recommendNext = useLearningStore((s) => s.recommendNext)
  const recs = useMemo(() => recommendNext(user.id, activeLanguage), [activeLanguage, recommendNext, user.id])

  const [draftTarget, setDraftTarget] = useState(target ?? "")
  const [draftMinutes, setDraftMinutes] = useState(String(dailyMinutes))

  return (
    <div className="space-y-5">
      <div>
        <div className="text-xs text-zinc-400">个性化学习路径推荐</div>
        <div className="mt-1 text-2xl font-semibold tracking-tight">路径与计划</div>
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>目标设定</CardTitle>
            <CardDesc className="mt-1">用目标约束节奏，用节奏保护坚持</CardDesc>
          </div>
        </CardHeader>
        <div className="mt-3 grid gap-3 lg:grid-cols-2">
          <div>
            <div className="mb-2 text-xs text-zinc-400">你的目标</div>
            <Input value={draftTarget} onChange={(e) => setDraftTarget(e.target.value)} placeholder="例如：3个月达到日语N4听力" />
          </div>
          <div>
            <div className="mb-2 text-xs text-zinc-400">每日学习时长（分钟）</div>
            <Input value={draftMinutes} onChange={(e) => setDraftMinutes(e.target.value)} placeholder="例如：25" />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button
            size="sm"
            onClick={() => {
              const minutes = Math.max(5, Math.min(180, Number(draftMinutes) || dailyMinutes))
              setDailyMinutes(minutes)
              setTarget(draftTarget.trim() || undefined)
            }}
          >
            保存
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setDraftTarget("每周稳定学习 5 天，能在日常对话中更自然地听说")
              setDraftMinutes("25")
            }}
          >
            <Wand2 className="h-4 w-4" /> 一键生成（MVP）
          </Button>
        </div>
      </Card>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>下一步建议</CardTitle>
            <CardDesc className="mt-1">根据你的薄弱点与完成情况动态生成</CardDesc>
          </div>
        </CardHeader>
        <div className="mt-4 grid gap-3">
          {recs.map((r, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-black/40 p-4 shadow-[0_0_0_1px_rgba(255,255,255,.08)]"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="text-xs text-zinc-400">{r.type === "lesson" ? "课程推进" : "练习模块"}</div>
                  <div className="mt-1 truncate text-sm font-semibold text-zinc-100">
                    {r.type === "lesson" ? r.title : r.module}
                  </div>
                  <div className="mt-2 text-xs leading-relaxed text-zinc-400">{r.reason}</div>
                </div>
                <Sparkles className="h-4 w-4 text-emerald-300" />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

