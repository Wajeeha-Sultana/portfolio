// ── Grade prediction feature importance dataset ────────────────────────────────
// Based on a 870-record student performance dataset.
// Features and importances are illustrative; replace with real model output.

export interface FeatureImportance {
  feature: string
  importance: number  // 0–1 (normalized)
  label: string       // display label
}

export const featureImportances: FeatureImportance[] = [
  { feature: 'cgpa',            importance: 0.312, label: 'Previous CGPA' },
  { feature: 'study_hours',     importance: 0.198, label: 'Weekly Study Hours' },
  { feature: 'attendance',      importance: 0.174, label: 'Attendance Rate (%)' },
  { feature: 'prior_grades',    importance: 0.121, label: 'Prior Grade Average' },
  { feature: 'assignments',     importance: 0.082, label: 'Assignment Completion' },
  { feature: 'sleep_hours',     importance: 0.048, label: 'Avg. Sleep (hrs/night)' },
  { feature: 'extracurricular', importance: 0.038, label: 'Extracurricular Score' },
  { feature: 'parental_edu',    importance: 0.027, label: 'Parental Education Level' },
]

// Model metadata for the card badge
export const modelMetadata = {
  algorithm: 'Random Forest Regressor',
  records: 870,
  accuracy: 0.871,   // R² score
  rmse: 4.23,
  cv_folds: 5,
}
