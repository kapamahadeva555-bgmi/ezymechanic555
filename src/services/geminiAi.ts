/**
 * Gemini AI Vehicle Diagnosis Readiness Layer
 *
 * Prepared for AI-powered symptom triage, OBD fault interpretation, and predictive care.
 * Security Note: Route production Gemini calls through a secure backend endpoint
 * (e.g., Firebase Cloud Functions) via `VITE_GEMINI_PROXY_URL` so server keys are never exposed.
 */

export interface GeminiIntegrationConfig {
  readonly proxyEndpoint: string | undefined
}

export const geminiConfig: GeminiIntegrationConfig = {
  proxyEndpoint: import.meta.env.VITE_GEMINI_PROXY_URL,
}

export function isGeminiConfigured(): boolean {
  return Boolean(geminiConfig.proxyEndpoint)
}
