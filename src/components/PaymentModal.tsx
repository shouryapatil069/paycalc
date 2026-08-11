import React, { useState } from 'react';
import { X, CheckCircle2, Copy, ExternalLink, QrCode, Sparkles, Loader2 } from 'lucide-react';
import { paymentService } from '../services/paymentService';
import { ANSWER_UNLOCK_PRICE_INR, UPI_ID, UPI_NAME, UPI_DEEPLINK, HUMOROUS_QUOTE } from '../config/constants';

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
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyUpi = () => {
    navigator.clipboard.writeText(UPI_ID);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConfirmPayment = async () => {
    setIsProcessing(true);
    await paymentService.verifyUpiPayment({
      amountInINR: ANSWER_UNLOCK_PRICE_INR,
      expression,
      onSuccess: (details) => {
        setIsProcessing(false);
        onPaymentSuccess(details.transactionId);
      },
      onError: () => {
        setIsProcessing(false);
      },
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-fade-in overflow-y-auto">
      <div 
        className="fintech-modal relative w-full max-w-md my-auto rounded-2xl p-5 sm:p-6 text-white shadow-2xl animate-scale-up border border-emerald-500/20 max-h-[90vh] overflow-y-auto scrollbar-thin"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-white rounded-full hover:bg-gray-800/60 transition-colors cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl mb-2 text-emerald-400">
            <QrCode className="w-6 h-6" />
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-white font-sans tracking-tight">
            Unlock Your Answer
          </h3>
          <p className="text-xs text-gray-400 mt-0.5">
            Scan UPI QR Code to pay ₹{ANSWER_UNLOCK_PRICE_INR} & reveal answer.
          </p>
        </div>

        {/* Calculation Invoice Card */}
        <div className="bg-gray-900/90 border border-gray-800 rounded-xl p-3.5 mb-4 space-y-2 font-mono text-xs sm:text-sm">
          <div className="flex items-center justify-between text-gray-400">
            <span>Expression:</span>
            <span className="text-white font-semibold text-sm">{expression || '0'}</span>
          </div>

          <div className="flex items-center justify-between text-gray-400 pt-1.5 border-t border-gray-800">
            <span>Calculated Result:</span>
            <span className="bg-gray-800 px-2.5 py-0.5 rounded text-emerald-400 font-bold tracking-widest redacted-blur">
              ████████
            </span>
          </div>

          <div className="flex items-center justify-between text-gray-400 pt-1.5 border-t border-gray-800 text-sm">
            <span className="font-sans font-semibold text-gray-300">Amount Due:</span>
            <span className="font-sans text-lg font-extrabold text-emerald-400">₹{ANSWER_UNLOCK_PRICE_INR}</span>
          </div>
        </div>

        {/* UPI QR CODE DISPLAY CARD */}
        <div className="bg-slate-900 border border-gray-800 rounded-2xl p-4 mb-4 text-center">
          <div className="inline-block bg-white p-2.5 rounded-xl shadow-lg mb-3">
            <img 
              src="/upi_qr.png" 
              alt="UPI Payment QR Code" 
              className="w-48 h-auto max-w-full mx-auto rounded-lg object-contain"
            />
          </div>

          <div className="text-xs font-semibold text-gray-300 mb-1">
            Payee: <span className="text-white font-bold">{UPI_NAME}</span>
          </div>

          {/* Copyable UPI ID Box */}
          <div className="flex items-center justify-between bg-gray-950 border border-gray-800 rounded-xl p-2.5 text-xs">
            <span className="font-mono text-emerald-400 font-bold truncate mr-2">
              {UPI_ID}
            </span>
            <button
              onClick={handleCopyUpi}
              className="px-2.5 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg text-[11px] font-semibold flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap"
            >
              {copied ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied!' : 'Copy ID'}</span>
            </button>
          </div>

          {/* Direct Mobile Deep Link Button */}
          <a
            href={UPI_DEEPLINK}
            className="mt-3 inline-flex items-center justify-center gap-1.5 w-full py-2 bg-gray-800 hover:bg-gray-700 text-emerald-400 font-semibold text-xs rounded-xl border border-gray-700 transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Open in UPI App (GPay / PhonePe / Paytm)</span>
          </a>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2.5">
          <button
            onClick={handleConfirmPayment}
            disabled={isProcessing}
            className="w-full py-3 px-4 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-slate-950 font-extrabold text-sm sm:text-base rounded-xl shadow-xl shadow-emerald-500/20 flex items-center justify-center gap-2 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:opacity-50 cursor-pointer"
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Verifying UPI Payment...</span>
              </>
            ) : (
              <>
                <CheckCircle2 className="w-5 h-5" />
                <span>I Have Paid ₹{ANSWER_UNLOCK_PRICE_INR} & Reveal Answer</span>
              </>
            )}
          </button>

          <button
            onClick={onClose}
            disabled={isProcessing}
            className="w-full py-2 px-4 bg-gray-800/60 hover:bg-gray-800 text-gray-300 font-semibold text-xs rounded-xl border border-gray-700/50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
        </div>

        {/* Humorous Footer */}
        <div className="mt-4 text-center border-t border-gray-800/80 pt-3">
          <p className="text-[11px] italic text-gray-400 flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{HUMOROUS_QUOTE}</span>
          </p>
        </div>
      </div>
    </div>
  );
};
