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

export const DIPLOMAS: Diploma[] = [
  // ASC School
  {
    courseCode: "T25",
    school: "ASC",
    title: "Pharmaceutical Science",
    hollandCode: "ISC",
    traits: { I: true, S: true, C: true },
  },
  {
    courseCode: "T26",
    school: "ASC",
    title: "Food, Nutrition & Culinary Science",
    hollandCode: "IAR",
    traits: { I: true, A: true, R: true },
  },
  {
    courseCode: "T33",
    school: "ASC",
    title: "Chemical Engineering",
    hollandCode: "IRC",
    traits: { I: true, R: true, C: true },
  },
  {
    courseCode: "T45",
    school: "ASC",
    title: "Veterinary Technology",
    hollandCode: "ISR",
    traits: { I: true, S: true, R: true },
  },
  {
    courseCode: "T64",
    school: "ASC",
    title: "Medical Biotechnology",
    hollandCode: "IRC",
    traits: { I: true, R: true, C: true },
  },
  {
    courseCode: "T70",
    school: "ASC",
    title: "Common Science Programme",
    hollandCode: "IR",
    traits: { I: true, R: true },
  },

  // BUS School
  {
    courseCode: "T01",
    school: "BUS",
    title: "Common Business Programme",
    hollandCode: "EC",
    traits: { E: true, C: true },
  },
  {
    courseCode: "T02",
    school: "BUS",
    title: "Accountancy & Finance",
    hollandCode: "CIE",
    traits: { C: true, I: true, E: true },
  },
  {
    courseCode: "T07",
    school: "BUS",
    title: "International Trade & Logistics",
    hollandCode: "ECR",
    traits: { E: true, C: true, R: true },
  },
  {
    courseCode: "T08",
    school: "BUS",
    title: "Hospitality & Tourism Management",
    hollandCode: "SER",
    traits: { S: true, E: true, R: true },
  },
  {
    courseCode: "T09",
    school: "BUS",
    title: "Law & Management",
    hollandCode: "IES",
    traits: { I: true, E: true, S: true },
  },
  { courseCode: "T10", school: "BUS", title: "Business", hollandCode: "ECS", traits: { E: true, C: true, S: true } },
  {
    courseCode: "T18",
    school: "BUS",
    title: "Culinary & Catering Management",
    hollandCode: "RAE",
    traits: { R: true, A: true, E: true },
  },
  { courseCode: "T67", school: "BUS", title: "Marketing", hollandCode: "EAS", traits: { E: true, A: true, S: true } },
  {
    courseCode: "T40",
    school: "BUS",
    title: "Communications & Media Management",
    hollandCode: "EAS",
    traits: { E: true, A: true, S: true },
  },

  // DES School
  {
    courseCode: "T20",
    school: "DES",
    title: "Fashion Management & Design",
    hollandCode: "AER",
    traits: { A: true, E: true, R: true },
  },
  {
    courseCode: "T22",
    school: "DES",
    title: "Interior Architecture & Design",
    hollandCode: "ARC",
    traits: { A: true, R: true, C: true },
  },
  {
    courseCode: "T23",
    school: "DES",
    title: "Digital Film & Television",
    hollandCode: "ARS",
    traits: { A: true, R: true, S: true },
  },
  {
    courseCode: "T35",
    school: "DES",
    title: "Product Experience & Design",
    hollandCode: "ARS",
    traits: { A: true, R: true, S: true },
  },
  {
    courseCode: "T59",
    school: "DES",
    title: "Communication Design",
    hollandCode: "AES",
    traits: { A: true, E: true, S: true },
  },
  {
    courseCode: "T71",
    school: "DES",
    title: "Common Design Programme",
    hollandCode: "AR",
    traits: { A: true, R: true },
  },

  // ENG School
  {
    courseCode: "T13",
    school: "ENG",
    title: "Computer Engineering",
    hollandCode: "ICR",
    traits: { I: true, C: true, R: true },
  },
  {
    courseCode: "T28",
    school: "ENG",
    title: "Integrated Facility Management",
    hollandCode: "RCS",
    traits: { R: true, C: true, S: true },
  },
  {
    courseCode: "T29",
    school: "ENG",
    title: "Architectural Technology & Building Services",
    hollandCode: "RIA",
    traits: { R: true, I: true, A: true },
  },
  {
    courseCode: "T04",
    school: "ENG",
    title: "Aviation Management",
    hollandCode: "RES",
    traits: { R: true, E: true, S: true },
  },
  {
    courseCode: "T38",
    school: "ENG",
    title: "Biomedical Engineering",
    hollandCode: "IRC",
    traits: { I: true, R: true, C: true },
  },
  {
    courseCode: "T43",
    school: "ENG",
    title: "Business Process & Systems Engineering",
    hollandCode: "IRE",
    traits: { I: true, R: true, E: true },
  },
  {
    courseCode: "T50",
    school: "ENG",
    title: "Aerospace Electronics",
    hollandCode: "RIC",
    traits: { R: true, I: true, C: true },
  },
  {
    courseCode: "T51",
    school: "ENG",
    title: "Aerospace Engineering",
    hollandCode: "RIC",
    traits: { R: true, I: true, C: true },
  },
  {
    courseCode: "T56",
    school: "ENG",
    title: "Common Engineering Programme",
    hollandCode: "RI",
    traits: { R: true, I: true },
  },
  { courseCode: "T65", school: "ENG", title: "Electronics", hollandCode: "RIC", traits: { R: true, I: true, C: true } },
  {
    courseCode: "T66",
    school: "ENG",
    title: "Mechatronics",
    hollandCode: "RIC",
    traits: { R: true, I: true, C: true },
  },

  // HSS School
  {
    courseCode: "T48",
    school: "HSS",
    title: "Psychology Studies",
    hollandCode: "ISA",
    traits: { I: true, S: true, A: true },
  },
  {
    courseCode: "T53",
    school: "HSS",
    title: "Social Sciences in Gerontology",
    hollandCode: "SIC",
    traits: { S: true, I: true, C: true },
  },
  {
    courseCode: "T68",
    school: "HSS",
    title: "Early Childhood Development & Education",
    hollandCode: "SRA",
    traits: { S: true, R: true, A: true },
  },

  // IIT School
  {
    courseCode: "T30",
    school: "IIT",
    title: "Information Technology",
    hollandCode: "ICR",
    traits: { I: true, C: true, R: true },
  },
  {
    courseCode: "T58",
    school: "IIT",
    title: "Immersive Media & Game Development",
    hollandCode: "IRA",
    traits: { I: true, R: true, A: true },
  },
  {
    courseCode: "T60",
    school: "IIT",
    title: "Big Data & Analytics",
    hollandCode: "ICE",
    traits: { I: true, C: true, E: true },
  },
  {
    courseCode: "T62",
    school: "IIT",
    title: "Cybersecurity & Digital Forensics",
    hollandCode: "ICE",
    traits: { I: true, C: true, E: true },
  },
  { courseCode: "T63", school: "IIT", title: "Common ICT Programme", hollandCode: "IC", traits: { I: true, C: true } },
  {
    courseCode: "T69",
    school: "IIT",
    title: "Applied Artificial Intelligence",
    hollandCode: "IRA",
    traits: { I: true, R: true, A: true },
  },
]
