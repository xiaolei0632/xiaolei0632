import { useMemo, useState } from "react"
import { Headphones } from "lucide-react"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import { Card } from "@/components/ui/Card"
import { useAuthStore } from "@/stores/authStore"
import { useAchievementStore } from "@/stores/achievementStore"
import { useLearningStore } from "@/stores/learningStore"
import { usePreferenceStore } from "@/stores/preferenceStore"
import type { LanguageCode } from "@/types/core"
import { speak } from "@/utils/speech"

function normalize(text: string) {
  return text.trim().toLowerCase().replace(/\s+/g, " ")
}

function sampleDictation(language: LanguageCode): { audio: string; answer: string; weakKey: string } {
  if (language === "en") return { audio: "Go straight and turn left.", answer: "Go straight and turn left.", weakKey: "listening:directions" }
  if (language === "ja") return { audio: "わたしはリンです。", answer: "わたしはリンです。", weakKey: "listening:intro" }
  return { audio: "만나서 반갑습니다.", answer: "만나서 반갑습니다.", weakKey: "listening:greeting" }
}

export default function ListeningPractice() {
  const user = useAuthStore((s) => s.user)!
  const activeLanguage = usePreferenceStore((s) => s.activeLanguage)
  const addWeakPoint = useLearningStore((s) => s.addWeakPoint)
  const clearWeakPoint = useLearningStore((s) => s.clearWeakPoint)
  const logMinutes = useLearningStore((s) => s.logMinutes)
  const recordPractice = useAchievementStore((s) => s.recordPractice)

  const item = useMemo(() => sampleDictation(activeLanguage), [activeLanguage])
  const [input, setInput] = useState("")
  const [result, setResult] = useState<"idle" | "correct" | "wrong">("idle")

  return (
    <Card className="p-5">
      <div className="text-xs text-zinc-400">听力训练 · 听写</div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant="ghost" size="sm" onClick={() => speak(item.audio, activeLanguage)}>
          <Headphones className="h-4 w-4" /> 播放
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            setInput("")
            setResult("idle")
          }}
        >
          清空
        </Button>
      </div>

      <div className="mt-4">
        <div className="mb-2 text-xs text-zinc-400">你听到的是：</div>
        <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="输入听写内容" />
      </div>

      <div className="mt-4 flex gap-2">
        <Button
          size="sm"
          onClick={() => {
            const ok = normalize(input) === normalize(item.answer)
            setResult(ok ? "correct" : "wrong")
            logMinutes(user.id, activeLanguage, 4)
            recordPractice(user.id, new Date().toISOString().slice(0, 10), "listening")
            if (ok) clearWeakPoint(user.id, activeLanguage, item.weakKey)
            else addWeakPoint(user.id, activeLanguage, item.weakKey, 3)
          }}
        >
          提交
        </Button>
        <Button
          size="sm"
          variant="ghost"
          onClick={() => {
            setInput("")
            setResult("idle")
          }}
        >
          下一组（MVP）
        </Button>
      </div>

      {result !== "idle" ? (
        <div
          className={
            "mt-3 rounded-xl px-3 py-2 text-xs shadow-[0_0_0_1px_rgba(255,255,255,.10)] " +
            (result === "correct" ? "bg-emerald-400/10 text-emerald-100" : "bg-rose-500/10 text-rose-200")
          }
        >
          {result === "correct" ? "正确！" : `正确答案：${item.answer}`}
        </div>
      ) : null}
    </Card>
  )
}
