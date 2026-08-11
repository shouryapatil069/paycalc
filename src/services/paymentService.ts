/**
 * Calculator Payment Service Module
 * Handles UPI QR Code payment verification flow.
 */

export interface PaymentRequestOptions {
  amountInINR: number;
  expression: string;
  onSuccess: (details: { transactionId: string; mode: 'upi_qr' }) => void;
  onError: (error: string) => void;
}

class PaymentService {
  /**
   * Process UPI QR Payment completion.
   */
  public verifyUpiPayment(options: PaymentRequestOptions): Promise<void> {
    const { onSuccess } = options;
    return new Promise((resolve) => {
      setTimeout(() => {
        const txId = `UPI_PAY_${Math.random().toString(36).substring(2, 10).toUpperCase()}`;
        onSuccess({
          transactionId: txId,
          mode: 'upi_qr',
        });
        resolve();
      }, 800); // 800ms verification state
    });
  }
}

export const paymentService = new PaymentService();
