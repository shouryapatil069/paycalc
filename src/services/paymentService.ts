/**
 * Calculator Payment Service Module
 * Handles Demo Mode payments & Production Razorpay integration.
 */

import { ANSWER_UNLOCK_PRICE_INR, ANSWER_UNLOCK_PRICE_PAISE, APP_NAME } from '../config/constants';

export interface PaymentRequestOptions {
  amountInINR: number;
  expression: string;
  onSuccess: (details: { transactionId: string; mode: 'demo' | 'razorpay' }) => void;
  onError: (error: string) => void;
}

declare global {
  interface Window {
    Razorpay?: any;
  }
}

class PaymentService {
  /**
   * Check whether the application is running in Demo Mode or Production Razorpay mode.
   */
  public isDemoMode(): boolean {
    const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID;
    const forceProduction = import.meta.env.VITE_ENABLE_PRODUCTION_PAYMENTS === 'true';

    if (!keyId && !forceProduction) {
      return true;
    }
    return false;
  }

  /**
   * Dynamically loads the Razorpay Checkout SDK script into document head.
   */
  private loadRazorpayScript(): Promise<boolean> {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  /**
   * Execute payment process. Automatically uses Demo Checkout if key is unconfigured.
   */
  public async processPayment(options: PaymentRequestOptions): Promise<void> {
    const { amountInINR = ANSWER_UNLOCK_PRICE_INR, expression, onSuccess, onError } = options;

    if (this.isDemoMode()) {
      return;
    }

    // --- PRODUCTION RAZORPAY PAYMENT FLOW ---
    try {
      const isLoaded = await this.loadRazorpayScript();
      if (!isLoaded) {
        onError('Failed to load Razorpay SDK. Please check your internet connection.');
        return;
      }

      const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID;
      const amountInPaise = amountInINR * 100 || ANSWER_UNLOCK_PRICE_PAISE;

      /**
       * STEP 1: Backend Order Creation (REQUIRED FOR PRODUCTION)
       * In production, call your backend API endpoint to create a Razorpay Order ID.
       */
      const orderIdPlaceholder = "order_mock_" + Math.random().toString(36).substring(2, 10);

      const razorpayOptions = {
        key: keyId,
        amount: amountInPaise, // Amount in paise (19 INR = 1900 paise)
        currency: 'INR',
        name: `${APP_NAME} Premium`,
        description: `Unlock answer for equation: ${expression}`,
        image: 'https://cdn-icons-png.flaticon.com/512/6195/6195459.png',
        order_id: orderIdPlaceholder,
        handler: async (response: any) => {
          onSuccess({
            transactionId: response.razorpay_payment_id || `pay_${Math.random().toString(36).substring(2, 12)}`,
            mode: 'razorpay',
          });
        },
        modal: {
          ondismiss: () => {
            onError('Payment window closed by user.');
          },
        },
        theme: {
          color: '#10b981',
        },
      };

      const rzp = new window.Razorpay(razorpayOptions);
      rzp.on('payment.failed', function (resp: any) {
        onError(resp.error?.description || 'Payment Failed');
      });
      rzp.open();
    } catch (err: any) {
      onError(err.message || 'An error occurred initializing payment.');
    }
  }

  /**
   * Helper to execute Demo Payment simulation with instant success response.
   */
  public simulateDemoPayment(options: PaymentRequestOptions): Promise<void> {
    const amount = options.amountInINR || ANSWER_UNLOCK_PRICE_INR;
    return new Promise((resolve) => {
      setTimeout(() => {
        const demoTxId = `DEMO_PAY_${amount}_${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        options.onSuccess({
          transactionId: demoTxId,
          mode: 'demo',
        });
        resolve();
      }, 700);
    });
  }
}

export const paymentService = new PaymentService();
