"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Diploma } from "../data/diplomas"
import { type RIASECScores, getPersonalityDescription } from "../utils/quizLogic"
import { ExternalLink, RefreshCw } from "lucide-react"

interface ResultsDisplayProps {
  riasecCode: string
  scores: RIASECScores
  matchedDiplomas: Diploma[]
  onRestart: () => void
}

export function ResultsDisplay({ riasecCode, scores, matchedDiplomas, onRestart }: ResultsDisplayProps) {
  const personality = getPersonalityDescription(riasecCode)

  const maxScore = Math.max(...Object.values(scores))

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6">
      {/* Personality Result */}
      <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200">
        <CardHeader className="text-center">
          <div className="mx-auto w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
            <span className="text-2xl font-bold text-white">{riasecCode}</span>
          </div>
          <CardTitle className="text-2xl font-bold text-gray-800">{personality.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-lg text-gray-700 text-center leading-relaxed">{personality.description}</p>

          {/* Score Visualization */}
          <div className="mt-6 grid grid-cols-2 md:grid-cols-3 gap-4">
            {Object.entries(scores).map(([category, score]) => (
              <div key={category} className="text-center">
                <div className="text-sm font-medium text-gray-600 mb-1">{category}</div>
                <div className="relative w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full transition-all duration-500 ${
                      score === maxScore ? "bg-blue-600" : "bg-gray-400"
                    }`}
                    style={{ width: `${(score / 3) * 100}%` }}
                  />
                </div>
                <div className="text-xs text-gray-500 mt-1">{score}/3</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Diploma Recommendations */}
      <Card>
        <CardHeader>
          <CardTitle className="text-xl font-bold text-center">Your Perfect Diploma Matches 🎓</CardTitle>
          <p className="text-center text-gray-600">
            Based on your RIASEC profile, here are the programs that align with your interests:
          </p>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            {matchedDiplomas.slice(0, 6).map((diploma) => (
              <Card key={diploma.courseCode} className="border border-gray-200 hover:border-blue-300 transition-colors">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {diploma.school}
                    </Badge>
                    <Badge variant="outline" className="text-xs">
                      {diploma.hollandCode}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-2 line-clamp-2">{diploma.title}</h3>
                  <p className="text-sm text-gray-600 mb-3">Course Code: {diploma.courseCode}</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() =>
                      window.open(`https://www.tp.edu.sg/courses/${diploma.courseCode.toLowerCase()}`, "_blank")
                    }
                  >
                    Learn More <ExternalLink className="w-4 h-4 ml-1" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Action Buttons */}
      <div className="text-center">
        <Button onClick={onRestart} className="px-8 py-3 text-lg">
          <RefreshCw className="w-5 h-5 mr-2" />
          Take Quiz Again
        </Button>
      </div>
    </div>
  )
}
