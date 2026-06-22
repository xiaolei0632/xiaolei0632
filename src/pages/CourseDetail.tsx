import { Link, useParams } from "react-router-dom"
import { ChevronLeft, Play } from "lucide-react"
import Button from "@/components/ui/Button"
import { Card, CardDesc, CardHeader, CardTitle } from "@/components/ui/Card"
import { getCourseById, getLessonsByCourseId } from "@/data/courses"
import { useAuthStore } from "@/stores/authStore"
import { useLearningStore } from "@/stores/learningStore"

export default function CourseDetail() {
  const { courseId } = useParams()
  const course = courseId ? getCourseById(courseId) : undefined
  const lessons = courseId ? getLessonsByCourseId(courseId) : []
  const user = useAuthStore((s) => s.user)!
  const completedLessons = useLearningStore((s) => s.byUserId[user.id]?.completedLessons ?? {})

  if (!course) {
    return (
      <div className="rounded-2xl bg-white/5 p-6 text-sm text-zinc-300 shadow-[0_0_0_1px_rgba(255,255,255,.10)]">
        课程不存在
      </div>
    )
  }

  const first = lessons[0]

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <Link to="/courses">
          <Button variant="ghost" size="sm">
            <ChevronLeft className="h-4 w-4" /> 返回课程中心
          </Button>
        </Link>
      </div>

      <Card>
        <CardHeader>
          <div className="min-w-0">
            <CardTitle className="truncate">{course.title}</CardTitle>
            <CardDesc className="mt-1">{course.summary}</CardDesc>
          </div>
          {first ? (
            <Link to={`/learn/${course.id}/${first.id}`}>
              <Button size="sm">
                <Play className="h-4 w-4" /> 开始学习
              </Button>
            </Link>
          ) : null}
        </CardHeader>

        <div className="mt-4 grid gap-3">
          {lessons.map((l) => {
            const done = Boolean(completedLessons[l.id])
            return (
              <Link key={l.id} to={`/learn/${course.id}/${l.id}`}>
                <div className="rounded-2xl bg-black/40 p-4 shadow-[0_0_0_1px_rgba(255,255,255,.08)] transition hover:bg-black/30">
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="text-xs text-zinc-400">第 {l.order} 节</div>
                      <div className="mt-1 truncate text-sm font-semibold text-zinc-100">{l.title}</div>
                    </div>
                    <div
                      className={
                        done
                          ? "rounded-full bg-emerald-400/15 px-2 py-1 text-[11px] text-emerald-200 shadow-[0_0_0_1px_rgba(16,185,129,.18)]"
                          : "rounded-full bg-white/5 px-2 py-1 text-[11px] text-zinc-300 shadow-[0_0_0_1px_rgba(255,255,255,.10)]"
                      }
                    >
                      {done ? "已完成" : "未学习"}
                    </div>
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </Card>
    </div>
  )
}

