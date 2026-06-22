import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { LanguageCode } from "@/types/core"

export type CommunityPost = {
  id: string
  language: LanguageCode
  authorName: string
  content: string
  likeCount: number
  createdAt: string
}

type CommunityState = {
  posts: CommunityPost[]
  addPost: (input: { language: LanguageCode; authorName: string; content: string }) => void
  likePost: (postId: string) => void
}

export const useCommunityStore = create<CommunityState>()(
  persist(
    (set, get) => ({
      posts: [
        {
          id: "seed-1",
          language: "en",
          authorName: "Alex",
          content: "今天跟读 10 分钟，发现自己最缺的是“节奏感”。",
          likeCount: 12,
          createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
        },
        {
          id: "seed-2",
          language: "ja",
          authorName: "Rin",
          content: "听写总是漏助词，有没有更针对的练习方式？",
          likeCount: 7,
          createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
        },
      ],
      addPost: ({ language, authorName, content }) => {
        const post: CommunityPost = {
          id: crypto.randomUUID(),
          language,
          authorName,
          content,
          likeCount: 0,
          createdAt: new Date().toISOString(),
        }
        set({ posts: [post, ...get().posts] })
      },
      likePost: (postId) => {
        set({
          posts: get().posts.map((p) => (p.id === postId ? { ...p, likeCount: p.likeCount + 1 } : p)),
        })
      },
    }),
    { name: "lingo-community" },
  ),
)
