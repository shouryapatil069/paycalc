import React, { useEffect } from 'react';
import { CheckCircle, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SUCCESS_SUBTITLE } from '../config/constants';

interface PaymentSuccessProps {
  transactionId: string;
  expression: string;
  result: string;
  onDismiss: () => void;
}

export const PaymentSuccess: React.FC<PaymentSuccessProps> = ({
  transactionId,
  expression,
  result,
  onDismiss,
}) => {
  useEffect(() => {
    // Fire confetti celebration on payment success!
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#10b981', '#34d399', '#6ee7b7', '#f59e0b'],
      });
    } catch {
      // Fallback silently if confetti encounters environment issues
    }
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="fintech-modal relative w-full max-w-sm rounded-2xl p-6 text-center text-white shadow-2xl animate-scale-up border border-emerald-500/30">
        {/* Animated Check Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-500/20 border border-emerald-500/40 rounded-full mb-4 text-emerald-400 animate-bounce">
          <CheckCircle className="w-10 h-10" />
        </div>

        <h3 className="text-2xl font-extrabold text-emerald-400 tracking-tight flex items-center justify-center gap-1.5">
          <span>✓ Payment Successful</span>
        </h3>

        <p className="text-xs font-mono text-gray-400 mt-1">
          TxID: {transactionId}
        </p>

        {/* Revealed Calculation Box */}
        <div className="mt-5 p-4 bg-gray-900 border border-emerald-500/20 rounded-xl font-mono text-center">
          <div className="text-xs text-gray-400 uppercase tracking-widest mb-1">
            Unlocked Calculation
          </div>
          <div className="text-2xl font-extrabold text-white">
            {expression} = <span className="text-emerald-400">{result}</span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1 text-sm font-semibold text-emerald-400">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>{SUCCESS_SUBTITLE}</span>
        </div>

        <button
          onClick={onDismiss}
          className="mt-6 w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-sm rounded-xl transition-all hover:scale-[1.02] cursor-pointer shadow-lg shadow-emerald-500/20"
        >
          View Calculated Answer
        </button>
      </div>
    </div>
  );
};
