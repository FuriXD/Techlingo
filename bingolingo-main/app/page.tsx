"use client"

import { useState } from "react"
import { Dashboard } from "@/components/dashboard"
import { LessonFlow } from "@/components/lesson-flow"
import { Practice } from "@/components/practice"
import { Projects } from "@/components/projects"
import { AIMentor } from "@/components/ai-mentor"
import { LandingPage } from "@/components/landing-page"
import { AppSidebar } from "@/components/app-sidebar"
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"

type Screen = "dashboard" | "lesson" | "practice" | "projects" | "ai-mentor"

export default function Home() {
  const [isStarted, setIsStarted] = useState(false)
  const [currentScreen, setCurrentScreen] = useState<Screen>("dashboard")
  const [lessonId, setLessonId] = useState(0)

  const handleStartLesson = (id: number) => {
    setLessonId(id)
    setCurrentScreen("lesson")
  }

  const handleBackToDashboard = () => {
    setCurrentScreen("dashboard")
  }

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen)
  }

  if (!isStarted) {
    return <LandingPage onStart={() => setIsStarted(true)} />
  }

  // If in lesson flow, we might want to hide the sidebar and show full screen.
  // For standard Coursera/SaaS feel, lesson flow is often full screen.
  if (currentScreen === "lesson") {
    return <LessonFlow lessonId={lessonId} onBack={handleBackToDashboard} />
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background text-foreground">
        <AppSidebar currentScreen={currentScreen} onNavigate={handleNavigate} />
        
        <SidebarInset>
          <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
            <SidebarTrigger className="-ml-1" />
            <div className="w-full flex justify-between items-center">
              <h1 className="font-semibold capitalize text-sm">
                {currentScreen.replace("-", " ")}
              </h1>
              <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
                <span>🔥 4 Day Streak</span>
              </div>
            </div>
          </header>
          
          <main className="flex-1 overflow-auto p-4 md:p-8">
            <div className="mx-auto max-w-5xl">
              {currentScreen === "dashboard" && <Dashboard onStartLesson={handleStartLesson} />}
              {currentScreen === "practice" && <Practice />}
              {currentScreen === "projects" && <Projects />}
              {currentScreen === "ai-mentor" && <AIMentor />}
            </div>
          </main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
