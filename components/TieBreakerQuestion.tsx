"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { RIASECCategory } from "../utils/quizLogic"

interface TieBreakerQuestionProps {
  question: string
  optionA: { text: string; category: RIASECCategory }
  optionB: { text: string; category: RIASECCategory }
  onAnswer: (category: RIASECCategory) => void
}

export function TieBreakerQuestion({ question, optionA, optionB, onAnswer }: TieBreakerQuestionProps) {
  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-center text-orange-600">Tie-Breaker Question</CardTitle>
        <p className="text-center text-gray-600">{question}</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <Button
            onClick={() => onAnswer(optionA.category)}
            className="w-full p-4 text-left bg-blue-50 hover:bg-blue-100 text-blue-900 border border-blue-200"
            variant="outline"
          >
            <div>
              <span className="font-semibold">Option A: </span>
              {optionA.text}
            </div>
          </Button>
          <Button
            onClick={() => onAnswer(optionB.category)}
            className="w-full p-4 text-left bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200"
            variant="outline"
          >
            <div>
              <span className="font-semibold">Option B: </span>
              {optionB.text}
            </div>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
