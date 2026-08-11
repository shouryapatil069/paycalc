/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_RAZORPAY_KEY_ID: string;
  readonly VITE_ENABLE_PRODUCTION_PAYMENTS: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
