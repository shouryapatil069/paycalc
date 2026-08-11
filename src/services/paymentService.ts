/**
 * PayCalc Payment Service Module
 * Handles Demo Mode payments & Production Razorpay integration placeholder.
 */

export interface PaymentRequestOptions {
  amountInINR: number;
  expression: string;
  onSuccess: (details: { transactionId: string; mode: 'demo' | 'razorpay' }) => void;
  onError: (error: string) => void;
}

/**
 * Global declaration for Razorpay SDK on window
 */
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

    // If no public Razorpay Key ID is present, default to Demo Mode safely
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
    const { amountInINR, expression, onSuccess, onError } = options;

    if (this.isDemoMode()) {
      // Demo Payment Mode simulation occurs inside PaymentModal.tsx via simulateDemoPayment()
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

      /**
       * STEP 1: Backend Order Creation (REQUIRED FOR PRODUCTION)
       * In production, you MUST call your backend API endpoint to create a Razorpay Order ID.
       * 
       * Example API Call:
       * const response = await fetch('/api/create-razorpay-order', {
       *   method: 'POST',
       *   headers: { 'Content-Type': 'application/json' },
       *   body: JSON.stringify({ amount: amountInINR * 100, currency: 'INR', expression })
       * });
       * const { orderId } = await response.json();
       */
      const orderIdPlaceholder = "order_mock_" + Math.random().toString(36).substring(2, 10);

      const razorpayOptions = {
        key: keyId,
        amount: amountInINR * 100, // Amount in paise (99 INR = 9900 paise)
        currency: 'INR',
        name: 'PayCalc Premium',
        description: `Unlock answer for equation: ${expression}`,
        image: 'https://cdn-icons-png.flaticon.com/512/6195/6195459.png',
        order_id: orderIdPlaceholder, // Replace with actual backend order_id
        handler: async (response: any) => {
          /**
           * STEP 2: Backend Payment Signature Verification (REQUIRED FOR PRODUCTION)
           * In production, send response.razorpay_payment_id, response.razorpay_order_id,
           * and response.razorpay_signature to backend to verify signature using your Razorpay Secret Key.
           * 
           * Example Backend Verification Call:
           * const verifyRes = await fetch('/api/verify-razorpay-payment', {
           *   method: 'POST',
           *   headers: { 'Content-Type': 'application/json' },
           *   body: JSON.stringify(response)
           * });
           */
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
    return new Promise((resolve) => {
      setTimeout(() => {
        const demoTxId = `DEMO_PAY_99_${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
        options.onSuccess({
          transactionId: demoTxId,
          mode: 'demo',
        });
        resolve();
      }, 700); // Realistic 700ms payment processing simulation delay
    });
  }
}

export const paymentService = new PaymentService();
