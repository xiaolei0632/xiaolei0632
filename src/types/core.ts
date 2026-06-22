export type LanguageCode = "en" | "ja" | "ko"

export type Level = "A1" | "A2" | "B1" | "B2" | "C1" | "C2"

export type User = {
  id: string
  email: string
  displayName: string
  createdAt: string
}

export type AuthTokens = {
  accessToken: string
  refreshToken: string
}

export type Course = {
  id: string
  language: LanguageCode
  level: Level
  title: string
  summary: string
  tags: string[]
  totalLessons: number
}

export type LessonContentBlock =
  | { type: "dialog"; text: string }
  | { type: "note"; text: string }
  | { type: "vocab"; items: Array<{ term: string; ipa?: string; meaning: string; example?: string }> }
  | { type: "grammar"; point: string; explanation: string; examples: string[] }

export type Lesson = {
  id: string
  courseId: string
  title: string
  order: number
  contentBlocks: LessonContentBlock[]
}

