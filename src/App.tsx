import React from 'react';
import { Calculator } from './components/Calculator';
import { paymentService } from './services/paymentService';
import { Lock, ShieldCheck, Zap } from 'lucide-react';
import { APP_NAME } from './config/constants';

const App: React.FC = () => {
  const isDemo = paymentService.isDemoMode();

  return (
    <div className="min-h-screen bg-[#090d16] text-gray-100 flex flex-col justify-between p-4 sm:p-6 lg:p-8 font-sans relative selection:bg-emerald-500 selection:text-slate-950">
      {/* Background ambient lighting effects */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="fixed bottom-0 right-0 w-[400px] h-[400px] bg-teal-500/5 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Top Banner: Mode Indicator */}
      <header className="w-full max-w-4xl mx-auto mb-6 sm:mb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 bg-gray-900/80 border border-gray-800 rounded-2xl backdrop-blur-md">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-gray-300">Active Mode:</span>
            <span className="text-emerald-400 font-mono font-bold">
              {isDemo ? 'Demo Mode' : 'Razorpay Production'}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-gray-400 font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>{isDemo ? 'No real money charged' : 'Razorpay Gateway Verified'}</span>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-md mx-auto my-auto py-2">
        <Calculator />
      </main>

      {/* Footer */}
      <footer className="w-full max-w-4xl mx-auto mt-8 pt-6 border-t border-gray-800/60 text-center text-xs text-gray-500 space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-4 text-gray-400">
          <span className="flex items-center gap-1">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span>Pay-per-answer Architecture</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-amber-400" />
            <span>No eval() engine</span>
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-400" />
            <span>Zero key leakage</span>
          </span>
        </div>

        <p className="text-gray-500 font-sans">
          {APP_NAME} © {new Date().getFullYear()} — Built with React, Vite, TypeScript & Tailwind CSS.
        </p>
      </footer>
    </div>
  );
};

export default App;
