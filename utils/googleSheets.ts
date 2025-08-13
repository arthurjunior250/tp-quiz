// Your specific sheet URLs - now public!
const DEFAULT_SHEETS = {
  questions: "https://docs.google.com/spreadsheets/d/1pwPK75pv8vVwBQNCe2EDo6kgzhGl9qSX5yh7Onk8plw/edit?gid=0#gid=0",
  diplomas: "https://docs.google.com/spreadsheets/d/1i8f7mvSCsv2DK0ad1TwXHtuLzusK_8AIqSSz41Pz4H0/edit?gid=0#gid=0",
}

export interface SheetQuestion {
  id: number
  text: string
  category: "R" | "I" | "A" | "S" | "E" | "C"
}

export interface SheetDiploma {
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

// Convert Google Sheets edit URL to CSV export URL
function convertToCSVUrl(editUrl: string): string {
  // Extract sheet ID from the URL
  const sheetIdMatch = editUrl.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/)
  const gidMatch = editUrl.match(/gid=([0-9]+)/)

  if (!sheetIdMatch) {
    throw new Error("Invalid Google Sheets URL")
  }

  const sheetId = sheetIdMatch[1]
  const gid = gidMatch ? gidMatch[1] : "0"

  return `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv&gid=${gid}`
}

// Load CSV data from public sheets
export async function loadFromPublicSheetCSV(sheetUrl: string): Promise<string[][]> {
  try {
    const csvUrl = convertToCSVUrl(sheetUrl)
    console.log("Loading from CSV URL:", csvUrl)

    const response = await fetch(csvUrl)

    if (!response.ok) {
      throw new Error(`Failed to fetch CSV: ${response.status} ${response.statusText}`)
    }

    const csvText = await response.text()
    return parseCSV(csvText)
  } catch (error) {
    console.error("Error loading from public sheet CSV:", error)
    throw error
  }
}

function parseCSV(csvText: string): string[][] {
  const lines = csvText.split("\n").filter((line) => line.trim())
  return lines.map((line) => {
    const result: string[] = []
    let current = ""
    let inQuotes = false

    for (let i = 0; i < line.length; i++) {
      const char = line[i]

      if (char === '"') {
        inQuotes = !inQuotes
      } else if (char === "," && !inQuotes) {
        result.push(current.trim().replace(/^"|"$/g, "")) // Remove surrounding quotes
        current = ""
      } else {
        current += char
      }
    }

    result.push(current.trim().replace(/^"|"$/g, "")) // Remove surrounding quotes
    return result
  })
}

export async function loadQuestionsFromCSV(csvUrl: string): Promise<SheetQuestion[]> {
  try {
    const csvData = await loadFromPublicSheetCSV(csvUrl)

    // Skip header row and filter out empty rows
    return csvData
      .slice(1)
      .filter((row) => row[0] && row[1] && row[2]) // Ensure all required fields exist
      .map((row, index) => ({
        id: Number.parseInt(row[0]) || index + 1,
        text: row[1] || "",
        category: (row[2]?.toUpperCase() || "R") as "R" | "I" | "A" | "S" | "E" | "C",
      }))
  } catch (error) {
    console.error("Error loading questions from CSV:", error)
    throw error
  }
}

export async function loadDiplomasFromCSV(csvUrl: string): Promise<SheetDiploma[]> {
  try {
    const csvData = await loadFromPublicSheetCSV(csvUrl)

    // Skip header row and filter out empty rows
    return csvData
      .slice(1)
      .filter((row) => row[0] && row[1] && row[2]) // Ensure required fields exist
      .map((row) => ({
        courseCode: row[0] || "",
        school: row[1] || "",
        title: row[2] || "",
        hollandCode: row[3] || "",
        traits: {
          R: row[4] === "TRUE" || row[4] === "1" || row[4] === "true" || row[4]?.toLowerCase() === "yes",
          I: row[5] === "TRUE" || row[5] === "1" || row[5] === "true" || row[5]?.toLowerCase() === "yes",
          A: row[6] === "TRUE" || row[6] === "1" || row[6] === "true" || row[6]?.toLowerCase() === "yes",
          S: row[7] === "TRUE" || row[7] === "1" || row[7] === "true" || row[7]?.toLowerCase() === "yes",
          E: row[8] === "TRUE" || row[8] === "1" || row[8] === "true" || row[8]?.toLowerCase() === "yes",
          C: row[9] === "TRUE" || row[9] === "1" || row[9] === "true" || row[9]?.toLowerCase() === "yes",
        },
      }))
  } catch (error) {
    console.error("Error loading diplomas from CSV:", error)
    throw error
  }
}

// Load from your default sheets
export async function loadQuestionsFromGoogleSheets(): Promise<SheetQuestion[]> {
  try {
    console.log("Loading questions from Google Sheets...")
    const questions = await loadQuestionsFromCSV(DEFAULT_SHEETS.questions)
    console.log(`Loaded ${questions.length} questions from Google Sheets`)
    return questions
  } catch (error) {
    console.error("Error loading questions from Google Sheets:", error)
    throw new Error(
      "Unable to load questions from Google Sheets. Please check if the sheet is public and properly formatted.",
    )
  }
}

export async function loadDiplomasFromGoogleSheets(): Promise<SheetDiploma[]> {
  try {
    console.log("Loading diplomas from Google Sheets...")
    const diplomas = await loadDiplomasFromCSV(DEFAULT_SHEETS.diplomas)
    console.log(`Loaded ${diplomas.length} diplomas from Google Sheets`)
    return diplomas
  } catch (error) {
    console.error("Error loading diplomas from Google Sheets:", error)
    throw new Error(
      "Unable to load diplomas from Google Sheets. Please check if the sheet is public and properly formatted.",
    )
  }
}

// Load all data from Google Sheets
export async function loadAllDataFromGoogleSheets(): Promise<{
  questions: SheetQuestion[]
  diplomas: SheetDiploma[]
}> {
  try {
    const [questions, diplomas] = await Promise.all([loadQuestionsFromGoogleSheets(), loadDiplomasFromGoogleSheets()])

    return { questions, diplomas }
  } catch (error) {
    console.error("Error loading data from Google Sheets:", error)
    throw error
  }
}
