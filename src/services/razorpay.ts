/**
 * Razorpay Checkout Readiness Layer
 *
 * Prepared for verified service checkout and Annual Maintenance Package billing.
 * Only the public Key ID belongs on the client; Key Secret and order creation
 * must run strictly on a trusted backend (e.g., Firebase Cloud Functions).
 */

export interface RazorpayConfig {
  readonly keyId: string | undefined
}

export const razorpayConfig: RazorpayConfig = {
  keyId: import.meta.env.VITE_RAZORPAY_KEY_ID,
}

export function isRazorpayConfigured(): boolean {
  return Boolean(razorpayConfig.keyId)
}
