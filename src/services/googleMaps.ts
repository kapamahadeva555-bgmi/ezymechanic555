/**
 * Google Maps Platform Readiness Layer
 *
 * Prepared for Google Maps JavaScript API, Places Autocomplete, and Distance Matrix.
 * Keep API keys in `.env.local` (restricted by HTTP referrer in Google Cloud Console).
 */

export interface GoogleMapsConfig {
  readonly apiKey: string | undefined
}

export const googleMapsConfig: GoogleMapsConfig = {
  apiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY,
}

export function isGoogleMapsConfigured(): boolean {
  return Boolean(googleMapsConfig.apiKey)
}
