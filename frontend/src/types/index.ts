// ── Project types ─────────────────────────────────────────────────────────────

export type ProjectCategory = 'research' | 'ml' | 'applied'
export type LiveWidget = 'tictactoe' | 'qrgenerator' | null

export interface ProjectMetrics {
  accuracy?: number
  rmse?: number
  r2?: number
  f1?: number
  records?: number
  label?: string
}

export interface Project {
  id: number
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
