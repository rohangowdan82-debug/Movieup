import React from 'react';
import { Compass, MapPin, Armchair, CreditCard } from 'lucide-react';

export type JourneyStep = 'DISCOVER' | 'LOCATE' | 'SELECT' | 'PAY';

interface JourneyStepsProps {
  currentStep: JourneyStep;
  onStepClick?: (step: JourneyStep) => void;
  className?: string;
}

const STEPS: { id: JourneyStep; label: string; desc: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'DISCOVER', label: '1. DISCOVER', desc: 'Find movies', icon: Compass },
  { id: 'LOCATE', label: '2. LOCATE', desc: 'Nearby cinemas', icon: MapPin },
  { id: 'SELECT', label: '3. SELECT', desc: 'Time & seats', icon: Armchair },
  { id: 'PAY', label: '4. PAY', desc: 'Bill & checkout', icon: CreditCard },
];

export const JourneySteps: React.FC<JourneyStepsProps> = ({
  currentStep,
  onStepClick,
  className = '',
}) => {
  const currentIndex = STEPS.findIndex((s) => s.id === currentStep);

  return (
    <div className={`w-full max-w-4xl mx-auto px-4 ${className}`}>
      <div className="bg-[#0b0b14]/80 backdrop-blur-md border border-white/10 rounded-2xl p-2.5 md:p-3 shadow-xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {STEPS.map((step, idx) => {
            const isActive = step.id === currentStep;
            const isCompleted = idx < currentIndex;
            const Icon = step.icon;

            return (
              <button
                key={step.id}
                type="button"
                onClick={() => onStepClick && onStepClick(step.id)}
                disabled={!isCompleted && !isActive}
                className={`relative flex items-center gap-3 p-2.5 rounded-xl text-left transition-all cursor-pointer ${
                  isActive
                    ? 'bg-rose-500/15 border border-rose-500/40 shadow-[0_0_20px_rgba(244,63,94,0.15)] text-white'
                    : isCompleted
                    ? 'hover:bg-white/5 border border-white/5 text-neutral-300'
                    : 'opacity-40 border border-transparent text-neutral-500 cursor-not-allowed'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                    isActive
                      ? 'bg-rose-600 text-white shadow-md shadow-rose-600/40'
                      : isCompleted
                      ? 'bg-white/10 text-rose-300'
                      : 'bg-white/5 text-neutral-500'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold tracking-wider uppercase truncate">
                    {step.label}
                  </div>
                  <div className="text-[11px] text-neutral-400 truncate">
                    {step.desc}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
