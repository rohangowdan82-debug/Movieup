import React from 'react';
import { Lock, Sparkles } from 'lucide-react';

interface PaymentProcessingModalProps {
  isOpen: boolean;
  total: number;
}

export const PaymentProcessingModal: React.FC<PaymentProcessingModalProps> = ({
  isOpen,
  total,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050509]/95 backdrop-blur-2xl">
      <div className="text-center space-y-6 max-w-sm">
        {/* Animated Circular Cinematic Loader */}
        <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
          {/* Outer rotating glowing ring */}
          <div className="absolute inset-0 rounded-full border-2 border-dashed border-rose-500/40 animate-spin" />
          {/* Inner pulsating ring */}
          <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-rose-600/30 to-purple-600/30 border border-rose-500/60 flex items-center justify-center shadow-[0_0_35px_rgba(244,63,94,0.4)] animate-pulse">
            <Lock className="w-8 h-8 text-rose-300" />
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="font-cinzel text-xl font-bold text-white tracking-widest uppercase">
            SECURELY PROCESSING PAYMENT...
          </h3>
          <p className="text-xs text-neutral-400">
            Authorizing ₹{total} via cinema encryption gateway
          </p>
        </div>

        <div className="flex items-center justify-center gap-2 text-[11px] text-neutral-500 font-mono">
          <Sparkles className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
          <span>REEL PROTOCOL &bull; 256-BIT ENCRYPTION</span>
        </div>
      </div>
    </div>
  );
};
