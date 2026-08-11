# 🔒 Calculator — Premium ₹19 UPI QR Code Calculator

> **"Math is free. Answers aren't."**

**Calculator** is a humorously commercialized, fintech-inspired calculator web application where users can freely enter mathematical expressions, but must pay **₹19** via UPI QR Code to unlock and reveal each calculated answer.

---

## ✨ Features

- 🔒 **Pay-to-Reveal Answer Lock**: Results are computed safely and stored internally, but hidden behind a lock screen until payment confirmation.
- 💸 **Per-Calculation Unlock**: Every single new calculation requires a separate ₹19 unlock fee — no permanent passes!
- 📲 **UPI QR Code Payment Integration**: Users scan the official UPI QR Code (`shouryapatil069@okhdfcbank`) using Google Pay, PhonePe, Paytm, BHIM, or any UPI app.
- 🔗 **Direct Mobile UPI Deep Links**: One-click opening of installed UPI apps on mobile devices pre-filled with payee and amount (₹19).
- ⚡ **Safe Math Engine (No `eval()`)**: Custom expression parser using Shunting-Yard tokenization handling addition, subtraction, multiplication, division, percentages, decimals, and sign toggles (`±`).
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

### 1. Clone the repository
```bash
git clone https://github.com/shouryapatil069/paycalc.git
cd paycalc
```

### 2. Install dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```
Open your browser at `http://localhost:3000`.

---

## 📱 UPI Payment Flow

1. Enter any mathematical equation (e.g., `1 - 1`, `25 × 4`).
2. Press `=`. The calculated answer is locked (`🔒 ANSWER LOCKED`).
3. Click **"Unlock for ₹19"** to open the Payment Modal.
4. Scan the **UPI QR Code** using any UPI app (GPay, PhonePe, Paytm, BHIM) or click **Copy UPI ID** (`shouryapatil069@okhdfcbank`).
5. Click **"I Have Paid ₹19 & Reveal Answer"**.
6. The answer is revealed with a confetti celebration and recorded in the history drawer.

---

## ⚙️ Configuration

Pricing and UPI credentials are centralized in [`src/config/constants.ts`](file:///src/config/constants.ts):

```typescript
export const ANSWER_UNLOCK_PRICE_INR = 19;
export const UPI_ID = "shouryapatil069@okhdfcbank";
export const UPI_NAME = "shourya patil";
```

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
