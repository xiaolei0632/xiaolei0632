import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import { Card, CardDesc, CardHeader, CardTitle } from "@/components/ui/Card"
import { useAuthStore } from "@/stores/authStore"
import { usePreferenceStore } from "@/stores/preferenceStore"

export default function Settings() {
  const user = useAuthStore((s) => s.user)!
  const logout = useAuthStore((s) => s.logout)
  const activeLanguage = usePreferenceStore((s) => s.activeLanguage)
  const setActiveLanguage = usePreferenceStore((s) => s.setActiveLanguage)
  const dailyMinutes = usePreferenceStore((s) => s.dailyMinutes)
  const setDailyMinutes = usePreferenceStore((s) => s.setDailyMinutes)
  const target = usePreferenceStore((s) => s.target)
  const setTarget = usePreferenceStore((s) => s.setTarget)

  return (
    <div className="space-y-5">
      <div>
        <div className="text-xs text-zinc-400">账号与学习偏好</div>
        <div className="mt-1 text-2xl font-semibold tracking-tight">设置</div>
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>账号</CardTitle>
            <CardDesc className="mt-1">当前登录用户信息</CardDesc>
          </div>
        </CardHeader>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-black/40 p-4 shadow-[0_0_0_1px_rgba(255,255,255,.08)]">
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold text-zinc-100">{user.displayName}</div>
            <div className="truncate text-xs text-zinc-400">{user.email}</div>
          </div>
          <Button variant="danger" size="sm" onClick={logout}>
            退出登录
          </Button>
        </div>
      </Card>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>学习偏好</CardTitle>
            <CardDesc className="mt-1">这些设置会影响推荐与进度面板</CardDesc>
          </div>
        </CardHeader>

        <div className="mt-3 grid gap-4 lg:grid-cols-2">
          <div>
            <div className="mb-2 text-xs text-zinc-400">默认学习语种</div>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { key: "en", label: "英语" },
                  { key: "ja", label: "日语" },
                  { key: "ko", label: "韩语" },
                ] as const
              ).map((l) => (
                <Button
                  key={l.key}
                  size="sm"
                  variant={activeLanguage === l.key ? "primary" : "ghost"}
                  onClick={() => setActiveLanguage(l.key)}
                >
                  {l.label}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 text-xs text-zinc-400">每日学习时长（分钟）</div>
            <Input
              value={String(dailyMinutes)}
              onChange={(e) => setDailyMinutes(Math.max(5, Math.min(180, Number(e.target.value) || dailyMinutes)))}
            />
          </div>

          <div className="lg:col-span-2">
            <div className="mb-2 text-xs text-zinc-400">学习目标</div>
            <Input value={target ?? ""} onChange={(e) => setTarget(e.target.value || undefined)} placeholder="例如：3个月通过TOPIK II" />
          </div>
        </div>
      </Card>
    </div>
  )
}

