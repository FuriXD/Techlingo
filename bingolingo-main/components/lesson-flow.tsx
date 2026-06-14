"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { X, CheckCircle2, XCircle, Lightbulb } from "lucide-react"
import { getLessonQuestions, completeLesson } from "@/app/actions/learning"

interface LessonFlowProps {
  lessonId: number
  onBack: () => void
}

interface Question {
  id: number
  question: string
  type: string
  options: string[]
  correct: number
  hint?: string
}

export function LessonFlow({ lessonId, onBack }: LessonFlowProps) {
  const [questions, setQuestions] = useState<Question[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [showFeedback, setShowFeedback] = useState(false)
  const [revealedHints, setRevealedHints] = useState<Set<number>>(new Set())
  const [score, setScore] = useState(0)

  useEffect(() => {
    async function loadQuestions() {
      const data = await getLessonQuestions(lessonId)
      setQuestions(data)
      setIsLoading(false)
    }
    loadQuestions()
  }, [lessonId])

  const question = questions[currentQuestion]
  const isCorrect = selectedAnswer === question?.correct
  const progress = questions.length > 0 ? ((currentQuestion) / questions.length) * 100 : 0
  const isLastQuestion = currentQuestion === questions.length - 1
  const hasRevealedHint = revealedHints.has(currentQuestion)

  const handleSelectAnswer = (index: number) => {
    if (isAnswered) return

    setSelectedAnswer(index)
    setIsAnswered(true)
    setShowFeedback(true)

    const correct = index === question?.correct
    if (correct) {
      setScore(s => s + 10)
    }

    setTimeout(async () => {
      if (isLastQuestion) {
        // Save progress to DB when completing the last question
        await completeLesson(lessonId, score + (correct ? 10 : 0))
        setTimeout(onBack, 1500)
      }
    }, 2000)
  }

  const handleRevealHint = () => {
    setRevealedHints((prev) => new Set([...prev, currentQuestion]))
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSelectedAnswer(null)
      setIsAnswered(false)
      setShowFeedback(false)
      setRevealedHints(new Set())
    } else {
      // Usually handled by the timeout above, but fallback here
      onBack()
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-muted/20 flex items-center justify-center fixed inset-0 z-50">
        <div className="w-8 h-8 rounded-full border-4 border-primary border-t-transparent animate-spin" />
      </div>
    )
  }

  if (!question) return null

  return (
    <div className="min-h-screen bg-muted/20 flex flex-col fixed inset-0 z-50 overflow-y-auto">
      {/* Header */}
      <div className="bg-background border-b sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 h-16 flex items-center justify-between gap-6">
          <Button variant="ghost" size="icon" onClick={onBack} className="shrink-0 text-muted-foreground hover:text-foreground">
            <X className="w-5 h-5" />
          </Button>

          <div className="flex-1 max-w-xl flex items-center gap-4">
            <Progress value={progress} className="h-2 w-full" />
            <span className="text-xs font-medium text-muted-foreground whitespace-nowrap">
              {currentQuestion + 1} / {questions.length}
            </span>
          </div>
          
          {/* Spacer for centering */}
          <div className="w-9" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center p-4 md:p-8">
        <div className="max-w-2xl w-full flex flex-col gap-8 my-auto">
          {/* Question */}
          <div>
            <div className="mb-2 text-sm font-semibold text-primary uppercase tracking-wider">
              Concept Check
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground text-balance">
              {question.question}
            </h2>
          </div>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === index
              const isCorrectOption = index === question.correct
              
              let cardStyle = "cursor-pointer hover:border-primary/50 bg-card"
              let textStyle = "text-foreground"
              let icon = null

              if (isAnswered) {
                cardStyle = "cursor-default "
                if (isCorrectOption) {
                  cardStyle += "border-green-500 bg-green-500/10"
                  textStyle = "text-green-700 dark:text-green-400 font-medium"
                  icon = <CheckCircle2 className="w-5 h-5 text-green-500" />
                } else if (isSelected && !isCorrectOption) {
                  cardStyle += "border-red-500 bg-red-500/10"
                  textStyle = "text-red-700 dark:text-red-400 font-medium"
                  icon = <XCircle className="w-5 h-5 text-red-500" />
                } else {
                  cardStyle += "opacity-50"
                }
              } else if (isSelected) {
                cardStyle = "border-primary bg-primary/5"
              }

              return (
                <Card
                  key={index}
                  onClick={() => handleSelectAnswer(index)}
                  className={`p-4 transition-all flex items-center justify-between border-2 ${cardStyle}`}
                >
                  <div className={`flex items-center gap-3 ${textStyle}`}>
                    <span className="w-6 h-6 rounded bg-muted flex items-center justify-center text-xs font-mono text-muted-foreground shrink-0 border">
                      {String.fromCharCode(65 + index)}
                    </span>
                    <span className="text-base font-mono">{option}</span>
                  </div>
                  {icon}
                </Card>
              )
            })}
          </div>

          {/* Hint */}
          {!isAnswered && (
            <div className="flex justify-start">
              {!hasRevealedHint ? (
                <Button variant="ghost" size="sm" onClick={handleRevealHint} className="text-muted-foreground hover:text-foreground">
                  <Lightbulb className="w-4 h-4 mr-2" />
                  Show Hint
                </Button>
              ) : (
                <div className="bg-muted/50 border rounded-lg p-3 text-sm text-muted-foreground flex items-start gap-2 animate-in fade-in slide-in-from-top-2">
                  <Lightbulb className="w-4 h-4 mt-0.5 text-primary" />
                  <p>{question.hint}</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Footer / Feedback */}
      {isAnswered && (
        <div className="bg-background border-t p-4 md:p-6 sticky bottom-0 animate-in slide-in-from-bottom-full">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              {isCorrect ? (
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center text-green-500 shrink-0">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
              ) : (
                <div className="w-12 h-12 rounded-full bg-red-500/20 flex items-center justify-center text-red-500 shrink-0">
                  <XCircle className="w-6 h-6" />
                </div>
              )}
              <div>
                <h3 className={`text-lg font-bold ${isCorrect ? "text-green-500" : "text-red-500"}`}>
                  {isCorrect ? "Correct!" : "Incorrect"}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {isCorrect ? "Great job, keep it up!" : "Don't worry, review the material and try again."}
                </p>
              </div>
            </div>
            
            <Button size="lg" className="w-full md:w-auto min-w-[150px]" onClick={handleNext}>
              {isLastQuestion ? "Complete" : "Continue"}
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
