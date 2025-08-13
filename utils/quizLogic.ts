import type { Question, Diploma } from "./dataManager"

export type RIASECScores = {
  R: number
  I: number
  A: number
  S: number
  E: number
  C: number
}

export type RIASECCategory = "R" | "I" | "A" | "S" | "E" | "C"

export function getRandomQuestions(allQuestions: Question[]): Question[] {
  if (allQuestions.length === 0) {
    throw new Error("No questions available")
  }

  const questionsByCategory: Record<RIASECCategory, Question[]> = {
    R: [],
    I: [],
    A: [],
    S: [],
    E: [],
    C: [],
  }

  // Group questions by category
  allQuestions.forEach((question) => {
    questionsByCategory[question.category].push(question)
  })

  // Select 3 random questions from each category
  const selectedQuestions: Question[] = []
  Object.keys(questionsByCategory).forEach((category) => {
    const categoryQuestions = questionsByCategory[category as RIASECCategory]
    if (categoryQuestions.length > 0) {
      const shuffled = [...categoryQuestions].sort(() => Math.random() - 0.5)
      selectedQuestions.push(...shuffled.slice(0, Math.min(3, categoryQuestions.length)))
    }
  })

  // Shuffle the final array
  return selectedQuestions.sort(() => Math.random() - 0.5)
}

export function calculateScores(answers: Record<number, boolean>, allQuestions: Question[]): RIASECScores {
  const scores: RIASECScores = { R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 }

  Object.entries(answers).forEach(([questionId, answer]) => {
    if (answer) {
      const question = allQuestions.find((q) => q.id === Number.parseInt(questionId))
      if (question) {
        scores[question.category]++
      }
    }
  })

  return scores
}

export function getTopThreeCategories(scores: RIASECScores): RIASECCategory[] {
  const sortedCategories = Object.entries(scores)
    .sort(([, a], [, b]) => b - a)
    .map(([category]) => category as RIASECCategory)

  return sortedCategories.slice(0, 3)
}

export function findTiedCategories(scores: RIASECScores): RIASECCategory[] {
  const maxScore = Math.max(...Object.values(scores))
  return Object.entries(scores)
    .filter(([, score]) => score === maxScore)
    .map(([category]) => category as RIASECCategory)
}

export function createTieBreakerQuestion(
  categories: RIASECCategory[],
  allQuestions: Question[],
): {
  question: string
  optionA: { text: string; category: RIASECCategory }
  optionB: { text: string; category: RIASECCategory }
} {
  const [catA, catB] = categories.slice(0, 2)

  const questionsA = allQuestions.filter((q) => q.category === catA)
  const questionsB = allQuestions.filter((q) => q.category === catB)

  const questionA = questionsA[Math.floor(Math.random() * questionsA.length)]
  const questionB = questionsB[Math.floor(Math.random() * questionsB.length)]

  return {
    question: "Which statement better describes you?",
    optionA: { text: questionA.text, category: catA },
    optionB: { text: questionB.text, category: catB },
  }
}

export function matchDiplomas(riasecCode: string, allDiplomas: Diploma[]): Diploma[] {
  const matches: { diploma: Diploma; score: number }[] = []

  allDiplomas.forEach((diploma) => {
    let score = 0
    const diplomaCode = diploma.hollandCode

    // Exact 3-letter match
    if (diplomaCode === riasecCode) {
      score = 100
    }
    // 2-letter matches
    else if (diplomaCode.length >= 2 && riasecCode.length >= 2) {
      if (diplomaCode.substring(0, 2) === riasecCode.substring(0, 2)) {
        score = 80
      } else if (diplomaCode[0] === riasecCode[0] && diplomaCode.includes(riasecCode[1])) {
        score = 70
      } else if (diplomaCode.includes(riasecCode[0]) && diplomaCode.includes(riasecCode[1])) {
        score = 60
      }
    }
    // Single letter matches
    else if (diplomaCode[0] === riasecCode[0]) {
      score = 40
    }

    if (score > 0) {
      matches.push({ diploma, score })
    }
  })

  // Sort by score and return top matches
  matches.sort((a, b) => b.score - a.score)
  return matches.slice(0, 8).map((m) => m.diploma)
}

export function getPersonalityDescription(riasecCode: string): {
  title: string
  description: string
} {
  const descriptions: Record<string, { title: string; description: string }> = {
    // Common 3-letter combinations
    RIA: {
      title: "The Creative Builder",
      description:
        "You're lowkey a genius at making ideas come to life! You love working with your hands, figuring out how things work, and adding your own creative twist. Perfect for engineering, design, or tech fields where you can build something amazing.",
    },
    RIC: {
      title: "The Tech Innovator",
      description:
        "You're that person who can fix anything and make it better! You combine practical skills with analytical thinking and attention to detail. Technology, engineering, and problem-solving are your jam.",
    },
    AES: {
      title: "The Creative Communicator",
      description:
        "You're the main character when it comes to creativity and connecting with people! You love expressing ideas, leading projects, and making things look amazing. Marketing, design, and media are calling your name.",
    },
    ISA: {
      title: "The Thoughtful Helper",
      description:
        "You're the friend everyone goes to for advice! You love understanding people, solving problems, and expressing yourself creatively. Psychology, counseling, and creative fields are perfect for you.",
    },
    ICE: {
      title: "The Data Boss",
      description:
        "You're absolutely crushing it with numbers and technology! You love analyzing information, leading projects, and finding efficient solutions. Business analytics and tech leadership are your vibe.",
    },
  }

  // Check for exact match first
  if (descriptions[riasecCode]) {
    return descriptions[riasecCode]
  }

  // Fallback based on first letter
  const firstLetter = riasecCode[0]
  const fallbacks: Record<string, { title: string; description: string }> = {
    R: {
      title: "The Hands-On Problem Solver",
      description:
        "You're all about getting things done with your hands! You love practical work, building things, and seeing real results. You're the type who can fix anything and make it work better.",
    },
    I: {
      title: "The Curious Thinker",
      description:
        "Your brain is always working! You love diving deep into topics, solving complex problems, and understanding how everything works. Research and analysis are your superpowers.",
    },
    A: {
      title: "The Creative Visionary",
      description:
        "You see the world differently and that's your strength! You love expressing yourself, creating beautiful things, and bringing fresh ideas to life. Art, design, and creative fields are where you shine.",
    },
    S: {
      title: "The People Person",
      description:
        "You genuinely care about others and it shows! You love helping people, working in teams, and making a positive impact. Teaching, counseling, and community work are perfect for you.",
    },
    E: {
      title: "The Natural Leader",
      description:
        "You're born to lead and inspire others! You love taking charge, starting new projects, and making things happen. Business, sales, and leadership roles are your calling.",
    },
    C: {
      title: "The Organized Achiever",
      description:
        "You keep everything running smoothly! You love organizing, planning, and making sure details are perfect. Administration, finance, and project management are ideal for you.",
    },
  }

  return fallbacks[firstLetter] || fallbacks["R"]
}
