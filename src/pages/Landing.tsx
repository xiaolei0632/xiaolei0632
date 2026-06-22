import { Link } from "react-router-dom"
import { ArrowRight, BookOpen, Flame, Mic, Sparkles, Users } from "lucide-react"
import Button from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#06070a] text-zinc-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,.20),transparent_42%),radial-gradient(circle_at_80%_10%,rgba(56,189,248,.12),transparent_44%),radial-gradient(circle_at_55%_85%,rgba(245,158,11,.10),transparent_40%)]" />
      <div className="relative mx-auto max-w-6xl px-6 py-12">
        <div className="flex items-center justify-between">
          <div className="text-sm font-semibold tracking-[0.16em] text-zinc-200">LINGO IMMERSIVE</div>
          <div className="flex items-center gap-2">
            <Link to="/auth/login">
              <Button variant="ghost" size="sm">
                登录
              </Button>
            </Link>
            <Link to="/auth/register">
              <Button size="sm">
                开始学习 <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.25fr_.75fr] lg:items-start">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/5 px-3 py-2 text-xs text-zinc-300 shadow-[0_0_0_1px_rgba(255,255,255,.10)]">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              英语 / 日语 / 韩语 · 分级课程 · 高频练习
            </div>
            <h1 className="mt-6 text-4xl font-semibold leading-tight tracking-tight lg:text-6xl">
              把语言泡在你的日常里
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300">
              不是“上课”，是“训练”。每一节课都配套词汇、语法、听力与跟读，把反馈写进进度曲线里，让你看得见自己在变强。
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/auth/register">
                <Button size="lg">
                  免费试用 <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/auth/login">
                <Button variant="ghost" size="lg">
                  我已有账号
                </Button>
              </Link>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <Card className="p-4">
                <div className="flex items-start gap-3">
                  <BookOpen className="h-5 w-5 text-emerald-300" />
                  <div>
                    <div className="text-sm font-semibold">分级课程体系</div>
                    <div className="mt-1 text-xs leading-relaxed text-zinc-400">
                      按语种与等级组织课程，配套能力标签与目标导向结构。
                    </div>
                  </div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-start gap-3">
                  <Mic className="h-5 w-5 text-emerald-300" />
                  <div>
                    <div className="text-sm font-semibold">跟读与听力训练</div>
                    <div className="mt-1 text-xs leading-relaxed text-zinc-400">
                      内置语音合成播放，支持录音回放，让输出成为日常。
                    </div>
                  </div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-start gap-3">
                  <Flame className="h-5 w-5 text-emerald-300" />
                  <div>
                    <div className="text-sm font-semibold">进度可视化</div>
                    <div className="mt-1 text-xs leading-relaxed text-zinc-400">
                      打卡、掌握度与薄弱点沉淀，复习清单自动生成。
                    </div>
                  </div>
                </div>
              </Card>
              <Card className="p-4">
                <div className="flex items-start gap-3">
                  <Sparkles className="h-5 w-5 text-emerald-300" />
                  <div>
                    <div className="text-sm font-semibold">个性化路径</div>
                    <div className="mt-1 text-xs leading-relaxed text-zinc-400">
                      根据薄弱点与目标推荐下一步，让学习保持最短有效路径。
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          <Card className="p-5">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">学习者社区</div>
                <div className="mt-1 text-xs text-zinc-400">打卡、提问、互相纠音</div>
              </div>
              <Users className="h-5 w-5 text-emerald-300" />
            </div>
            <div className="mt-4 space-y-3">
              {[
                { tag: "英语", text: "今天跟读 12 分钟，口腔肌肉终于有感觉了。" },
                { tag: "日语", text: "听写总漏助词，想要一组针对练习。" },
                { tag: "韩语", text: "发音规则太香，找到了学习节奏。" },
              ].map((p, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-black/40 p-4 shadow-[0_0_0_1px_rgba(255,255,255,.08)]"
                >
                  <div className="text-[11px] text-emerald-300">{p.tag}</div>
                  <div className="mt-1 text-sm leading-relaxed text-zinc-200">{p.text}</div>
                </div>
              ))}
            </div>
            <div className="mt-6">
              <Link to="/auth/register" className="block">
                <Button className="w-full">加入并开始第一节课</Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

