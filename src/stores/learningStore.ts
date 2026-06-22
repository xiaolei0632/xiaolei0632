import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { LanguageCode } from "@/types/core"
import { courses, getLessonsByCourseId } from "@/data/courses"

export type PracticeModule = "vocab" | "grammar" | "shadowing" | "listening"

type DailyLog = { date: string; minutes: number }

type UserLearningState = {
  daily: Record<LanguageCode, DailyLog[]>
  streakDays: Record<LanguageCode, number>
  lastStudyDate: Record<LanguageCode, string | undefined>
  completedLessons: Record<string, true>
  weakPoints: Record<LanguageCode, Record<string, number>>
}

type LearningState = {
  byUserId: Record<string, UserLearningState>
  ensureUser: (userId: string) => UserLearningState
  logMinutes: (userId: string, language: LanguageCode, minutes: number, dateISO?: string) => void
  completeLesson: (userId: string, lessonId: string) => void
  addWeakPoint: (userId: string, language: LanguageCode, key: string, weight?: number) => void
  clearWeakPoint: (userId: string, language: LanguageCode, key: string) => void
  recommendNext: (userId: string, language: LanguageCode) => Array<
    | { type: "lesson"; id: string; title: string; reason: string }
    | { type: "practice"; module: PracticeModule; reason: string }
  >
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10)
}

function createEmptyUserState(): UserLearningState {
  return {
    daily: { en: [], ja: [], ko: [] },
    streakDays: { en: 0, ja: 0, ko: 0 },
    lastStudyDate: { en: undefined, ja: undefined, ko: undefined },
    completedLessons: {},
    weakPoints: { en: {}, ja: {}, ko: {} },
  }
}

function upsertDailyLog(logs: DailyLog[], date: string, minutes: number): DailyLog[] {
  const idx = logs.findIndex((l) => l.date === date)
  if (idx === -1) return [{ date, minutes }, ...logs].slice(0, 90)
  const next = logs.slice()
  next[idx] = { date, minutes: next[idx].minutes + minutes }
  return next
}

export const useLearningStore = create<LearningState>()(
  persist(
    (set, get) => ({
      byUserId: {},
      ensureUser: (userId) => {
        const existing = get().byUserId[userId]
        if (existing) return existing
        const created = createEmptyUserState()
        set((s) => ({ byUserId: { ...s.byUserId, [userId]: created } }))
        return created
      },
      logMinutes: (userId, language, minutes, dateISO) => {
        const date = dateISO ?? todayISO()
        set((s) => {
          const user = s.byUserId[userId] ?? createEmptyUserState()
          const last = user.lastStudyDate[language]
          const streak =
            !last
              ? 1
              : last === date
                ? user.streakDays[language]
                : new Date(date).getTime() - new Date(last).getTime() <= 24 * 60 * 60 * 1000
                  ? user.streakDays[language] + 1
                  : 1

          const nextUser: UserLearningState = {
            ...user,
            daily: { ...user.daily, [language]: upsertDailyLog(user.daily[language], date, minutes) },
            streakDays: { ...user.streakDays, [language]: streak },
            lastStudyDate: { ...user.lastStudyDate, [language]: date },
          }
          return { byUserId: { ...s.byUserId, [userId]: nextUser } }
        })
      },
      completeLesson: (userId, lessonId) => {
        set((s) => {
          const user = s.byUserId[userId] ?? createEmptyUserState()
          const nextUser: UserLearningState = {
            ...user,
            completedLessons: { ...user.completedLessons, [lessonId]: true },
          }
          return { byUserId: { ...s.byUserId, [userId]: nextUser } }
        })
      },
      addWeakPoint: (userId, language, key, weight = 1) => {
        set((s) => {
          const user = s.byUserId[userId] ?? createEmptyUserState()
          const current = user.weakPoints[language][key] ?? 0
          const nextUser: UserLearningState = {
            ...user,
            weakPoints: {
              ...user.weakPoints,
              [language]: { ...user.weakPoints[language], [key]: Math.min(20, current + weight) },
            },
          }
          return { byUserId: { ...s.byUserId, [userId]: nextUser } }
        })
      },
      clearWeakPoint: (userId, language, key) => {
        set((s) => {
          const user = s.byUserId[userId] ?? createEmptyUserState()
          const { [key]: _removed, ...rest } = user.weakPoints[language]
          const nextUser: UserLearningState = {
            ...user,
            weakPoints: { ...user.weakPoints, [language]: rest },
          }
          return { byUserId: { ...s.byUserId, [userId]: nextUser } }
        })
      },
      recommendNext: (userId, language) => {
        const user = get().byUserId[userId] ?? createEmptyUserState()

        const weak = Object.entries(user.weakPoints[language])
          .sort((a, b) => b[1] - a[1])
          .slice(0, 3)

        const practiceRecs =
          weak.length > 0
            ? [
                { type: "practice" as const, module: "vocab" as const, reason: `优先巩固薄弱点：${weak[0][0]}` },
                { type: "practice" as const, module: "grammar" as const, reason: "用短练把规则“刻进肌肉记忆”" },
              ]
            : [{ type: "practice" as const, module: "listening" as const, reason: "用短听力维持语言浸泡" }]

        const candidates = courses
          .filter((c) => c.language === language)
          .sort((a, b) => a.level.localeCompare(b.level))

        for (const course of candidates) {
          const lessons = getLessonsByCourseId(course.id)
          const nextLesson = lessons.find((l) => !user.completedLessons[l.id])
          if (nextLesson) {
            return [
              {
                type: "lesson" as const,
                id: nextLesson.id,
                title: `${course.title} · ${nextLesson.title}`,
                reason: "保持连续推进：下一节最短路径",
              },
              ...practiceRecs,
            ]
          }
        }

        return practiceRecs
      },
    }),
    { name: "lingo-learning" },
  ),
)

