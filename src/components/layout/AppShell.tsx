import { Outlet } from "react-router-dom"
import Sidebar from "./Sidebar"
import Topbar from "./Topbar"

export default function AppShell() {
  return (
    <div className="min-h-screen bg-[#06070a] text-zinc-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(16,185,129,.18),transparent_40%),radial-gradient(circle_at_80%_10%,rgba(56,189,248,.12),transparent_42%),radial-gradient(circle_at_60%_90%,rgba(245,158,11,.10),transparent_35%)]" />
      <div className="relative flex">
        <Sidebar />
        <div className="min-h-screen flex-1">
          <Topbar />
          <main className="p-5 lg:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

