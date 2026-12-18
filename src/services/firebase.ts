import { isGeminiConfigured } from './geminiAi'
import { isGoogleMapsConfigured } from './googleMaps'
import { isRazorpayConfigured } from './razorpay'

/**
 * Firebase Integration Readiness Layer
 *
 * This module prepares EZYMECHANIC for future Firebase integration (Auth, Firestore, Storage)
 * without exposing API keys, secrets, or bundling mock/fake authentication flows.
 *
 * To activate Firebase later:
 * 1. Run: `npm install firebase`
 * 2. Copy `.env.example` to `.env.local` and supply your project credentials.
 * 3. Initialize `initializeApp(firebaseConfig)` here and export typed service instances.
 */

export interface FirebaseConfig {
  readonly apiKey: string | undefined
  readonly authDomain: string | undefined
  readonly projectId: string | undefined
  readonly storageBucket: string | undefined
  readonly messagingSenderId: string | undefined
  readonly appId: string | undefined
  readonly measurementId: string | undefined
}

export const firebaseConfig: FirebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID,
}

/**
 * Checks whether the minimum required Firebase environment variables are present.
 */
export function isFirebaseConfigured(): boolean {
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.authDomain &&
      firebaseConfig.projectId &&
      firebaseConfig.appId,
  )
}

export interface ServiceStatus {
  readonly platform: 'ezymechanic'
  readonly stage: 'marketplace-preview'
  readonly firebaseConfigured: boolean
  readonly googleMapsConfigured: boolean
  readonly geminiConfigured: boolean
  readonly razorpayConfigured: boolean
}

export function getPlatformStatus(): ServiceStatus {
  return {
    platform: 'ezymechanic',
    stage: 'marketplace-preview',
    firebaseConfigured: isFirebaseConfigured(),
    googleMapsConfigured: isGoogleMapsConfigured(),
    geminiConfigured: isGeminiConfigured(),
    razorpayConfigured: isRazorpayConfigured(),
  }
}
