import { useMemo, useState } from "react"
import Button from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { useAuthStore } from "@/stores/authStore"
import { useAchievementStore } from "@/stores/achievementStore"
import { useLearningStore } from "@/stores/learningStore"
import { usePreferenceStore } from "@/stores/preferenceStore"
import type { LanguageCode } from "@/types/core"

type Question = {
  prompt: string
  choices: string[]
  answer: number
  weakKey: string
}

function getQuestions(language: LanguageCode): Question[] {
  if (language === "en") {
    return [
      { prompt: "I ___ from China.", choices: ["am", "is", "are"], answer: 0, weakKey: "grammar:be" },
      { prompt: "She ___ here.", choices: ["am", "is", "are"], answer: 1, weakKey: "grammar:be" },
    ]
  }
  if (language === "ja") {
    return [
      {
        prompt: "わたしは学生___。",
        choices: ["です", "ます", "でした"],
        answer: 0,
        weakKey: "grammar:desu-masu",
      },
    ]
  }
  return [
    {
      prompt: "저는 학생___。",
      choices: ["입니다", "있습니다", "하세요"],
      answer: 0,
      weakKey: "grammar:imnida",
    },
  ]
}

export default function GrammarPractice() {
  const user = useAuthStore((s) => s.user)!
  const activeLanguage = usePreferenceStore((s) => s.activeLanguage)
  const addWeakPoint = useLearningStore((s) => s.addWeakPoint)
  const clearWeakPoint = useLearningStore((s) => s.clearWeakPoint)
  const logMinutes = useLearningStore((s) => s.logMinutes)
  const recordPractice = useAchievementStore((s) => s.recordPractice)

  const questions = useMemo(() => getQuestions(activeLanguage), [activeLanguage])
  const [idx, setIdx] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [result, setResult] = useState<"idle" | "correct" | "wrong">("idle")

  const q = questions[idx % questions.length]

  return (
    <Card className="p-5">
      <div className="text-xs text-zinc-400">语法短练</div>
      <div className="mt-2 text-lg font-semibold text-zinc-100">{q.prompt}</div>

      <div className="mt-4 grid gap-2">
        {q.choices.map((c, i) => {
          const active = selected === i
          return (
            <button
              key={c}
              className={
                "rounded-2xl px-4 py-3 text-left text-sm transition " +
                (active
                  ? "bg-emerald-400/12 text-zinc-100 shadow-[0_0_0_1px_rgba(16,185,129,.22)]"
                  : "bg-white/5 text-zinc-300 shadow-[0_0_0_1px_rgba(255,255,255,.08)] hover:bg-white/8")
              }
              onClick={() => {
                setSelected(i)
                setResult("idle")
              }}
            >
              {c}
            </button>
          )
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <Button
          size="sm"
          onClick={() => {
            if (selected === null) return
            const ok = selected === q.answer
            setResult(ok ? "correct" : "wrong")
            logMinutes(user.id, activeLanguage, 3)
            recordPractice(user.id, new Date().toISOString().slice(0, 10), "grammar")
            if (ok) clearWeakPoint(user.id, activeLanguage, q.weakKey)
            else addWeakPoint(user.id, activeLanguage, q.weakKey, 3)
          }}
        >
          提交
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            setSelected(null)
            setResult("idle")
            setIdx((i) => i + 1)
          }}
        >
          下一题
        </Button>
      </div>

      {result !== "idle" ? (
        <div
          className={
            "mt-3 rounded-xl px-3 py-2 text-xs shadow-[0_0_0_1px_rgba(255,255,255,.10)] " +
            (result === "correct" ? "bg-emerald-400/10 text-emerald-100" : "bg-rose-500/10 text-rose-200")
          }
        >
          {result === "correct" ? "正确！" : `不对噢，正确答案是：${q.choices[q.answer]}`}
        </div>
      ) : null}
    </Card>
  )
}
