import React, { useState } from 'react';
import { X, Lock, CheckCircle2, ShieldCheck, CreditCard, Sparkles, Loader2 } from 'lucide-react';
import { paymentService } from '../services/paymentService';
import { ANSWER_UNLOCK_PRICE_INR, HUMOROUS_QUOTE } from '../config/constants';

interface PaymentModalProps {
  isOpen: boolean;
  expression: string;
  onClose: () => void;
  onPaymentSuccess: (transactionId: string) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  expression,
  onClose,
  onPaymentSuccess,
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const isDemo = paymentService.isDemoMode();

  const handlePayClick = async () => {
    setIsProcessing(true);
    setErrorMessage(null);

    if (isDemo) {
      // Simulate Demo Payment with short delay
      await paymentService.simulateDemoPayment({
        amountInINR: ANSWER_UNLOCK_PRICE_INR,
        expression,
        onSuccess: (details) => {
          setIsProcessing(false);
          onPaymentSuccess(details.transactionId);
        },
        onError: (err) => {
          setIsProcessing(false);
          setErrorMessage(err);
        },
      });
    } else {
      // Real Razorpay Checkout flow
      await paymentService.processPayment({
        amountInINR: ANSWER_UNLOCK_PRICE_INR,
        expression,
        onSuccess: (details) => {
          setIsProcessing(false);
          onPaymentSuccess(details.transactionId);
        },
        onError: (err) => {
          setIsProcessing(false);
          setErrorMessage(err);
        },
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="fintech-modal relative w-full max-w-md rounded-2xl p-6 sm:p-7 text-white shadow-2xl animate-scale-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-full hover:bg-gray-800/60 transition-colors"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl mb-3 text-emerald-400">
            <Lock className="w-7 h-7" />
          </div>
          <h3 className="text-2xl font-extrabold text-white font-sans tracking-tight">
            Unlock Your Answer
          </h3>
          <p className="text-sm text-gray-400 mt-1">
            Your calculation is complete.
          </p>
        </div>

        {/* Calculation Invoice Card */}
        <div className="bg-gray-900/80 border border-gray-800 rounded-xl p-4 mb-5 space-y-3 font-mono text-sm">
          <div className="flex items-center justify-between text-gray-400">
            <span>Expression:</span>
            <span className="text-white font-semibold text-base">{expression || '0'}</span>
          </div>

          <div className="flex items-center justify-between text-gray-400 pt-2 border-t border-gray-800">
            <span>Calculated Result:</span>
            <span className="bg-gray-800 px-3 py-1 rounded text-emerald-400 font-bold tracking-widest redacted-blur">
              ████████
            </span>
          </div>

          <div className="flex items-center justify-between text-gray-400 pt-2 border-t border-gray-800 text-base">
            <span className="font-sans font-semibold text-gray-300">Price to Reveal:</span>
            <span className="font-sans text-xl font-extrabold text-emerald-400">₹{ANSWER_UNLOCK_PRICE_INR}</span>
          </div>
        </div>

        {/* Error Notice if any */}
        {errorMessage && (
          <div className="mb-4 p-3 bg-rose-950/50 border border-rose-800/50 rounded-xl text-rose-300 text-xs font-medium text-center">
            {errorMessage}
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handlePayClick}
            disabled={isProcessing}
            className="w-full py-3.5 px-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-base rounded-xl shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 cursor-pointer"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Processing Payment...</span>
              </>
            ) : isDemo ? (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>Demo Payment Successful (Pay ₹{ANSWER_UNLOCK_PRICE_INR})</span>
              </>
            ) : (
              <>
                <CreditCard className="w-5 h-5" />
                <span>Pay ₹{ANSWER_UNLOCK_PRICE_INR} & Reveal Answer</span>
              </>
            )}
          </button>

          <button
            onClick={onClose}
            disabled={isProcessing}
            className="w-full py-2.5 px-4 bg-gray-800/60 hover:bg-gray-800 text-gray-300 font-semibold text-sm rounded-xl border border-gray-700/50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
        </div>

        {/* Mode & Humorous Footer */}
        <div className="mt-5 text-center space-y-2 border-t border-gray-800/80 pt-4">
          <p className="text-xs italic text-gray-400 flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{HUMOROUS_QUOTE}</span>
          </p>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-gray-900 border border-gray-800 rounded-full text-[11px] font-medium text-emerald-400">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{isDemo ? 'Demo Mode — No real money charged' : 'Razorpay Secure Checkout'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
