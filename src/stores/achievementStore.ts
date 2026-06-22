import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { PracticeModule } from "@/stores/learningStore"

type PracticeLog = Record<string, number>

type UserAchievementState = {
  claimedBadges: Record<string, true>
  practiceByDate: Record<string, PracticeLog>
}

type AchievementState = {
  byUserId: Record<string, UserAchievementState>
  ensureUser: (userId: string) => UserAchievementState
  recordPractice: (userId: string, dateISO: string, module: PracticeModule) => void
  claimBadge: (userId: string, badgeKey: string) => void
  hasBadge: (userId: string, badgeKey: string) => boolean
}

function todayISO(): string {
  return new Date().toISOString().slice(0, 10)
}

function emptyUser(): UserAchievementState {
  return { claimedBadges: {}, practiceByDate: {} }
}

export const useAchievementStore = create<AchievementState>()(
  persist(
    (set, get) => ({
      byUserId: {},
      ensureUser: (userId) => {
        const existing = get().byUserId[userId]
        if (existing) return existing
        const created = emptyUser()
        set((s) => ({ byUserId: { ...s.byUserId, [userId]: created } }))
        return created
      },
      recordPractice: (userId, dateISO, module) => {
        set((s) => {
          const user = s.byUserId[userId] ?? emptyUser()
          const date = dateISO || todayISO()
          const day = user.practiceByDate[date] ?? {}
          const nextDay = { ...day, [module]: (day[module] ?? 0) + 1 }
          const nextUser: UserAchievementState = {
            ...user,
            practiceByDate: { ...user.practiceByDate, [date]: nextDay },
          }
          return { byUserId: { ...s.byUserId, [userId]: nextUser } }
        })
      },
      claimBadge: (userId, badgeKey) => {
        set((s) => {
          const user = s.byUserId[userId] ?? emptyUser()
          if (user.claimedBadges[badgeKey]) return s
          const nextUser: UserAchievementState = {
            ...user,
            claimedBadges: { ...user.claimedBadges, [badgeKey]: true },
          }
          return { byUserId: { ...s.byUserId, [userId]: nextUser } }
        })
      },
      hasBadge: (userId, badgeKey) => {
        return Boolean(get().byUserId[userId]?.claimedBadges[badgeKey])
      },
    }),
    { name: "lingo-achievements" },
  ),
)

