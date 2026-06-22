import { useEffect } from "react"
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom"
import RequireAuth from "@/components/RequireAuth"
import AppShell from "@/components/layout/AppShell"
import { useAuthStore } from "@/stores/authStore"
import Home from "@/pages/Home"
import Landing from "@/pages/Landing"
import Login from "@/pages/Login"
import Register from "@/pages/Register"
import Courses from "@/pages/Courses"
import CourseDetail from "@/pages/CourseDetail"
import Learn from "@/pages/Learn"
import Practice from "@/pages/Practice"
import Progress from "@/pages/Progress"
import Path from "@/pages/Path"
import Community from "@/pages/Community"
import Achievements from "@/pages/Achievements"
import Settings from "@/pages/Settings"

export default function App() {
  const bootstrap = useAuthStore((s) => s.bootstrap)

  useEffect(() => {
    bootstrap()
  }, [bootstrap])

  return (
    <Router>
      <Routes>
        <Route path="/welcome" element={<Landing />} />
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />

        <Route element={<RequireAuth />}>
          <Route element={<AppShell />}>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:courseId" element={<CourseDetail />} />
            <Route path="/learn/:courseId/:lessonId" element={<Learn />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/progress" element={<Progress />} />
            <Route path="/path" element={<Path />} />
            <Route path="/community" element={<Community />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Route>

        <Route path="*" element={<Navigate to="/welcome" replace />} />
      </Routes>
    </Router>
  )
}
