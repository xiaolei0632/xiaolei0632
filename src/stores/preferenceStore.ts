import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { LanguageCode } from "@/types/core"

type PreferenceState = {
  activeLanguage: LanguageCode
  dailyMinutes: number
  target?: string
  setActiveLanguage: (lang: LanguageCode) => void
  setDailyMinutes: (minutes: number) => void
  setTarget: (target?: string) => void
}

export const usePreferenceStore = create<PreferenceState>()(
  persist(
    (set) => ({
      activeLanguage: "en",
      dailyMinutes: 25,
      target: "每周可连续学习 5 天",
      setActiveLanguage: (lang) => set({ activeLanguage: lang }),
      setDailyMinutes: (minutes) => set({ dailyMinutes: minutes }),
      setTarget: (target) => set({ target }),
    }),
    { name: "lingo-preferences" },
  ),
)

