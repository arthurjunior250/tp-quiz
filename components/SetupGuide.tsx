"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, CheckCircle, AlertCircle } from "lucide-react"

export function SetupGuide() {
  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-orange-500" />
          Google Sheets Setup Required
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>Your Google Sheets need to be made public for the app to access them.</AlertDescription>
        </Alert>

        <div className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">📋 Questions Sheet</h3>
            <div className="bg-gray-50 p-2 rounded text-sm font-mono break-all">
              https://docs.google.com/spreadsheets/d/1pwPK75pv8vVwBQNCe2EDo6kgzhGl9qSX5yh7Onk8plw/edit?gid=0#gid=0
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-2">🎓 Diplomas Sheet</h3>
            <div className="bg-gray-50 p-2 rounded text-sm font-mono break-all">
              https://docs.google.com/spreadsheets/d/1i8f7mvSCsv2DK0ad1TwXHtuLzusK_8AIqSSz41Pz4H0/edit?gid=0#gid=0
            </div>
          </div>
        </div>

        <div className="border-l-4 border-blue-500 pl-4">
          <h3 className="font-semibold text-blue-900 mb-2">How to Make Sheets Public:</h3>
          <ol className="list-decimal list-inside space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="min-w-0 flex-1">
                Open your Google Sheet in a new tab
                <a
                  href="https://docs.google.com/spreadsheets/d/1pwPK75pv8vVwBQNCe2EDo6kgzhGl9qSX5yh7Onk8plw/edit?gid=0#gid=0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ml-2 text-blue-600 hover:text-blue-800"
                >
                  <ExternalLink className="w-3 h-3 inline" />
                </a>
              </span>
            </li>
            <li>
              Click the{" "}
              <Badge variant="outline" className="mx-1">
                Share
              </Badge>{" "}
              button (top right corner)
            </li>
            <li>
              Click{" "}
              <Badge variant="outline" className="mx-1">
                Change to anyone with the link
              </Badge>
            </li>
            <li>
              Make sure permission is set to{" "}
              <Badge variant="outline" className="mx-1">
                Viewer
              </Badge>
            </li>
            <li>
              Click{" "}
              <Badge variant="outline" className="mx-1">
                Done
              </Badge>
            </li>
            <li className="font-medium text-green-700">
              <CheckCircle className="w-4 h-4 inline mr-1" />
              Repeat for both sheets!
            </li>
          </ol>
        </div>

        <Alert>
          <CheckCircle className="h-4 w-4" />
          <AlertDescription>
            <strong>Expected Sheet Structure:</strong>
            <br />
            <strong>Questions:</strong> ID | Text | Category (R/I/A/S/E/C)
            <br />
            <strong>Diplomas:</strong> Code | School | Title | Holland Code | R | I | A | S | E | C
          </AlertDescription>
        </Alert>
      </CardContent>
    </Card>
  )
}
