import { loadAllDataFromGoogleSheets, type SheetQuestion, type SheetDiploma } from "./googleSheets"

export interface Question {
  id: number
  text: string
  category: "R" | "I" | "A" | "S" | "E" | "C"
}

export interface Diploma {
  courseCode: string
  school: string
  title: string
  hollandCode: string
  traits: {
    R?: boolean
    I?: boolean
    A?: boolean
    S?: boolean
    E?: boolean
    C?: boolean
  }
}

export interface DataManagerState {
  questions: Question[]
  diplomas: Diploma[]
  isLoading: boolean
  lastUpdated: Date | null
  error: string | null
}

class DataManager {
  private state: DataManagerState = {
    questions: [],
    diplomas: [],
    isLoading: false,
    lastUpdated: null,
    error: null,
  }

  private listeners: ((state: DataManagerState) => void)[] = []

  constructor() {
    // Load cached data from localStorage on initialization
    this.loadFromCache()
    // Auto-load from Google Sheets if no cached data or cache is old
    this.autoLoadIfNeeded()
  }

  subscribe(listener: (state: DataManagerState) => void) {
    this.listeners.push(listener)
    // Immediately call with current state
    listener(this.state)
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener)
    }
  }

  private notify() {
    this.listeners.forEach((listener) => listener(this.state))
  }

  private saveToCache() {
    try {
      localStorage.setItem(
        "riasec-data-cache",
        JSON.stringify({
          questions: this.state.questions,
          diplomas: this.state.diplomas,
          lastUpdated: this.state.lastUpdated?.toISOString(),
        }),
      )
    } catch (error) {
      console.error("Failed to save data to cache:", error)
    }
  }

  private loadFromCache() {
    try {
      const cached = localStorage.getItem("riasec-data-cache")
      if (cached) {
        const data = JSON.parse(cached)
        this.state = {
          ...this.state,
          questions: data.questions || [],
          diplomas: data.diplomas || [],
          lastUpdated: data.lastUpdated ? new Date(data.lastUpdated) : null,
        }
        console.log(
          `Loaded ${this.state.questions.length} questions and ${this.state.diplomas.length} diplomas from cache`,
        )
      }
    } catch (error) {
      console.error("Failed to load data from cache:", error)
    }
  }

  private async autoLoadIfNeeded() {
    // Auto-load if no data or data is older than 1 hour
    const shouldLoad =
      this.state.questions.length === 0 ||
      this.state.diplomas.length === 0 ||
      !this.state.lastUpdated ||
      Date.now() - this.state.lastUpdated.getTime() > 60 * 60 * 1000 // 1 hour

    if (shouldLoad) {
      console.log("Auto-loading data from Google Sheets...")
      await this.loadFromGoogleSheets()
    }
  }

  getState(): DataManagerState {
    return { ...this.state }
  }

  async loadFromGoogleSheets(): Promise<boolean> {
    try {
      this.state.isLoading = true
      this.state.error = null
      this.notify()

      const { questions, diplomas } = await loadAllDataFromGoogleSheets()

      this.state.questions = this.convertSheetQuestions(questions)
      this.state.diplomas = this.convertSheetDiplomas(diplomas)
      this.state.lastUpdated = new Date()
      this.state.error = null

      this.saveToCache()
      console.log(
        `Successfully loaded ${this.state.questions.length} questions and ${this.state.diplomas.length} diplomas`,
      )

      return true
    } catch (error) {
      this.state.error = error instanceof Error ? error.message : "Unknown error loading data"
      console.error("Failed to load from Google Sheets:", this.state.error)
      return false
    } finally {
      this.state.isLoading = false
      this.notify()
    }
  }

  private convertSheetQuestions(sheetQuestions: SheetQuestion[]): Question[] {
    return sheetQuestions.map((q) => ({
      id: q.id,
      text: q.text,
      category: q.category,
    }))
  }

  private convertSheetDiplomas(sheetDiplomas: SheetDiploma[]): Diploma[] {
    return sheetDiplomas.map((d) => ({
      courseCode: d.courseCode,
      school: d.school,
      title: d.title,
      hollandCode: d.hollandCode,
      traits: d.traits,
    }))
  }

  // Force refresh data
  async refreshData(): Promise<boolean> {
    return await this.loadFromGoogleSheets()
  }
}

export const dataManager = new DataManager()
