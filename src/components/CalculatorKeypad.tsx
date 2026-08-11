import React from 'react';
import { Delete, Lock } from 'lucide-react';
import { ANSWER_UNLOCK_PRICE_INR } from '../config/constants';

interface CalculatorKeypadProps {
  onKeyPress: (key: string) => void;
  isResultLocked: boolean;
}

export const CalculatorKeypad: React.FC<CalculatorKeypadProps> = ({
  onKeyPress,
  isResultLocked,
}) => {
  const handleBtnClick = (val: string) => {
    onKeyPress(val);
  };

  return (
    <div className="grid grid-cols-4 gap-3 select-none">
      {/* Row 1 */}
      <button
        onClick={() => handleBtnClick('AC')}
        className="btn-tactile p-4 text-amber-400 bg-gray-800/80 hover:bg-gray-700/80 border border-gray-700/50 rounded-xl font-bold text-lg focus:outline-none"
        title="Clear All (Esc)"
      >
        AC
      </button>
      <button
        onClick={() => handleBtnClick('±')}
        className="btn-tactile p-4 text-emerald-400 bg-gray-800/80 hover:bg-gray-700/80 border border-gray-700/50 rounded-xl font-bold text-lg focus:outline-none"
        title="Positive/Negative Toggle"
      >
        ±
      </button>
      <button
        onClick={() => handleBtnClick('%')}
        className="btn-tactile p-4 text-emerald-400 bg-gray-800/80 hover:bg-gray-700/80 border border-gray-700/50 rounded-xl font-bold text-lg focus:outline-none"
        title="Percentage"
      >
        %
      </button>
      <button
        onClick={() => handleBtnClick('÷')}
        className="btn-tactile p-4 text-emerald-400 bg-gray-800/80 hover:bg-gray-700/80 border border-gray-700/50 rounded-xl font-bold text-xl focus:outline-none"
        title="Divide"
      >
        ÷
      </button>

      {/* Row 2 */}
      <button
        onClick={() => handleBtnClick('7')}
        className="btn-tactile p-4 text-white bg-gray-800 hover:bg-gray-700 border border-gray-700/50 rounded-xl font-semibold text-xl focus:outline-none"
      >
        7
      </button>
      <button
        onClick={() => handleBtnClick('8')}
        className="btn-tactile p-4 text-white bg-gray-800 hover:bg-gray-700 border border-gray-700/50 rounded-xl font-semibold text-xl focus:outline-none"
      >
        8
      </button>
      <button
        onClick={() => handleBtnClick('9')}
        className="btn-tactile p-4 text-white bg-gray-800 hover:bg-gray-700 border border-gray-700/50 rounded-xl font-semibold text-xl focus:outline-none"
      >
        9
      </button>
      <button
        onClick={() => handleBtnClick('×')}
        className="btn-tactile p-4 text-emerald-400 bg-gray-800/80 hover:bg-gray-700/80 border border-gray-700/50 rounded-xl font-bold text-xl focus:outline-none"
        title="Multiply"
      >
        ×
      </button>

      {/* Row 3 */}
      <button
        onClick={() => handleBtnClick('4')}
        className="btn-tactile p-4 text-white bg-gray-800 hover:bg-gray-700 border border-gray-700/50 rounded-xl font-semibold text-xl focus:outline-none"
      >
        4
      </button>
      <button
        onClick={() => handleBtnClick('5')}
        className="btn-tactile p-4 text-white bg-gray-800 hover:bg-gray-700 border border-gray-700/50 rounded-xl font-semibold text-xl focus:outline-none"
      >
        5
      </button>
      <button
        onClick={() => handleBtnClick('6')}
        className="btn-tactile p-4 text-white bg-gray-800 hover:bg-gray-700 border border-gray-700/50 rounded-xl font-semibold text-xl focus:outline-none"
      >
        6
      </button>
      <button
        onClick={() => handleBtnClick('−')}
        className="btn-tactile p-4 text-emerald-400 bg-gray-800/80 hover:bg-gray-700/80 border border-gray-700/50 rounded-xl font-bold text-xl focus:outline-none"
        title="Subtract"
      >
        −
      </button>

      {/* Row 4 */}
      <button
        onClick={() => handleBtnClick('1')}
        className="btn-tactile p-4 text-white bg-gray-800 hover:bg-gray-700 border border-gray-700/50 rounded-xl font-semibold text-xl focus:outline-none"
      >
        1
      </button>
      <button
        onClick={() => handleBtnClick('2')}
        className="btn-tactile p-4 text-white bg-gray-800 hover:bg-gray-700 border border-gray-700/50 rounded-xl font-semibold text-xl focus:outline-none"
      >
        2
      </button>
      <button
        onClick={() => handleBtnClick('3')}
        className="btn-tactile p-4 text-white bg-gray-800 hover:bg-gray-700 border border-gray-700/50 rounded-xl font-semibold text-xl focus:outline-none"
      >
        3
      </button>
      <button
        onClick={() => handleBtnClick('+')}
        className="btn-tactile p-4 text-emerald-400 bg-gray-800/80 hover:bg-gray-700/80 border border-gray-700/50 rounded-xl font-bold text-xl focus:outline-none"
        title="Add"
      >
        +
      </button>

      {/* Row 5 */}
      <button
        onClick={() => handleBtnClick('0')}
        className="btn-tactile p-4 text-white bg-gray-800 hover:bg-gray-700 border border-gray-700/50 rounded-xl font-semibold text-xl focus:outline-none"
      >
        0
      </button>
      <button
        onClick={() => handleBtnClick('.')}
        className="btn-tactile p-4 text-white bg-gray-800 hover:bg-gray-700 border border-gray-700/50 rounded-xl font-semibold text-xl focus:outline-none"
      >
        .
      </button>
      <button
        onClick={() => handleBtnClick('⌫')}
        className="btn-tactile p-4 text-gray-300 bg-gray-800 hover:bg-gray-700 border border-gray-700/50 rounded-xl font-semibold text-xl flex items-center justify-center focus:outline-none"
        title="Backspace"
      >
        <Delete className="w-5 h-5" />
      </button>
      
      {/* Visually Distinct EQUALS Button */}
      <button
        onClick={() => handleBtnClick('=')}
        className={`btn-tactile p-4 font-bold text-xl rounded-xl flex items-center justify-center gap-1.5 transition-all shadow-lg focus:outline-none ${
          isResultLocked
            ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/20'
            : 'bg-emerald-500 hover:bg-emerald-400 text-slate-950 shadow-emerald-500/20'
        }`}
        title={`Calculate (Requires ₹${ANSWER_UNLOCK_PRICE_INR} to reveal)`}
      >
        <Lock className="w-4 h-4" />
        <span>=</span>
      </button>
    </div>
  );
};
