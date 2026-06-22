import { useMemo, useState } from "react"
import { Heart, Send } from "lucide-react"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import { Card, CardDesc, CardHeader, CardTitle } from "@/components/ui/Card"
import { useAuthStore } from "@/stores/authStore"
import { useCommunityStore } from "@/stores/communityStore"
import { usePreferenceStore } from "@/stores/preferenceStore"

export default function Community() {
  const user = useAuthStore((s) => s.user)!
  const activeLanguage = usePreferenceStore((s) => s.activeLanguage)
  const posts = useCommunityStore((s) => s.posts)
  const addPost = useCommunityStore((s) => s.addPost)
  const likePost = useCommunityStore((s) => s.likePost)

  const [content, setContent] = useState("")

  const filtered = useMemo(
    () => posts.filter((p) => p.language === activeLanguage),
    [activeLanguage, posts],
  )

  return (
    <div className="space-y-5">
      <div>
        <div className="text-xs text-zinc-400">社区交流</div>
        <div className="mt-1 text-2xl font-semibold tracking-tight">学习者社区</div>
      </div>

      <Card>
        <CardHeader>
          <div>
            <CardTitle>发一条学习动态</CardTitle>
            <CardDesc className="mt-1">打卡、提问、分享你的学习方法</CardDesc>
          </div>
        </CardHeader>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row">
          <Input value={content} onChange={(e) => setContent(e.target.value)} placeholder="例如：今天跟读 8 分钟，卡在重音…" />
          <Button
            onClick={() => {
              const text = content.trim()
              if (!text) return
              addPost({ language: activeLanguage, authorName: user.displayName, content: text })
              setContent("")
            }}
          >
            <Send className="h-4 w-4" /> 发布
          </Button>
        </div>
      </Card>

      <div className="grid gap-3">
        {filtered.map((p) => (
          <div
            key={p.id}
            className="rounded-2xl bg-white/5 p-5 shadow-[0_0_0_1px_rgba(255,255,255,.10)]"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="min-w-0">
                <div className="truncate text-sm font-semibold text-zinc-100">{p.authorName}</div>
                <div className="text-xs text-zinc-400">{new Date(p.createdAt).toLocaleString()}</div>
              </div>
              <Button variant="ghost" size="sm" onClick={() => likePost(p.id)}>
                <Heart className="h-4 w-4" /> {p.likeCount}
              </Button>
            </div>
            <div className="mt-3 text-sm leading-relaxed text-zinc-200">{p.content}</div>
          </div>
        ))}
        {filtered.length === 0 ? (
          <div className="rounded-2xl bg-white/5 p-6 text-sm text-zinc-300 shadow-[0_0_0_1px_rgba(255,255,255,.10)]">
            该语种暂无动态，发第一条吧。
          </div>
        ) : null}
      </div>
    </div>
  )
}

