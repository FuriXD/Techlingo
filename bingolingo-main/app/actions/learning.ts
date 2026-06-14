"use server"

import { PrismaClient } from '@prisma/client'

// Global prisma instance to avoid exhausting connections in dev
const globalForPrisma = global as unknown as { prisma: PrismaClient }
const prisma = globalForPrisma.prisma || new PrismaClient()
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma

const TEST_USER_ID = 'user_1' // Simulating a logged in user

export async function getLearningPaths() {
  try {
    const paths = await prisma.learningPath.findMany({
      include: {
        lessons: true,
      },
    })

    const userProgress = await prisma.userProgress.findMany({
      where: { userId: TEST_USER_ID },
    })

    const completedLessonIds = new Set(userProgress.map(up => up.lessonId))

    // Map the database models to the format expected by the frontend
    const formattedPaths = paths.map(path => {
      const totalLessons = path.lessons.length
      const completedCount = path.lessons.filter(l => completedLessonIds.has(l.id)).length
      const progressPercentage = totalLessons > 0 ? Math.round((completedCount / totalLessons) * 100) : 0

      return {
        id: path.id,
        title: path.title,
        description: path.description,
        progress: progressPercentage,
        completed: completedCount,
        total: totalLessons,
        icon: path.icon,
      }
    })

    return formattedPaths
  } catch (error) {
    console.error("Error fetching learning paths:", error)
    return []
  }
}

export async function getLessonQuestions(lessonId: number) {
  try {
    const questions = await prisma.question.findMany({
      where: { lessonId },
      orderBy: { order: 'asc' }
    })
    
    return questions.map(q => ({
      id: q.id,
      question: q.questionText,
      type: q.type,
      options: JSON.parse(q.options),
      correct: q.correctAnswerIndex,
      hint: q.hint || undefined,
    }))
  } catch (error) {
    console.error("Error fetching lesson questions:", error)
    return []
  }
}

export async function completeLesson(lessonId: number, score: number) {
  try {
    // Upsert so if they do it again it just updates the score
    await prisma.userProgress.upsert({
      where: {
        userId_lessonId: {
          userId: TEST_USER_ID,
          lessonId,
        }
      },
      update: {
        score,
        completedAt: new Date(),
      },
      create: {
        userId: TEST_USER_ID,
        lessonId,
        score,
      }
    })
    return { success: true }
  } catch (error) {
    console.error("Error completing lesson:", error)
    return { success: false, error: "Failed to save progress" }
  }
}
