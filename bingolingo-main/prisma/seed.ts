import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log('Start seeding...')

  // Create a default user for testing
  const user = await prisma.user.create({
    data: {
      id: 'user_1',
      name: 'Developer',
      totalPoints: 0,
    },
  })
  console.log(`Created user with id: ${user.id}`)

  const pathsData = [
    {
      id: 1,
      title: "AI Fundamentals",
      description: "Learn the core concepts of Artificial Intelligence, from logic to neural networks.",
      icon: "🧠",
      lessons: [
        {
          order: 1,
          title: "What is AI?",
          questions: [
            {
              order: 1,
              questionText: "What does AI stand for?",
              type: "multiple-choice",
              options: JSON.stringify(["Artificial Intelligence", "Automated Interface", "Application Integration", "Advanced Information"]),
              correctAnswerIndex: 0,
              hint: "It simulates human thinking...",
            },
            {
              order: 2,
              questionText: "Which field enables computers to learn from data?",
              type: "multiple-choice",
              options: JSON.stringify(["Cybersecurity", "Machine Learning", "Web Development", "Blockchain"]),
              correctAnswerIndex: 1,
              hint: "It's a subset of AI...",
            },
            {
              order: 3,
              questionText: "What is a Neural Network modeled after?",
              type: "multiple-choice",
              options: JSON.stringify(["A spider web", "A computer network", "The human brain", "A solar system"]),
              correctAnswerIndex: 2,
              hint: "It has 'neurons' and 'synapses'...",
            }
          ]
        },
        {
          order: 2,
          title: "History of AI",
          questions: [
            {
              order: 1,
              questionText: "Who is considered the father of computer science and AI?",
              type: "multiple-choice",
              options: JSON.stringify(["Alan Turing", "Bill Gates", "Steve Jobs", "Elon Musk"]),
              correctAnswerIndex: 0,
              hint: "He has a famous test named after him...",
            }
          ]
        }
      ]
    },
    {
      id: 2,
      title: "Python 101",
      description: "Master the syntax, data structures, and algorithms in Python.",
      icon: "🐍",
      lessons: [
        {
          order: 1,
          title: "Variables & Loops",
          questions: [
            {
              order: 1,
              questionText: "How do you print 'Hello' in Python?",
              type: "multiple-choice",
              options: JSON.stringify(["echo 'Hello'", "console.log('Hello')", "print('Hello')", "System.out.print('Hello')"]),
              correctAnswerIndex: 2,
              hint: "It's the simplest built-in output function...",
            },
            {
              order: 2,
              questionText: "Which of these is a Python List?",
              type: "multiple-choice",
              options: JSON.stringify(["{1, 2, 3}", "[1, 2, 3]", "(1, 2, 3)", "<1, 2, 3>"]),
              correctAnswerIndex: 1,
              hint: "It uses square brackets...",
            },
            {
              order: 3,
              questionText: "What keyword is used to define a function?",
              type: "multiple-choice",
              options: JSON.stringify(["func", "function", "def", "fn"]),
              correctAnswerIndex: 2,
              hint: "Short for 'define'...",
            }
          ]
        }
      ]
    },
    {
      id: 3,
      title: "Data Structures",
      description: "Build a strong foundation in computer science with advanced data structures.",
      icon: "🏗️",
      lessons: [
        {
          order: 1,
          title: "Arrays & Lists",
          questions: [
            {
              order: 1,
              questionText: "Which data structure uses LIFO?",
              type: "multiple-choice",
              options: JSON.stringify(["Queue", "Stack", "Array", "Tree"]),
              correctAnswerIndex: 1,
              hint: "Think of a pile of plates...",
            },
            {
              order: 2,
              questionText: "What is the time complexity of binary search?",
              type: "multiple-choice",
              options: JSON.stringify(["O(1)", "O(n)", "O(log n)", "O(n^2)"]),
              correctAnswerIndex: 2,
              hint: "It halves the search space each step...",
            }
          ]
        }
      ]
    },
    {
      id: 4,
      title: "Web Development",
      description: "From HTML to modern frameworks like React and Next.js.",
      icon: "🌐",
      lessons: [
        {
          order: 1,
          title: "HTML & CSS",
          questions: [
            {
              order: 1,
              questionText: "What does HTML stand for?",
              type: "multiple-choice",
              options: JSON.stringify(["Hyper Text Markup Language", "High Tech Modern Language", "Hyperlinks and Text Markup", "Home Tool Markup Language"]),
              correctAnswerIndex: 0,
              hint: "It's about 'Hyper Text'...",
            },
            {
              order: 2,
              questionText: "Which language is used for styling web pages?",
              type: "multiple-choice",
              options: JSON.stringify(["HTML", "JavaScript", "Python", "CSS"]),
              correctAnswerIndex: 3,
              hint: "Cascading Style Sheets...",
            }
          ]
        }
      ]
    },
    {
      id: 5,
      title: "Machine Learning",
      description: "Dive deep into supervised and unsupervised learning algorithms.",
      icon: "🤖",
      lessons: [
        {
          order: 1,
          title: "Intro to ML",
          questions: [
            {
              order: 1,
              questionText: "What is Supervised Learning?",
              type: "multiple-choice",
              options: JSON.stringify(["Learning without labels", "Learning with labeled data", "Learning by playing games", "Learning by deleting data"]),
              correctAnswerIndex: 1,
              hint: "The data acts as a 'supervisor' giving answers...",
            }
          ]
        }
      ]
    },
    {
      id: 6,
      title: "Cloud & DevOps",
      description: "Deploy scalable applications with Docker, Kubernetes, and AWS.",
      icon: "☁️",
      lessons: [
        {
          order: 1,
          title: "Deploy apps",
          questions: [
            {
              order: 1,
              questionText: "What is Docker used for?",
              type: "multiple-choice",
              options: JSON.stringify(["Styling websites", "Containerizing applications", "Querying databases", "Creating 3D models"]),
              correctAnswerIndex: 1,
              hint: "Think of shipping containers...",
            }
          ]
        }
      ]
    }
  ]

  for (const path of pathsData) {
    const createdPath = await prisma.learningPath.create({
      data: {
        id: path.id,
        title: path.title,
        description: path.description,
        icon: path.icon,
        lessons: {
          create: path.lessons.map(lesson => ({
            order: lesson.order,
            title: lesson.title,
            questions: {
              create: lesson.questions.map(q => ({
                order: q.order,
                questionText: q.questionText,
                type: q.type,
                options: q.options,
                correctAnswerIndex: q.correctAnswerIndex,
                hint: q.hint
              }))
            }
          }))
        }
      }
    })
    console.log(`Created learning path: ${createdPath.title}`)
  }

  // Pre-complete some lessons for the test user to show progress on the dashboard
  await prisma.userProgress.create({
    data: {
      userId: user.id,
      lessonId: 1, // AI Fundamentals - What is AI?
      score: 30
    }
  })

  console.log('Seeding finished.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })
