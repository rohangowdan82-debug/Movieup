import React, { useEffect, useState } from 'react';
import { Check, Sparkles, Film } from 'lucide-react';

interface PaymentSuccessModalProps {
  isOpen: boolean;
  onAnimationComplete: () => void;
}

export const PaymentSuccessModal: React.FC<PaymentSuccessModalProps> = ({
  isOpen,
  onAnimationComplete,
}) => {
  const [stage, setStage] = useState<'dot' | 'expand' | 'check' | 'text'>('dot');

  useEffect(() => {
    if (!isOpen) return;

    setStage('dot');
    const t1 = setTimeout(() => setStage('expand'), 400);
    const t2 = setTimeout(() => setStage('check'), 900);
    const t3 = setTimeout(() => setStage('text'), 1400);
    const t4 = setTimeout(() => {
      onAnimationComplete();
    }, 2800);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [isOpen, onAnimationComplete]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050509] overflow-hidden">
      {/* Background ambient radial burst */}
      <div
        className={`absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(244,63,94,0.25),transparent_70%)] transition-opacity duration-1000 ${
          stage !== 'dot' ? 'opacity-100 scale-125' : 'opacity-0 scale-50'
        }`}
      />

      <div className="relative z-10 flex flex-col items-center text-center space-y-6 max-w-md">
        {/* Cinematic Expanding Point & Checkmark Circle */}
        <div className="relative flex items-center justify-center">
          {/* Outer glowing halo */}
          <div
            className={`w-28 h-28 rounded-full bg-gradient-to-tr from-emerald-500/30 to-rose-500/30 blur-xl transition-all duration-700 ${
              stage === 'expand' || stage === 'check' || stage === 'text'
                ? 'scale-125 opacity-100'
                : 'scale-0 opacity-0'
            }`}
          />

          {/* Central Check badge */}
          <div
            className={`w-20 h-20 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 shadow-[0_0_40px_rgba(16,185,129,0.5)] transition-all duration-500 ${
              stage === 'check' || stage === 'text'
                ? 'scale-100 opacity-100 rotate-0'
                : 'scale-0 opacity-0 -rotate-90'
            }`}
          >
            <Check className="w-10 h-10 stroke-[2.5]" />
          </div>
        </div>

        {/* Text Sequence */}
        <div
          className={`space-y-2 transition-all duration-700 ${
            stage === 'text'
              ? 'translate-y-0 opacity-100 scale-100'
              : 'translate-y-4 opacity-0 scale-95'
          }`}
        >
          <div className="text-xs font-bold tracking-[0.3em] uppercase text-emerald-400 flex items-center justify-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CONFIRMED &bull; TRANSACTION SECURED</span>
          </div>

          <h2 className="font-cinzel text-3xl md:text-4xl font-extrabold text-white tracking-wider">
            PAYMENT SUCCESSFUL
          </h2>

          <p className="text-sm text-neutral-300">
            Your movie experience is confirmed.
          </p>
        </div>

        <button
          type="button"
          onClick={onAnimationComplete}
          className="text-xs text-neutral-400 hover:text-white underline underline-offset-4 cursor-pointer pt-4"
        >
          View Ticket Now &rarr;
        </button>
      </div>
    </div>
  );
};
