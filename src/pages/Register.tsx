import { useEffect, useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import Button from "@/components/ui/Button"
import Input from "@/components/ui/Input"
import { Card, CardDesc, CardHeader, CardTitle } from "@/components/ui/Card"
import { useAuthStore } from "@/stores/authStore"

export default function Register() {
  const navigate = useNavigate()
  const register = useAuthStore((s) => s.register)
  const user = useAuthStore((s) => s.user)

  const [displayName, setDisplayName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) navigate("/", { replace: true })
  }, [navigate, user])

  return (
    <div className="min-h-screen bg-[#06070a] text-zinc-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(16,185,129,.18),transparent_40%),radial-gradient(circle_at_80%_10%,rgba(56,189,248,.12),transparent_44%),radial-gradient(circle_at_55%_85%,rgba(245,158,11,.10),transparent_40%)]" />
      <div className="relative mx-auto flex min-h-screen max-w-6xl items-center px-6">
        <div className="w-full max-w-md">
          <Card>
            <CardHeader>
              <div>
                <CardTitle>注册</CardTitle>
                <CardDesc className="mt-1">创建账号后即可开始第一条学习路径</CardDesc>
              </div>
              <Link to="/welcome" className="text-xs text-zinc-400 hover:text-zinc-200">
                返回导览
              </Link>
            </CardHeader>

            <form
              className="space-y-3"
              onSubmit={async (e) => {
                e.preventDefault()
                setError(null)
                setLoading(true)
                try {
                  await register({ email, password, displayName })
                  navigate("/", { replace: true })
                } catch (err) {
                  setError(err instanceof Error ? err.message : "REGISTER_FAILED")
                } finally {
                  setLoading(false)
                }
              }}
            >
              <div>
                <div className="mb-2 text-xs text-zinc-400">昵称</div>
                <Input value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="比如：小林" />
              </div>
              <div>
                <div className="mb-2 text-xs text-zinc-400">邮箱</div>
                <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
              </div>
              <div>
                <div className="mb-2 text-xs text-zinc-400">密码</div>
                <Input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="至少 8 位（MVP 不强制）"
                />
              </div>

              {error ? (
                <div className="rounded-xl bg-rose-500/10 px-3 py-2 text-xs text-rose-200 shadow-[0_0_0_1px_rgba(244,63,94,.25)]">
                  {error}
                </div>
              ) : null}

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "创建中…" : "创建账号"}
              </Button>
            </form>

            <div className="mt-4 text-xs text-zinc-400">
              已有账号？{" "}
              <Link to="/auth/login" className="text-emerald-300 hover:text-emerald-200">
                去登录
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

