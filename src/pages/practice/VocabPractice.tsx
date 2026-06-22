import { useMemo, useState } from "react"
import { Shuffle } from "lucide-react"
import Button from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { lessons } from "@/data/courses"
import { useAuthStore } from "@/stores/authStore"
import { useAchievementStore } from "@/stores/achievementStore"
import { useLearningStore } from "@/stores/learningStore"
import { usePreferenceStore } from "@/stores/preferenceStore"
import type { LanguageCode } from "@/types/core"
import { speak } from "@/utils/speech"

type Item = { term: string; meaning: string; example?: string }

function collectVocab(language: LanguageCode): Item[] {
  const items: Item[] = []
  for (const lesson of lessons.filter((l) => l.id.startsWith(language))) {
    for (const block of lesson.contentBlocks) {
      if (block.type === "vocab") {
        items.push(...block.items.map((i) => ({ term: i.term, meaning: i.meaning, example: i.example })))
      }
    }
  }
  return items
}

export default function VocabPractice() {
  const user = useAuthStore((s) => s.user)!
  const activeLanguage = usePreferenceStore((s) => s.activeLanguage)
  const addWeakPoint = useLearningStore((s) => s.addWeakPoint)
  const logMinutes = useLearningStore((s) => s.logMinutes)
  const recordPractice = useAchievementStore((s) => s.recordPractice)

  const vocab = useMemo(() => collectVocab(activeLanguage), [activeLanguage])
  const [idx, setIdx] = useState(0)
  const current = vocab[idx % Math.max(1, vocab.length)]

  if (!current) {
    return (
      <Card className="p-5 text-sm text-zinc-300">
        暂无词汇数据，请先完成一节课程再回来练习。
      </Card>
    )
  }

  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-xs text-zinc-400">单词记忆</div>
          <div className="mt-1 text-lg font-semibold text-zinc-100">{current.term}</div>
          <div className="mt-1 text-sm text-zinc-300">{current.meaning}</div>
          {current.example ? <div className="mt-2 text-xs text-zinc-400">{current.example}</div> : null}
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" onClick={() => speak(current.term, activeLanguage)}>
            播放
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setIdx((i) => i + Math.max(1, Math.floor(Math.random() * 3)))
            }}
          >
            <Shuffle className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <Button
          variant="ghost"
          onClick={() => {
            logMinutes(user.id, activeLanguage, 2)
            recordPractice(user.id, new Date().toISOString().slice(0, 10), "vocab")
            setIdx((i) => i + 1)
          }}
        >
          认识
        </Button>
        <Button
          onClick={() => {
            addWeakPoint(user.id, activeLanguage, `vocab:${current.term}`, 2)
            logMinutes(user.id, activeLanguage, 2)
            recordPractice(user.id, new Date().toISOString().slice(0, 10), "vocab")
            setIdx((i) => i + 1)
          }}
        >
          不熟
        </Button>
      </div>
    </Card>
  )
}
