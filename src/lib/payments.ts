// Payment integration contracts. NOT implemented in Phase 1: no live payments are active.
// Production requirements: hosted checkout only (never handle raw card data), verified webhooks,
// idempotency keys, server-side price validation, reconciliation, refunds and audit logs.
// Payment status is tracked separately from supplier confirmation status (see types.ts).
import type { PaymentStatus } from "./types";

export type PaymentProviderId = "stripe" | "omise" | "promptpay";

export interface CreateCheckoutInput {
  bookingId: string;
  /** Re-computed on the server from the catalogue; never trust client totals. */
  amountTHB: number;
  idempotencyKey: string;
  successUrl: string;
  cancelUrl: string;
}
export interface PaymentProvider {
  id: PaymentProviderId;
  createHostedCheckout(input: CreateCheckoutInput): Promise<{ redirectUrl: string; providerReference: string }>;
  verifyWebhook(rawBody: string, signatureHeader: string): Promise<{ bookingId: string; status: PaymentStatus; providerReference: string }>;
  refund(providerReference: string, amountTHB: number, idempotencyKey: string): Promise<{ status: PaymentStatus }>;
}
/** Registry intentionally empty until merchant approval and legal checks are complete. */
export const paymentProviders: Partial<Record<PaymentProviderId, PaymentProvider>> = {};
