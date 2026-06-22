import type { LanguageCode } from "@/types/core"

const langMap: Record<LanguageCode, string> = {
  en: "en-US",
  ja: "ja-JP",
  ko: "ko-KR",
}

export function speak(text: string, language: LanguageCode) {
  if (!("speechSynthesis" in window)) return
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.lang = langMap[language]
  utterance.rate = 0.95
  utterance.pitch = 1
  window.speechSynthesis.cancel()
  window.speechSynthesis.speak(utterance)
}

