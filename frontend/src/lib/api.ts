import type { Project, ContactPayload, ContactResponse } from '@/types'

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8000'

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...init,
  })
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`API ${res.status}: ${text}`)
  }
  return res.json() as Promise<T>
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

// ── API client ──────────────────────────────────────────────────────────────
export const api = {
  getProjects: (): Promise<Project[]> =>
    request<Project[]>('/api/projects'),

  submitContact: (payload: ContactPayload): Promise<ContactResponse> =>
    request<ContactResponse>('/api/contact', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),

  ping: (): Promise<void> =>
    request<void>('/api/analytics/ping', { method: 'POST' }),

  /** Call the grade-prediction ML model on the backend. */
  predict: (payload: PredictPayload): Promise<PredictResponse> =>
    request<PredictResponse>('/api/predict', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
}

