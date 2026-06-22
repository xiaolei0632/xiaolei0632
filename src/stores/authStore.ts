import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { AuthTokens, User } from "@/types/core"
import { apiFetch } from "@/utils/api"

type AuthState = {
  user?: User
  tokens?: AuthTokens
  isBootstrapped: boolean
  bootstrap: () => Promise<void>
  register: (input: { email: string; password: string; displayName: string }) => Promise<void>
  login: (input: { email: string; password: string }) => Promise<void>
  logout: () => Promise<void>
}

type AuthResponse = {
  success: true
  user: User
  tokens: AuthTokens
}

type MeResponse = {
  success: true
  user: User
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: undefined,
      tokens: undefined,
      isBootstrapped: false,
      bootstrap: async () => {
        const tokens = get().tokens
        if (!tokens?.accessToken) {
          set({ isBootstrapped: true })
          return
        }

        try {
          const me = await apiFetch<MeResponse>("/api/auth/me", {
            headers: { Authorization: `Bearer ${tokens.accessToken}` },
          })
          set({ user: me.user, isBootstrapped: true })
        } catch {
          set({ user: undefined, tokens: undefined, isBootstrapped: true })
        }
      },
      register: async ({ email, password, displayName }) => {
        const data = await apiFetch<AuthResponse>("/api/auth/register", {
          method: "POST",
          body: JSON.stringify({ email, password, displayName }),
        })
        set({ user: data.user, tokens: data.tokens })
      },
      login: async ({ email, password }) => {
        const data = await apiFetch<AuthResponse>("/api/auth/login", {
          method: "POST",
          body: JSON.stringify({ email, password }),
        })
        set({ user: data.user, tokens: data.tokens })
      },
      logout: async () => {
        const userId = get().user?.id
        set({ user: undefined, tokens: undefined })
        if (!userId) return
        try {
          await apiFetch<{ success: true }>("/api/auth/logout", {
            method: "POST",
            body: JSON.stringify({ userId }),
          })
        } catch {
          return
        }
      },
    }),
    { name: "lingo-auth" },
  ),
)

