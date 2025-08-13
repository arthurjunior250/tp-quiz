"use client"

import { useState, useEffect } from "react"
import {
  getRandomQuestions,
  calculateScores,
  getTopThreeCategories,
  findTiedCategories,
  createTieBreakerQuestion,
  matchDiplomas,
  type RIASECScores,
  type RIASECCategory,
} from "../utils/quizLogic"
import { QuizQuestion } from "../components/QuizQuestion"
import { TieBreakerQuestion } from "../components/TieBreakerQuestion"
import { ResultsDisplay } from "../components/ResultsDisplay"
import { FeedbackForm } from "../components/FeedbackForm"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Brain, Users, Lightbulb, RefreshCw, AlertCircle } from "lucide-react"
import { dataManager, type DataManagerState, type Question, type Diploma } from "../utils/dataManager"

type QuizState = "welcome" | "quiz" | "tiebreaker" | "results" | "feedback"

export default function RIASECQuiz() {
  const [state, setState] = useState<QuizState>("welcome")
  const [questions, setQuestions] = useState<Question[]>([])
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, boolean>>({})
  const [scores, setScores] = useState<RIASECScores>({ R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 })
  const [riasecCode, setRiasecCode] = useState("")
  const [matchedDiplomas, setMatchedDiplomas] = useState<Diploma[]>([])
  const [tieBreaker, setTieBreaker] = useState<any>(null)
  const [completionCount, setCompletionCount] = useState(0)
  const [dataState, setDataState] = useState<DataManagerState>(dataManager.getState())

  useEffect(() => {
    // Load completion count from localStorage
    const count = localStorage.getItem("riasec-completions")
    if (count) {
      setCompletionCount(Number.parseInt(count))
    }
  }, [])

  useEffect(() => {
    const unsubscribe = dataManager.subscribe(setDataState)
    return unsubscribe
  }, [])

  const startQuiz = () => {
    if (dataState.questions.length === 0) {
      alert("No questions available. Please wait for data to load or refresh the page.")
      return
    }

    try {
      const selectedQuestions = getRandomQuestions(dataState.questions)
      setQuestions(selectedQuestions)
      setCurrentQuestionIndex(0)
      setAnswers({})
      setState("quiz")
    } catch (error) {
      console.error("Error starting quiz:", error)
      alert("Error starting quiz. Please refresh the page.")
    }
  }

  const handleAnswer = (answer: boolean) => {
    const currentQuestion = questions[currentQuestionIndex]
    const newAnswers = { ...answers, [currentQuestion.id]: answer }
    setAnswers(newAnswers)

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    } else {
      processResults(newAnswers)
    }
  }

  const processResults = (finalAnswers: Record<number, boolean>) => {
    const calculatedScores = calculateScores(finalAnswers, dataState.questions)
    setScores(calculatedScores)

    const tiedCategories = findTiedCategories(calculatedScores)

    if (tiedCategories.length > 1) {
      const tieBreakerQ = createTieBreakerQuestion(tiedCategories, dataState.questions)
      setTieBreaker(tieBreakerQ)
      setState("tiebreaker")
    } else {
      const topThree = getTopThreeCategories(calculatedScores)
      const code = topThree.join("")
      setRiasecCode(code)
      const diplomas = matchDiplomas(code, dataState.diplomas)
      setMatchedDiplomas(diplomas)
      setState("results")

      // Update completion count
      const newCount = completionCount + 1
      setCompletionCount(newCount)
      localStorage.setItem("riasec-completions", newCount.toString())
    }
  }

  const handleTieBreakerAnswer = (category: RIASECCategory) => {
    const updatedScores = { ...scores, [category]: scores[category] + 1 }
    setScores(updatedScores)

    const topThree = getTopThreeCategories(updatedScores)
    const code = topThree.join("")
    setRiasecCode(code)
    const diplomas = matchDiplomas(code, dataState.diplomas)
    setMatchedDiplomas(diplomas)
    setState("results")

    // Update completion count
    const newCount = completionCount + 1
    setCompletionCount(newCount)
    localStorage.setItem("riasec-completions", newCount.toString())
  }

  const handleFeedback = (feedback: { rating: string; comments: string }) => {
    console.log("Feedback received:", feedback)
    setTimeout(() => {
      setState("welcome")
    }, 2000)
  }

  const restart = () => {
    setState("welcome")
    setCurrentQuestionIndex(0)
    setAnswers({})
    setScores({ R: 0, I: 0, A: 0, S: 0, E: 0, C: 0 })
    setRiasecCode("")
    setMatchedDiplomas([])
    setTieBreaker(null)
  }

  const refreshData = async () => {
    await dataManager.refreshData()
  }

  if (state === "welcome") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4">
        <div className="max-w-4xl mx-auto py-12">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">Discover Your Perfect Path</h1>
            <p className="text-xl text-gray-600 mb-8">
              Take the RIASEC Career Quiz and find your ideal Temasek Polytechnic diploma
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center p-6">
              <Brain className="w-12 h-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Personality-Based</h3>
              <p className="text-gray-600">Discover your unique interests and work style preferences</p>
            </Card>
            <Card className="text-center p-6">
              <Lightbulb className="w-12 h-12 text-purple-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Smart Matching</h3>
              <p className="text-gray-600">Get personalized diploma recommendations based on your results</p>
            </Card>
            <Card className="text-center p-6">
              <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Proven Method</h3>
              <p className="text-gray-600">Based on the trusted RIASEC career assessment model</p>
            </Card>
          </div>

          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle className="text-center text-2xl">Ready to Start?</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              {dataState.error && (
                <Alert className="mb-4">
                  <AlertCircle className="h-4 w-4" />
                  <AlertDescription>
                    <strong>Data Loading Error:</strong> {dataState.error}
                    <br />
                    <Button onClick={refreshData} variant="outline" size="sm" className="mt-2 bg-transparent">
                      <RefreshCw className="w-4 h-4 mr-1" />
                      Try Again
                    </Button>
                  </AlertDescription>
                </Alert>
              )}

              {dataState.isLoading && (
                <Alert className="mb-4">
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <AlertDescription>Loading latest questions and diploma data from Google Sheets...</AlertDescription>
                </Alert>
              )}

              <div className="mb-4">
                <Button
                  onClick={refreshData}
                  variant="outline"
                  disabled={dataState.isLoading}
                  className="mb-2 bg-transparent"
                >
                  {dataState.isLoading ? (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                      Refreshing...
                    </>
                  ) : (
                    <>
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Refresh Data
                    </>
                  )}
                </Button>
                <p className="text-xs text-gray-500 mb-2">
                  📊 {dataState.questions.length} questions | 🎓 {dataState.diplomas.length} diplomas
                  {dataState.lastUpdated && <span> | Updated: {dataState.lastUpdated.toLocaleTimeString()}</span>}
                </p>
              </div>

              <div className="space-y-2 text-gray-600">
                <p>✓ 18 quick questions</p>
                <p>✓ Takes about 5 minutes</p>
                <p>✓ Instant personalized results</p>
                <p>✓ Discover matching TP diplomas</p>
              </div>

              <Button
                onClick={startQuiz}
                size="lg"
                className="px-8 py-3 text-lg"
                disabled={dataState.questions.length === 0 || dataState.isLoading}
              >
                {dataState.questions.length === 0 ? "Loading..." : "Start Your Journey"}
              </Button>

              {completionCount > 0 && (
                <p className="text-sm text-gray-500">{completionCount} students have completed this quiz</p>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  if (state === "quiz") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 p-4 flex items-center justify-center">
        <QuizQuestion
          question={questions[currentQuestionIndex]}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={questions.length}
          onAnswer={handleAnswer}
        />
      </div>
    )
  }

  if (state === "tiebreaker") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 p-4 flex items-center justify-center">
        <TieBreakerQuestion
          question={tieBreaker.question}
          optionA={tieBreaker.optionA}
          optionB={tieBreaker.optionB}
          onAnswer={handleTieBreakerAnswer}
        />
      </div>
    )
  }

  if (state === "results") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-4 py-12">
        <ResultsDisplay riasecCode={riasecCode} scores={scores} matchedDiplomas={matchedDiplomas} onRestart={restart} />
        <div className="mt-12 text-center">
          <Button onClick={() => setState("feedback")} variant="outline" className="px-6 py-2">
            Share Your Feedback
          </Button>
        </div>
      </div>
    )
  }

  if (state === "feedback") {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 p-4 flex items-center justify-center">
        <FeedbackForm onSubmit={handleFeedback} />
      </div>
    )
  }

  return null
}
