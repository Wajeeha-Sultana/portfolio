// ── Project types ─────────────────────────────────────────────────────────────

export type ProjectCategory = 'research' | 'ml' | 'applied'
export type LiveWidget = 'tictactoe' | 'qrgenerator' | 'grade_chart' | null

export interface ProjectMetrics {
  accuracy?: number
  rmse?: number
  r2?: number
  f1?: number
  records?: number
  label?: string
}

export interface Project {
  id?: number
  slug: string
  title: string
  category: ProjectCategory
  description: string
  tech_tags: string[]
  github_url: string | null
  demo_url: string | null
  live_widget: LiveWidget
  metrics: ProjectMetrics | null
  order_index: number
  featured: boolean
}

// ── Contact types ─────────────────────────────────────────────────────────────

export interface ContactPayload {
  name: string
  email: string
  body: string
}

export interface ContactResponse {
  success: boolean
  message: string
}

// ── Analytics types ───────────────────────────────────────────────────────────

export interface AnalyticsResponse {
  visitors: number
}

// ── ML Prediction types ─────────────────────────────────────────────────────

export interface PredictPayload {
  cgpa:            number
  study_hours:     number
  attendance:      number
  prior_grades:    number
  assignments:     number
  sleep_hours:     number
  extracurricular: number
  parental_edu:    number
}

export interface PredictResponse {
  predicted_grade: number
  model_version:   string | null
}
