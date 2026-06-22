import { Link } from "react-router-dom"
import { ChevronRight, Filter } from "lucide-react"
import Button from "@/components/ui/Button"
import { Card, CardDesc, CardHeader, CardTitle } from "@/components/ui/Card"
import { courses } from "@/data/courses"
import { usePreferenceStore } from "@/stores/preferenceStore"

export default function Courses() {
  const activeLanguage = usePreferenceStore((s) => s.activeLanguage)
  const items = courses.filter((c) => c.language === activeLanguage)

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs text-zinc-400">分级课程体系</div>
          <div className="mt-1 text-2xl font-semibold tracking-tight">课程中心</div>
        </div>
        <Button variant="ghost" size="sm">
          <Filter className="h-4 w-4" /> 筛选（MVP）
        </Button>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {items.map((course) => (
          <Card key={course.id} className="group">
            <CardHeader>
              <div className="min-w-0">
                <CardTitle className="truncate">{course.title}</CardTitle>
                <CardDesc className="mt-1">{course.summary}</CardDesc>
              </div>
              <div className="flex items-center gap-2">
                <div className="rounded-full bg-white/5 px-2 py-1 text-xs text-zinc-300 shadow-[0_0_0_1px_rgba(255,255,255,.10)]">
                  {course.level}
                </div>
              </div>
            </CardHeader>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              {course.tags.slice(0, 4).map((t) => (
                <div
                  key={t}
                  className="rounded-full bg-emerald-400/10 px-2 py-1 text-[11px] text-emerald-200 shadow-[0_0_0_1px_rgba(16,185,129,.16)]"
                >
                  {t}
                </div>
              ))}
              <div className="ml-auto text-xs text-zinc-400">{course.totalLessons} 课时</div>
            </div>

            <div className="mt-5">
              <Link to={`/courses/${course.id}`} className="block">
                <Button variant="ghost" className="w-full justify-between">
                  查看详情 <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

