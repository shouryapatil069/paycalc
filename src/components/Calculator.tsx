import React, { useState, useEffect, useCallback } from 'react';
import { CalculatorDisplay } from './CalculatorDisplay';
import { CalculatorKeypad } from './CalculatorKeypad';
import { PaymentModal } from './PaymentModal';
import { PaymentSuccess } from './PaymentSuccess';
import { evaluateExpression, toggleSign } from '../utils/calculator';
import { History, Sparkles, ShieldCheck } from 'lucide-react';
import { ANSWER_UNLOCK_PRICE_INR, APP_SUBTITLE } from '../config/constants';

export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: string;
}

export const Calculator: React.FC = () => {
  const [expression, setExpression] = useState<string>('1 - 1');
  const [calculatedResult, setCalculatedResult] = useState<string | null>(null);
  const [isResultLocked, setIsResultLocked] = useState<boolean>(false);
  const [isPaid, setIsPaid] = useState<boolean>(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState<boolean>(false);
  const [showSuccessOverlay, setShowSuccessOverlay] = useState<boolean>(false);
  const [transactionId, setTransactionId] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState<boolean>(false);

  // Reset calculation state for a new equation
  const resetForNewCalculation = useCallback(() => {
    setIsPaid(false);
    setIsResultLocked(false);
    setCalculatedResult(null);
  }, []);

  // Handle Keypad Press Logic
  const handleKeyPress = useCallback(
    (key: string) => {
      // If previous calculation was already paid or locked, typing any new number/op starts fresh
      if (isPaid) {
        if (key === '=' || key === 'AC') {
          if (key === 'AC') {
            setExpression('');
            resetForNewCalculation();
          }
          return;
        }
        // Start a brand new calculation
        resetForNewCalculation();
        if (['+', '−', '×', '÷', '%'].includes(key)) {
          setExpression(() => (calculatedResult ? `${calculatedResult} ${key} ` : key));
        } else {
          setExpression(key);
        }
        return;
      }

      switch (key) {
        case 'AC':
          setExpression('');
          resetForNewCalculation();
          break;

        case '⌫':
          if (isResultLocked) return;
          setExpression((prev) => prev.trimEnd().slice(0, -1));
          break;

        case '±':
          if (isResultLocked) return;
          setExpression((prev) => toggleSign(prev));
          break;

        case '=':
          if (!expression.trim()) return;

          // Perform safe non-eval mathematical evaluation
          const evalRes = evaluateExpression(expression);
          setCalculatedResult(evalRes.result);
          setIsResultLocked(true);
          setPaymentModalOpen(true);
          break;

        case '+':
        case '−':
        case '×':
        case '÷':
        case '%':
          if (isResultLocked) return;
          // Avoid duplicate adjacent operators
          setExpression((prev) => {
            const trimmed = prev.trimEnd();
            if (!trimmed) return prev;
            const lastChar = trimmed[trimmed.length - 1];
            if (['+', '−', '×', '÷', '%'].includes(lastChar)) {
              return `${trimmed.slice(0, -1)} ${key} `;
            }
            return `${trimmed} ${key} `;
          });
          break;

        default: // Numbers 0-9 and decimal point '.'
          if (isResultLocked) return;
          setExpression((prev) => (prev === '0' ? key : prev + key));
          break;
      }
    },
    [expression, isPaid, isResultLocked, calculatedResult, resetForNewCalculation]
  );

  // Global Keyboard Listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't capture keyboard when payment modal is active
      if (paymentModalOpen || showSuccessOverlay) return;

      if (e.key >= '0' && e.key <= '9') {
        handleKeyPress(e.key);
      } else if (e.key === '.') {
        handleKeyPress('.');
      } else if (e.key === '+') {
        handleKeyPress('+');
      } else if (e.key === '-') {
        handleKeyPress('−');
      } else if (e.key === '*') {
        handleKeyPress('×');
      } else if (e.key === '/') {
        e.preventDefault();
        handleKeyPress('÷');
      } else if (e.key === '%') {
        handleKeyPress('%');
      } else if (e.key === 'Enter' || e.key === '=') {
        e.preventDefault();
        handleKeyPress('=');
      } else if (e.key === 'Backspace') {
        handleKeyPress('⌫');
      } else if (e.key === 'Escape') {
        handleKeyPress('AC');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyPress, paymentModalOpen, showSuccessOverlay]);

  // Handle Successful Payment
  const handlePaymentSuccess = (txId: string) => {
    setTransactionId(txId);
    setPaymentModalOpen(false);
    setIsPaid(true);
    setIsResultLocked(false);
    setShowSuccessOverlay(true);

    // Save to paid history log
    if (calculatedResult) {
      const newItem: HistoryItem = {
        id: txId,
        expression,
        result: calculatedResult,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setHistory((prev) => [newItem, ...prev]);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Calculator Chassis */}
      <div className="fintech-card relative rounded-3xl p-6 sm:p-7 shadow-2xl">
        {/* Top Header bar inside chassis */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-800/80">
          <div>
            <h1 className="text-2xl font-black font-sans tracking-tight text-white flex items-center gap-2">
              <span>CALCULATOR</span>
              <span className="text-xs px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full font-mono">
                ₹{ANSWER_UNLOCK_PRICE_INR} / Calc
              </span>
            </h1>
            <p className="text-xs font-semibold text-gray-400 mt-0.5">
              {APP_SUBTITLE}
            </p>
          </div>

          <button
            onClick={() => setShowHistory((prev) => !prev)}
            className="p-2.5 text-gray-400 hover:text-emerald-400 bg-gray-900 border border-gray-800 hover:border-emerald-500/40 rounded-xl transition-all relative cursor-pointer"
            title="View Paid History Log"
          >
            <History className="w-4 h-4" />
            {history.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-500 text-slate-950 text-[10px] font-extrabold rounded-full flex items-center justify-center">
                {history.length}
              </span>
            )}
          </button>
        </div>

        {/* History Log Drawer */}
        {showHistory && (
          <div className="mb-4 p-4 bg-gray-900/95 border border-gray-800 rounded-2xl animate-fade-in max-h-48 overflow-y-auto">
            <div className="flex items-center justify-between text-xs font-semibold text-gray-400 mb-2 pb-1 border-b border-gray-800">
              <span className="flex items-center gap-1 text-emerald-400">
                <Sparkles className="w-3.5 h-3.5" /> Paid Answers History
              </span>
              <span>{history.length} unlocked</span>
            </div>
            {history.length === 0 ? (
              <p className="text-xs text-gray-500 text-center py-3">No paid calculations yet.</p>
            ) : (
              <div className="space-y-2 font-mono text-xs">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between p-2 bg-slate-950 rounded-lg border border-gray-800"
                  >
                    <span className="text-gray-300">{item.expression}</span>
                    <span className="text-emerald-400 font-bold">= {item.result}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Display Screen */}
        <CalculatorDisplay
          expression={expression}
          result={calculatedResult}
          isLocked={isResultLocked}
          isPaid={isPaid}
          onUnlockClick={() => setPaymentModalOpen(true)}
        />

        {/* Keypad */}
        <CalculatorKeypad
          onKeyPress={handleKeyPress}
          isResultLocked={isResultLocked}
        />

        {/* Footer Note */}
        <div className="mt-5 text-center text-[11px] text-gray-500 flex items-center justify-center gap-1 font-sans">
          <ShieldCheck className="w-3.5 h-3.5 text-gray-400" />
          <span>Every new calculation requires a new ₹{ANSWER_UNLOCK_PRICE_INR} unlock.</span>
        </div>
      </div>

      {/* Payment Modal */}
      <PaymentModal
        isOpen={paymentModalOpen}
        expression={expression}
        onClose={() => setPaymentModalOpen(false)}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* Success Celebration Overlay */}
      {showSuccessOverlay && calculatedResult && transactionId && (
        <PaymentSuccess
          transactionId={transactionId}
          expression={expression}
          result={calculatedResult}
          onDismiss={() => setShowSuccessOverlay(false)}
        />
      )}
    </div>
  );
};
