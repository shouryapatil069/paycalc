# 🔒 Calculator — Premium ₹19 Calculator

> **"Math is free. Answers aren't."**

**Calculator** is a humorously commercialized, fintech-inspired calculator web application where users can freely enter mathematical expressions, but must pay **₹19** to unlock and reveal each calculated answer.

---

## ✨ Features

- 🔒 **Pay-to-Reveal Answer Lock**: Results are computed safely and stored internally, but hidden behind a lock screen until payment verification succeeds.
- 💸 **Per-Calculation Unlock**: Every single new calculation requires a separate ₹19 unlock fee — no permanent passes!
- 🧪 **Demo Mode Checkout**: Built-in instant testing flow allowing zero-money demo checkout with full UI feedback and confetti animations.
- ⚡ **Safe Math Engine (No `eval()`)**: Custom expression parser using Shunting-Yard tokenization handling addition, subtraction, multiplication, division, percentages, decimals, and sign toggles (`±`).
- 💳 **Production Razorpay Integration Placeholder**: Prepared architecture with environment variable configuration (`VITE_RAZORPAY_KEY_ID`), Razorpay SDK auto-loader, and backend order creation hook points sending ₹19 as 1900 paise.
- 🎨 **Minimal Fintech Design**: Charcoal dark-mode UI with subtle glow highlights, tactile keypad press micro-interactions, responsive layout, and history log.
- ⌨️ **Full Keyboard Shortcuts**: Seamless desktop controls (`0-9`, `.`, `+`, `-`, `*`, `/`, `%`, `Enter` for `=`, `Backspace` for `⌫`, `Escape` for `AC`).

---

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS, PostCSS, Lucide React icons
- **Utilities**: Canvas Confetti
- **State & Logic**: Pure React Hooks & Custom Math Evaluator Engine

---

## 🚀 Local Setup Instructions

### Prerequisites
- Node.js (v18.0.0 or higher)
- npm or yarn

### 1. Clone the repository
```bash
git clone https://github.com/shouryapatil069/paycalc.git
cd paycalc
```

### 2. Install dependencies
```bash
npm install
```

### 3. Copy Environment Variables
```bash
cp .env.example .env
```

### 4. Start Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

---

## 💳 Payment Modes

### 1. Demo Mode (Default)
> **The included payment flow runs in Demo Mode unless a real payment provider/backend is configured.**

- Clicking **"Unlock for ₹19"** or **"="** opens the payment modal.
- Click **"Demo Payment Successful (Pay ₹19)"** to simulate an instant ₹19 transaction.
- The stored calculated result is revealed with confetti celebration and history log entry.

### 2. Production Razorpay Mode Integration

To connect real Razorpay payments:

1. Obtain your **Razorpay Key ID** and **Key Secret** from [Razorpay Dashboard](https://dashboard.razorpay.com/).
2. Add your public Key ID to `.env`:
   ```env
   VITE_RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxxxxxx
   VITE_ENABLE_PRODUCTION_PAYMENTS=true
   ```
3. **Backend Order Creation & Verification**:
   - Create a backend API endpoint (`/api/create-razorpay-order`) to generate Razorpay orders using your Secret Key (sending amount in paise: `1900`).
   - Create a verification endpoint (`/api/verify-razorpay-payment`) to validate HMAC SHA256 signatures before unlocking answers.
   - Refer to comments inside [`src/services/paymentService.ts`](file:///src/services/paymentService.ts) for exact integration snippets.

---

## ⚙️ Configuration

Price and branding configurations are centralized in [`src/config/constants.ts`](file:///src/config/constants.ts):

```typescript
export const ANSWER_UNLOCK_PRICE_INR = 19;
export const ANSWER_UNLOCK_PRICE_PAISE = ANSWER_UNLOCK_PRICE_INR * 100; // 1900 paise
```

---

## 🔐 Security Standards

- **Zero Secret Exposure**: Secret API keys are never stored or exposed in frontend code.
- **No `eval()` Usage**: Custom math expression parser prevents code injection.

---

## 📦 Production Build & Deployment

To generate an optimized production build:
```bash
npm run build
```
Preview production build locally:
```bash
npm run preview
```

---

## 👤 Author

**Shourya Patil**
- GitHub: [@shouryapatil069](https://github.com/shouryapatil069)
