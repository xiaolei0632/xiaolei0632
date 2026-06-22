import { useMemo, useRef, useState } from "react"
import { Mic, Pause, Play } from "lucide-react"
import Button from "@/components/ui/Button"
import { Card } from "@/components/ui/Card"
import { useAuthStore } from "@/stores/authStore"
import { useAchievementStore } from "@/stores/achievementStore"
import { useLearningStore } from "@/stores/learningStore"
import { usePreferenceStore } from "@/stores/preferenceStore"
import type { LanguageCode } from "@/types/core"
import { speak } from "@/utils/speech"

function sampleSentence(language: LanguageCode): string {
  if (language === "en") return "Can I get a latte, please?"
  if (language === "ja") return "すみません、駅はどこですか。"
  return "아메리카노 한 잔 주세요."
}

export default function ShadowingPractice() {
  const user = useAuthStore((s) => s.user)!
  const activeLanguage = usePreferenceStore((s) => s.activeLanguage)
  const logMinutes = useLearningStore((s) => s.logMinutes)
  const recordPractice = useAchievementStore((s) => s.recordPractice)

  const sentence = useMemo(() => sampleSentence(activeLanguage), [activeLanguage])
  const recorderRef = useRef<MediaRecorder | null>(null)
  const chunksRef = useRef<BlobPart[]>([])

  const [status, setStatus] = useState<"idle" | "recording" | "ready">("idle")
  const [audioUrl, setAudioUrl] = useState<string | null>(null)

  async function start() {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      const recorder = new MediaRecorder(stream)
      recorderRef.current = recorder
      chunksRef.current = []

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data)
      }
      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType })
        const url = URL.createObjectURL(blob)
        setAudioUrl(url)
        setStatus("ready")
        stream.getTracks().forEach((t) => t.stop())
      }

      recorder.start()
      setStatus("recording")
    } catch {
      setStatus("idle")
    }
  }

  function stop() {
    const r = recorderRef.current
    if (!r) return
    r.stop()
    logMinutes(user.id, activeLanguage, 5)
    recordPractice(user.id, new Date().toISOString().slice(0, 10), "shadowing")
    setTimeout(() => {
      recorderRef.current = null
    }, 0)
  }

  return (
    <Card className="p-5">
      <div className="text-xs text-zinc-400">口语跟读</div>
      <div className="mt-2 text-lg font-semibold text-zinc-100">{sentence}</div>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button variant="ghost" size="sm" onClick={() => speak(sentence, activeLanguage)}>
          <Play className="h-4 w-4" /> 播放示例
        </Button>
        {status !== "recording" ? (
          <Button size="sm" onClick={start}>
            <Mic className="h-4 w-4" /> 开始录音
          </Button>
        ) : (
          <Button size="sm" variant="danger" onClick={stop}>
            <Pause className="h-4 w-4" /> 停止
          </Button>
        )}
      </div>

      <div className="mt-4 rounded-2xl bg-black/40 p-4 text-sm text-zinc-300 shadow-[0_0_0_1px_rgba(255,255,255,.08)]">
        跟读建议：先听一遍把节奏记住，再录音对比自己的停顿与重音。
      </div>

      {audioUrl ? (
        <div className="mt-4">
          <div className="mb-2 text-xs text-zinc-400">你的录音</div>
          <audio controls src={audioUrl} className="w-full" />
        </div>
      ) : null}
    </Card>
  )
}
