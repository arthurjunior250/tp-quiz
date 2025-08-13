"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RefreshCw, Database, Cloud, AlertCircle, CheckCircle } from "lucide-react"
import { dataManager, type DataManagerState } from "../utils/dataManager"

export function DataSourceSettings() {
  const [state, setState] = useState<DataManagerState>(dataManager.getState())
  const [isLoading, setIsLoading] = useState(false)
  const [questionsUrl, setQuestionsUrl] = useState("")
  const [diplomasUrl, setDiplomasUrl] = useState("")

  useEffect(() => {
    const unsubscribe = dataManager.subscribe(setState)
    return unsubscribe
  }, [])

  const handleLoadFromAPI = async () => {
    setIsLoading(true)
    await dataManager.loadFromSheetsAPI()
    setIsLoading(false)
  }

  const handleLoadFromCSV = async () => {
    if (!questionsUrl && !diplomasUrl) {
      return
    }
    setIsLoading(true)
    await dataManager.loadFromSheetsCSV(questionsUrl || undefined, diplomasUrl || undefined)
    setIsLoading(false)
  }

  const handleResetToLocal = () => {
    dataManager.resetToLocal()
  }

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Database className="w-5 h-5" />
          Data Source Settings
        </CardTitle>
        <div className="flex items-center gap-2">
          <Badge variant={state.source === "local" ? "secondary" : "outline"}>
            {state.source === "local" && "Local Data"}
            {state.source === "sheets-api" && "Google Sheets API"}
            {state.source === "sheets-csv" && "Google Sheets CSV"}
          </Badge>
          {state.lastUpdated && (
            <span className="text-sm text-gray-500">Updated: {state.lastUpdated.toLocaleString()}</span>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {state.error && (
          <Alert className="mb-4">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{state.error}</AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue="api" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="api">Google Sheets API</TabsTrigger>
            <TabsTrigger value="csv">Public CSV</TabsTrigger>
            <TabsTrigger value="local">Local Data</TabsTrigger>
          </TabsList>

          <TabsContent value="api" className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Google Sheets API</h3>
              <p className="text-sm text-gray-600">
                Load data directly from Google Sheets using the API. Requires API key and Sheet ID.
              </p>
              <Alert>
                <AlertDescription className="text-xs">
                  Set NEXT_PUBLIC_GOOGLE_SHEET_ID and NEXT_PUBLIC_GOOGLE_API_KEY in your environment variables.
                </AlertDescription>
              </Alert>
            </div>
            <Button onClick={handleLoadFromAPI} disabled={isLoading} className="w-full">
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Loading from API...
                </>
              ) : (
                <>
                  <Cloud className="w-4 h-4 mr-2" />
                  Load from Google Sheets API
                </>
              )}
            </Button>
            <div className="mt-4 p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium text-blue-900 mb-2">Quick Setup - Your Sheets</h4>
              <p className="text-sm text-blue-700 mb-3">Load data from your pre-configured Google Sheets</p>
              <Button
                onClick={async () => {
                  setIsLoading(true)
                  await dataManager.loadFromDefaultSheets()
                  setIsLoading(false)
                }}
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700"
              >
                {isLoading ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Loading Your Sheets...
                  </>
                ) : (
                  <>
                    <Cloud className="w-4 h-4 mr-2" />
                    Load From Your Google Sheets
                  </>
                )}
              </Button>
            </div>

            {state.error && (
              <Alert className="mt-4">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  <strong>Can't access your sheets?</strong>
                  <br />
                  Make sure your Google Sheets are public:
                  <ol className="list-decimal list-inside mt-2 text-xs space-y-1">
                    <li>Open your Google Sheet</li>
                    <li>Click "Share" button (top right)</li>
                    <li>Click "Change to anyone with the link"</li>
                    <li>Set permission to "Viewer"</li>
                    <li>Click "Done"</li>
                  </ol>
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>

          <TabsContent value="csv" className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Public Google Sheets CSV</h3>
              <p className="text-sm text-gray-600">
                Load data from public Google Sheets exported as CSV. No API key required.
              </p>
            </div>
            <div className="space-y-3">
              <div>
                <Label htmlFor="questions-url" className="text-sm">
                  Questions Sheet CSV URL (Optional)
                </Label>
                <Input
                  id="questions-url"
                  value={questionsUrl}
                  onChange={(e) => setQuestionsUrl(e.target.value)}
                  placeholder="https://docs.google.com/spreadsheets/d/1pwPK75pv8vVwBQNCe2EDo6kgzhGl9qSX5yh7Onk8plw/edit?gid=0#gid=0"
                  className="text-sm"
                />
              </div>
              <div>
                <Label htmlFor="diplomas-url" className="text-sm">
                  Diplomas Sheet CSV URL (Optional)
                </Label>
                <Input
                  id="diplomas-url"
                  value={diplomasUrl}
                  onChange={(e) => setDiplomasUrl(e.target.value)}
                  placeholder="https://docs.google.com/spreadsheets/d/1i8f7mvSCsv2DK0ad1TwXHtuLzusK_8AIqSSz41Pz4H0/edit?gid=0#gid=0"
                  className="text-sm"
                />
              </div>
            </div>
            <Button
              onClick={handleLoadFromCSV}
              disabled={isLoading || (!questionsUrl && !diplomasUrl)}
              className="w-full"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                  Loading from CSV...
                </>
              ) : (
                <>
                  <Cloud className="w-4 h-4 mr-2" />
                  Load from CSV URLs
                </>
              )}
            </Button>
          </TabsContent>

          <TabsContent value="local" className="space-y-4">
            <div className="space-y-2">
              <h3 className="text-sm font-medium">Local Data</h3>
              <p className="text-sm text-gray-600">
                Use the built-in questions and diploma data. Always available as fallback.
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-green-600">
              <CheckCircle className="w-4 h-4" />
              <span>
                {state.questions.length} questions, {state.diplomas.length} diplomas loaded
              </span>
            </div>
            <Button onClick={handleResetToLocal} variant="outline" className="w-full bg-transparent">
              <Database className="w-4 h-4 mr-2" />
              Reset to Local Data
            </Button>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
