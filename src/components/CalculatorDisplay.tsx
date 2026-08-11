import React from 'react';
import { Lock, CheckCircle2, Sparkles, ShieldCheck } from 'lucide-react';
import { ANSWER_UNLOCK_PRICE_INR, APP_NAME, SUCCESS_SUBTITLE } from '../config/constants';

interface CalculatorDisplayProps {
  expression: string;
  result: string | null;
  isLocked: boolean;
  isPaid: boolean;
  onUnlockClick: () => void;
}

export const CalculatorDisplay: React.FC<CalculatorDisplayProps> = ({
  expression,
  result,
  isLocked,
  isPaid,
  onUnlockClick,
}) => {
  return (
    <div className="relative w-full bg-[#0d131f] border border-gray-800 rounded-2xl p-5 mb-5 flex flex-col justify-between min-h-[160px] shadow-inner overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Top row: Current status indicator */}
      <div className="flex items-center justify-between text-xs font-medium tracking-wide text-gray-400 mb-2">
        <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-emerald-400/80">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>{APP_NAME} Engine v1.0</span>
        </span>
        {isPaid ? (
          <span className="inline-flex items-center gap-1 text-emerald-400 bg-emerald-950/60 border border-emerald-800/50 px-2.5 py-0.5 rounded-full font-semibold animate-scale-up">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>₹{ANSWER_UNLOCK_PRICE_INR} Unlocked</span>
          </span>
        ) : isLocked ? (
          <span className="inline-flex items-center gap-1 text-amber-400 bg-amber-950/60 border border-amber-800/50 px-2.5 py-0.5 rounded-full font-semibold">
            <Lock className="w-3.5 h-3.5" />
            <span>Result Locked</span>
          </span>
        ) : (
          <span className="text-gray-500">Free Typing Mode</span>
        )}
      </div>

      {/* Expression line */}
      <div className="text-right text-gray-400 text-lg font-mono min-h-[28px] overflow-x-auto whitespace-nowrap scrollbar-none">
        {expression || '0'}
      </div>

      {/* Main Answer Area */}
      <div className="mt-2 text-right">
        {isPaid && result ? (
          /* REVEALED RESULT STATE */
          <div className="animate-scale-up">
            <div className="text-4xl sm:text-5xl font-extrabold font-mono text-emerald-400 tracking-tight">
              = {result}
            </div>
            <div className="text-xs font-semibold text-emerald-500/90 mt-1 flex items-center justify-end gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{SUCCESS_SUBTITLE}</span>
            </div>
          </div>
        ) : isLocked ? (
          /* LOCKED RESULT STATE */
          <div className="relative py-2 px-3 bg-gray-900/90 border border-amber-500/20 rounded-xl flex flex-col items-center justify-center text-center backdrop-blur-md">
            <div className="flex items-center justify-center gap-2 text-amber-400 font-semibold text-sm sm:text-base">
              <Lock className="w-4 h-4 text-amber-400 animate-pulse-slow" />
              <span>🔒 ANSWER LOCKED</span>
            </div>
            <p className="text-xs text-gray-400 mt-0.5">
              ₹{ANSWER_UNLOCK_PRICE_INR} required to reveal this answer.
            </p>
            <button
              onClick={onUnlockClick}
              className="mt-3 inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-bold text-sm rounded-lg shadow-lg shadow-emerald-500/20 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Lock className="w-4 h-4" />
              <span>Unlock for ₹{ANSWER_UNLOCK_PRICE_INR}</span>
            </button>
          </div>
        ) : (
          /* REGULAR TYPING / PRE-CALCULATION DISPLAY */
          <div className="text-3xl sm:text-4xl font-bold font-mono text-gray-300 tracking-tight">
            {expression ? '' : '0'}
          </div>
        )}
      </div>
    </div>
  );
};
