"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function Practice() {
  const exercises = [
    { id: 1, title: "Daily Coding Puzzle", type: "Algorithm", difficulty: "Medium", icon: "🧩" },
    { id: 2, title: "Debug the Code", type: "Python", difficulty: "Easy", icon: "🐛" },
    { id: 3, title: "Flashcards", type: "Tech Terms", difficulty: "All Levels", icon: "🎴" },
    { id: 4, title: "Prompt Engineering", type: "Gen AI", difficulty: "Hard", icon: "🗣️" },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">Practice Arena</h2>
        <p className="text-muted-foreground max-w-2xl">
          Sharpen your skills with daily coding exercises, debugging challenges, and interactive quizzes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {exercises.map((exercise) => (
          <Card key={exercise.id} className="p-6 flex flex-col justify-between hover:border-primary/50 transition-colors cursor-pointer group">
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 rounded-lg bg-muted flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                {exercise.icon}
              </div>
              <div className="bg-muted px-2.5 py-1 rounded-md text-xs font-medium text-muted-foreground border">
                {exercise.difficulty}
              </div>
            </div>
            
            <div>
              <p className="text-xs font-mono text-primary mb-1 uppercase tracking-wider">{exercise.type}</p>
              <h3 className="text-lg font-bold">{exercise.title}</h3>
            </div>
          </Card>
        ))}
      </div>

      <Card className="mt-8 p-8 flex flex-col md:flex-row items-center justify-between gap-6 border-primary/20 bg-primary/5 relative overflow-hidden">
        <div className="z-10">
          <h3 className="text-xl font-bold mb-2">Weekly Hackathon</h3>
          <p className="text-muted-foreground max-w-lg mb-6">
            Compete with thousands of learners globally. Solve algorithmic challenges to climb the engineering leaderboard and earn exclusive badges.
          </p>
          <Button size="lg">Join the Arena</Button>
        </div>
        <div className="z-10 text-6xl opacity-80 shrink-0">
          🏆
        </div>
      </Card>
    </div>
  )
}
