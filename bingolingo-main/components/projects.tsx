"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export function Projects() {
  const projects = [
    {
      id: 1,
      title: "Build a Chatbot",
      description: "Create an AI chatbot using Python and the OpenAI API. Learn to handle real-time streaming and context management.",
      difficulty: "Beginner",
      category: "AI",
      progress: 45,
      skills: ["Python", "OpenAI API", "Prompt Engineering"],
    },
    {
      id: 2,
      title: "Portfolio Website",
      description: "Design and code a responsive portfolio using HTML, CSS, and React with a perfect Lighthouse score.",
      difficulty: "Beginner",
      category: "Web Dev",
      progress: 100,
      skills: ["React", "Tailwind CSS", "Vercel"],
    },
    {
      id: 3,
      title: "Stock Price Predictor",
      description: "Train a Machine Learning model to predict stock prices using historical time-series data.",
      difficulty: "Advanced",
      category: "Machine Learning",
      progress: 0,
      skills: ["Python", "Pandas", "Scikit-Learn"],
    },
    {
      id: 4,
      title: "Smart Contract DApp",
      description: "Write, test, and deploy a secure Ethereum smart contract using Solidity and Hardhat.",
      difficulty: "Intermediate",
      category: "Web3",
      progress: 10,
      skills: ["Solidity", "Ethers.js", "Hardhat"],
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-2">Portfolio Projects</h2>
        <p className="text-muted-foreground max-w-2xl">
          Build production-grade applications step-by-step. Prove your skills with real code that you can show to employers.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {projects.map((project) => (
          <Card key={project.id} className="p-6 flex flex-col h-full bg-card hover:border-primary/50 transition-colors shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold">{project.title}</h3>
              <div className="bg-muted px-2.5 py-1 rounded-md border text-xs font-medium text-muted-foreground">
                {project.difficulty}
              </div>
            </div>
            
            <p className="text-sm text-muted-foreground mb-6 flex-1">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {project.skills.map(skill => (
                <span key={skill} className="px-2.5 py-1 bg-secondary text-secondary-foreground rounded-md text-xs font-medium border border-border/50">
                  {skill}
                </span>
              ))}
            </div>

            <div className="space-y-4 pt-4 border-t">
              <div className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground font-medium">Completion status</span>
                  <span className="font-semibold">{project.progress}%</span>
                </div>
                <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-500 ${project.progress === 100 ? "bg-green-500" : "bg-primary"}`}
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>
              
              <Button 
                className="w-full" 
                variant={project.progress === 100 ? "outline" : project.progress > 0 ? "default" : "secondary"}
              >
                {project.progress === 100 ? "Review Project" : project.progress > 0 ? "Continue Building" : "Start Project"}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
