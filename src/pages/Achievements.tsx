import { useMemo } from "react"
import { Award, Check, Crown, Gift, Users } from "lucide-react"
import Button from "@/components/ui/Button"
import { Card, CardDesc, CardHeader, CardTitle } from "@/components/ui/Card"
import { useAuthStore } from "@/stores/authStore"
import { useAchievementStore } from "@/stores/achievementStore"
import { useCommunityStore } from "@/stores/communityStore"
import { useLearningStore } from "@/stores/learningStore"
import { usePreferenceStore } from "@/stores/preferenceStore"

function todayISO(): string {
  return new Date().toISOString().slice(0, 10)
}

export default function Achievements() {
  const user = useAuthStore((s) => s.user)!
  const activeLanguage = usePreferenceStore((s) => s.activeLanguage)
  const learning = useLearningStore((s) => s.byUserId[user.id])
  const ensureAch = useAchievementStore((s) => s.ensureUser)
  const claimBadge = useAchievementStore((s) => s.claimBadge)
  const hasBadge = useAchievementStore((s) => s.hasBadge)
  const communityPosts = useCommunityStore((s) => s.posts)

  const ach = ensureAch(user.id)
  const date = todayISO()
  const todayPractice = ach.practiceByDate[date] ?? {}

  const xp = useMemo(() => {
    if (!learning) return 0
    const sumMinutes = Object.values(learning.daily)
      .flat()
      .reduce((sum, d) => sum + d.minutes, 0)
    const practiceCount = Object.values(ach.practiceByDate)
      .flatMap((d) => Object.values(d))
      .reduce((sum, n) => sum + n, 0)
    return sumMinutes * 2 + practiceCount * 5
  }, [ach.practiceByDate, learning])

  const level = Math.max(1, Math.floor(xp / 120) + 1)
  const nextLevelXp = level * 120

  const streak = learning?.streakDays[activeLanguage] ?? 0
  const hasCommunity = communityPosts.some((p) => p.authorName === user.displayName)

  const badgeDefs = [
    {
      key: "streak-3",
      title: "连击点火",
      desc: "任一语种连续打卡 3 天",
      icon: Crown,
      ok: streak >= 3,
    },
    {
      key: "practice-all-today",
      title: "四练合一",
      desc: "今天完成 单词/语法/跟读/听力 各 1 次",
      icon: Gift,
      ok: ["vocab", "grammar", "shadowing", "listening"].every((k) => (todayPractice as any)[k] > 0),
    },
    {
      key: "community-first",
      title: "第一次发声",
      desc: "在社区发布第一条动态",
      icon: Users,
      ok: hasCommunity,
    },
  ] as const

  return (
    <div className="space-y-5">
      <div>
        <div className="text-xs text-zinc-400">成就激励系统</div>
        <div className="mt-1 text-2xl font-semibold tracking-tight">成就与等级</div>
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>等级</CardTitle>
            <CardDesc className="mt-1">通过学习时长与练习累积经验</CardDesc>
          </div>
          <div className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-sm shadow-[0_0_0_1px_rgba(255,255,255,.10)]">
            <Award className="h-4 w-4 text-emerald-300" /> Lv.{level}
          </div>
        </CardHeader>
        <div className="mt-4">
          <div className="flex items-end justify-between">
            <div className="text-xs text-zinc-400">经验值</div>
            <div className="text-sm font-semibold">
              {xp} / {nextLevelXp}
            </div>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
            <div className="h-full rounded-full bg-emerald-400/80" style={{ width: `${Math.min(100, (xp / nextLevelXp) * 100)}%` }} />
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>徽章</CardTitle>
            <CardDesc className="mt-1">完成条件后可领取（MVP）</CardDesc>
          </div>
        </CardHeader>
        <div className="mt-4 grid gap-3 lg:grid-cols-3">
          {badgeDefs.map((b) => {
            const claimed = hasBadge(user.id, b.key)
            const Icon = b.icon
            return (
              <div
                key={b.key}
                className="rounded-2xl bg-black/40 p-4 shadow-[0_0_0_1px_rgba(255,255,255,.08)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-zinc-100">
                      <Icon className="h-4 w-4 text-emerald-300" /> {b.title}
                    </div>
                    <div className="mt-2 text-xs leading-relaxed text-zinc-400">{b.desc}</div>
                  </div>
                  {claimed ? (
                    <div className="rounded-full bg-emerald-400/15 px-2 py-1 text-[11px] text-emerald-200 shadow-[0_0_0_1px_rgba(16,185,129,.18)]">
                      已领取
                    </div>
                  ) : b.ok ? (
                    <Button size="sm" onClick={() => claimBadge(user.id, b.key)}>
                      <Check className="h-4 w-4" /> 领取
                    </Button>
                  ) : (
                    <div className="rounded-full bg-white/5 px-2 py-1 text-[11px] text-zinc-300 shadow-[0_0_0_1px_rgba(255,255,255,.10)]">
                      未达成
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </Card>
    </div>
  )
}

