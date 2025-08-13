"use client"

import type { Question } from "../data/questions"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface QuizQuestionProps {
  question: Question
  questionNumber: number
  totalQuestions: number
  onAnswer: (answer: boolean) => void
}

export function QuizQuestion({ question, questionNumber, totalQuestions, onAnswer }: QuizQuestionProps) {
  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm text-gray-500">
            Question {questionNumber} of {totalQuestions}
          </span>
          <div className="w-32 bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
            />
          </div>
        </div>
        <CardTitle className="text-xl font-semibold text-center">{question.text}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex gap-4 justify-center">
          <Button
            onClick={() => onAnswer(true)}
            className="px-8 py-3 text-lg bg-green-600 hover:bg-green-700"
            size="lg"
          >
            Yes
          </Button>
          <Button onClick={() => onAnswer(false)} className="px-8 py-3 text-lg bg-red-600 hover:bg-red-700" size="lg">
            No
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
