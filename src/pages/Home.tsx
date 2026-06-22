import { Link } from "react-router-dom"
import { ChevronRight, Headphones, Mic, Sparkles } from "lucide-react"
import Button from "@/components/ui/Button"
import { Card, CardDesc, CardHeader, CardTitle } from "@/components/ui/Card"
import { useAuthStore } from "@/stores/authStore"
import { useLearningStore } from "@/stores/learningStore"
import { usePreferenceStore } from "@/stores/preferenceStore"

const langMeta = {
  en: { label: "英语", tone: "Emerald" },
  ja: { label: "日语", tone: "Sky" },
  ko: { label: "韩语", tone: "Amber" },
} as const

export default function Home() {
  const user = useAuthStore((s) => s.user)!
  const activeLanguage = usePreferenceStore((s) => s.activeLanguage)
  const setActiveLanguage = usePreferenceStore((s) => s.setActiveLanguage)
  const dailyMinutes = usePreferenceStore((s) => s.dailyMinutes)
  const target = usePreferenceStore((s) => s.target)

  const recommendNext = useLearningStore((s) => s.recommendNext)
  const logMinutes = useLearningStore((s) => s.logMinutes)
  const ensureUser = useLearningStore((s) => s.ensureUser)
  const state = ensureUser(user.id)

  const recs = recommendNext(user.id, activeLanguage)
  const nextLesson = recs.find((r) => r.type === "lesson") as
    | { type: "lesson"; id: string; title: string; reason: string }
    | undefined

  const minutes7d = state.daily[activeLanguage]
    .slice(0, 7)
    .reduce((sum, d) => sum + d.minutes, 0)

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-xs text-zinc-400">当前学习语种</div>
          <div className="mt-1 text-2xl font-semibold tracking-tight">{langMeta[activeLanguage].label}</div>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["en", "ja", "ko"] as const).map((lang) => (
            <Button
              key={lang}
              variant={lang === activeLanguage ? "primary" : "ghost"}
              size="sm"
              onClick={() => setActiveLanguage(lang)}
            >
              {langMeta[lang].label}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <div>
              <CardTitle>继续学习</CardTitle>
              <CardDesc className="mt-1">最短路径：课程推进 + 两个高频短练</CardDesc>
            </div>
            {nextLesson ? (
              <Link to={`/learn/${activeLanguage === "en" ? "en-a1-survival" : activeLanguage === "ja" ? "ja-a1-kana" : "ko-a1-hangul"}/${nextLesson.id}`}>
                <Button size="sm">
                  进入 <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            ) : null}
          </CardHeader>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-black/40 p-4 shadow-[0_0_0_1px_rgba(255,255,255,.08)]">
              <div className="text-xs text-zinc-400">下一节</div>
              <div className="mt-1 text-sm font-semibold text-zinc-100">
                {nextLesson ? nextLesson.title : "建议进行一次短练"}
              </div>
              <div className="mt-2 text-xs leading-relaxed text-zinc-400">{nextLesson?.reason}</div>
            </div>
            <div className="rounded-2xl bg-black/40 p-4 shadow-[0_0_0_1px_rgba(255,255,255,.08)]">
              <div className="text-xs text-zinc-400">今日计划</div>
              <div className="mt-1 text-sm font-semibold text-zinc-100">{dailyMinutes} 分钟</div>
              <div className="mt-2 text-xs leading-relaxed text-zinc-400">{target}</div>
              <div className="mt-3 flex gap-2">
                <Button size="sm" variant="ghost" onClick={() => logMinutes(user.id, activeLanguage, 10)}>
                  +10 分钟
                </Button>
                <Button size="sm" variant="ghost" onClick={() => logMinutes(user.id, activeLanguage, 25)}>
                  +25 分钟
                </Button>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <div>
              <CardTitle>本周概览</CardTitle>
              <CardDesc className="mt-1">学习时长与连击状态</CardDesc>
            </div>
          </CardHeader>
          <div className="space-y-3">
            <div className="flex items-end justify-between">
              <div className="text-xs text-zinc-400">7 天学习时长</div>
              <div className="text-sm font-semibold">{minutes7d} 分钟</div>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-emerald-400/80"
                style={{ width: `${Math.min(100, (minutes7d / (dailyMinutes * 5)) * 100)}%` }}
              />
            </div>
            <div className="flex items-end justify-between">
              <div className="text-xs text-zinc-400">连续打卡</div>
              <div className="text-sm font-semibold">{state.streakDays[activeLanguage]} 天</div>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-2">
              <Link to="/practice" className="block">
                <Button variant="ghost" size="sm" className="w-full">
                  <Sparkles className="h-4 w-4" /> 语法
                </Button>
              </Link>
              <Link to="/practice" className="block">
                <Button variant="ghost" size="sm" className="w-full">
                  <Mic className="h-4 w-4" /> 跟读
                </Button>
              </Link>
              <Link to="/practice" className="block">
                <Button variant="ghost" size="sm" className="w-full">
                  <Headphones className="h-4 w-4" /> 听力
                </Button>
              </Link>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
