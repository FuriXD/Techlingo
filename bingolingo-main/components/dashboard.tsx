"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { getLearningPaths } from "@/app/actions/learning"

interface DashboardProps {
  onStartLesson: (id: number) => void
}

interface LearningPath {
  id: number
  title: string
  description: string
  progress: number
  completed: number
  total: number
  icon: string
}

export function Dashboard({ onStartLesson }: DashboardProps) {
  const [paths, setPaths] = useState<LearningPath[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    async function loadPaths() {
      const data = await getLearningPaths()
      setPaths(data)
      setIsLoading(false)
    }
    loadPaths()
  }, [])

  return (
    <div className="space-y-8">
      {/* Welcome Banner */}
      <div className="rounded-2xl bg-card border shadow-sm p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">Welcome back, Developer</h2>
          <p className="text-muted-foreground text-balance max-w-lg">
            Pick up where you left off or start something new to expand your skill set.
          </p>
        </div>
        <div className="bg-primary/10 rounded-xl p-4 flex flex-col items-center justify-center min-w-[120px]">
          <span className="text-3xl font-bold text-primary">
            {paths.filter(p => p.progress > 0).length}
          </span>
          <span className="text-xs font-medium text-primary/80 uppercase tracking-wider">Active Paths</span>
        </div>
      </div>

      {/* Course Grid */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold tracking-tight">Your Learning Paths</h3>
        </div>
        {isLoading ? (
          <div className="flex justify-center p-12">
            <div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {paths.map((path) => (
              <Card key={path.id} className="p-6 flex flex-col h-full bg-card hover:border-primary/50 transition-colors shadow-sm">
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-2xl">
                    {path.icon}
                  </div>
                  {path.progress > 0 && path.progress < 100 && (
                    <span className="text-xs font-medium bg-primary/10 text-primary px-2.5 py-1 rounded-full">
                      In Progress
                    </span>
                  )}
                  {path.progress === 100 && (
                    <span className="text-xs font-medium bg-green-500/10 text-green-500 px-2.5 py-1 rounded-full">
                      Completed
                    </span>
                  )}
                </div>
                
                <h4 className="text-lg font-bold mb-2">{path.title}</h4>
                <p className="text-sm text-muted-foreground mb-6 flex-1 line-clamp-2">
                  {path.description}
                </p>
                
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground font-medium">
                        {path.progress}% Complete
                      </span>
                      <span className="text-muted-foreground">
                        {path.completed}/{path.total} Lessons
                      </span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-primary transition-all duration-500 ease-in-out" 
                        style={{ width: `${path.progress}%` }}
                      />
                    </div>
                  </div>
                  <Button 
                    className="w-full" 
                    variant={path.progress === 0 ? "outline" : "default"}
                    onClick={() => onStartLesson(path.id)}
                    disabled={path.total === 0}
                  >
                    {path.total === 0 ? "Coming Soon" : path.progress === 0 ? "Start Path" : "Continue Learning"}
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
