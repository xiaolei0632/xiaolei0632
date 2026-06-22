import { useMemo } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { ChevronLeft, Headphones, Mic, Sparkles } from "lucide-react"
import Button from "@/components/ui/Button"
import { Card, CardDesc, CardHeader, CardTitle } from "@/components/ui/Card"
import { getCourseById, getLessonById, getLessonsByCourseId } from "@/data/courses"
import { useAuthStore } from "@/stores/authStore"
import { useLearningStore } from "@/stores/learningStore"
import type { LanguageCode, LessonContentBlock } from "@/types/core"
import { speak } from "@/utils/speech"

function renderBlock(block: LessonContentBlock, language: LanguageCode) {
  if (block.type === "dialog") {
    return (
      <div className="rounded-2xl bg-black/40 p-4 shadow-[0_0_0_1px_rgba(255,255,255,.08)]">
        <div className="flex items-start justify-between gap-3">
          <div className="text-sm leading-relaxed text-zinc-100">{block.text}</div>
          <Button variant="ghost" size="sm" onClick={() => speak(block.text, language)}>
            <Headphones className="h-4 w-4" />
          </Button>
        </div>
      </div>
    )
  }

  if (block.type === "note") {
    return (
      <div className="rounded-2xl bg-emerald-400/10 p-4 text-sm text-emerald-100 shadow-[0_0_0_1px_rgba(16,185,129,.18)]">
        {block.text}
      </div>
    )
  }

  if (block.type === "vocab") {
    return (
      <div className="rounded-2xl bg-black/40 p-4 shadow-[0_0_0_1px_rgba(255,255,255,.08)]">
        <div className="text-xs font-semibold tracking-[0.14em] text-zinc-400">VOCAB</div>
        <div className="mt-3 grid gap-2">
          {block.items.map((it) => (
            <div
              key={it.term}
              className="rounded-xl bg-white/5 p-3 shadow-[0_0_0_1px_rgba(255,255,255,.08)]"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="text-sm font-semibold text-zinc-100">{it.term}</div>
                <div className="text-xs text-zinc-400">{it.ipa}</div>
              </div>
              <div className="mt-1 text-sm text-zinc-300">{it.meaning}</div>
              {it.example ? <div className="mt-2 text-xs text-zinc-400">{it.example}</div> : null}
            </div>
          ))}
        </div>
      </div>
    )
  }

  if (block.type === "grammar") {
    return (
      <div className="rounded-2xl bg-black/40 p-4 shadow-[0_0_0_1px_rgba(255,255,255,.08)]">
        <div className="text-xs font-semibold tracking-[0.14em] text-zinc-400">GRAMMAR</div>
        <div className="mt-2 text-sm font-semibold text-zinc-100">{block.point}</div>
        <div className="mt-2 text-sm leading-relaxed text-zinc-300">{block.explanation}</div>
        <div className="mt-3 space-y-2">
          {block.examples.map((ex) => (
            <div key={ex} className="rounded-xl bg-white/5 p-3 text-sm text-zinc-200">
              {ex}
            </div>
          ))}
        </div>
      </div>
    )
  }

  return null
}

export default function Learn() {
  const { courseId, lessonId } = useParams()
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)!
  const logMinutes = useLearningStore((s) => s.logMinutes)
  const completeLesson = useLearningStore((s) => s.completeLesson)

  const course = courseId ? getCourseById(courseId) : undefined
  const lesson = lessonId ? getLessonById(lessonId) : undefined

  const list = useMemo(() => {
    if (!courseId) return []
    return getLessonsByCourseId(courseId)
  }, [courseId])

  if (!course || !lesson) {
    return (
      <div className="rounded-2xl bg-white/5 p-6 text-sm text-zinc-300 shadow-[0_0_0_1px_rgba(255,255,255,.10)]">
        课程或课时不存在
      </div>
    )
  }

  const language = course.language
  const idx = list.findIndex((l) => l.id === lesson.id)
  const prev = idx > 0 ? list[idx - 1] : undefined
  const next = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : undefined

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
            <ChevronLeft className="h-4 w-4" /> 返回
          </Button>
          <div className="text-xs text-zinc-400">
            {course.title} · 第 {lesson.order} 节
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link to="/practice">
            <Button variant="ghost" size="sm">
              <Sparkles className="h-4 w-4" /> 语法短练
            </Button>
          </Link>
          <Link to="/practice">
            <Button variant="ghost" size="sm">
              <Mic className="h-4 w-4" /> 跟读练习
            </Button>
          </Link>
          <Button
            size="sm"
            onClick={() => {
              logMinutes(user.id, language, 8)
              completeLesson(user.id, lesson.id)
              if (next) navigate(`/learn/${course.id}/${next.id}`)
            }}
          >
            完成并继续
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <div className="min-w-0">
            <CardTitle className="truncate">{lesson.title}</CardTitle>
            <CardDesc className="mt-1">点击耳机图标可播放示例音频（浏览器语音合成）</CardDesc>
          </div>
        </CardHeader>
        <div className="mt-4 grid gap-3">
          {lesson.contentBlocks.map((b, i) => (
            <div key={i}>{renderBlock(b, language)}</div>
          ))}
        </div>
      </Card>

      <div className="flex items-center justify-between">
        {prev ? (
          <Link to={`/learn/${course.id}/${prev.id}`}>
            <Button variant="ghost">上一节</Button>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link to={`/learn/${course.id}/${next.id}`}>
            <Button variant="ghost">下一节</Button>
          </Link>
        ) : (
          <Link to={`/courses/${course.id}`}>
            <Button variant="ghost">返回课程详情</Button>
          </Link>
        )}
      </div>
    </div>
  )
}

