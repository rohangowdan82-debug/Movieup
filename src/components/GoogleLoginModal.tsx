import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Check, ShieldCheck, Sparkles, User, X } from 'lucide-react';

interface GoogleLoginModalProps {
  isOpen: boolean;
  onLoginSuccess: (user: UserProfile) => void;
  onClose?: () => void;
  canDismiss?: boolean;
}

export const GoogleLoginModal: React.FC<GoogleLoginModalProps> = ({
  isOpen,
  onLoginSuccess,
  onClose,
  canDismiss = false,
}) => {
  const [view, setView] = useState<'initial' | 'account_picker' | 'authenticating' | 'welcome'>('initial');
  const [selectedEmail, setSelectedEmail] = useState<string>('rohangowdan82@gmail.com');
  const [selectedName, setSelectedName] = useState<string>('Rohan Gowda');

  if (!isOpen) return null;

  const demoAccounts = [
    {
      name: 'Rohan Gowda',
      email: 'rohangowdan82@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
      initial: 'R',
      color: 'bg-rose-600',
    },
    {
      name: 'Cinema Enthusiast',
      email: 'another@example.com',
      avatar: '',
      initial: 'C',
      color: 'bg-purple-600',
    },
  ];

  const handleContinueWithGoogle = () => {
    setView('account_picker');
  };

  const handleSelectAccount = (name: string, email: string) => {
    setSelectedName(name);
    setSelectedEmail(email);
  };

  const handleConfirmAccount = () => {
    setView('authenticating');
    setTimeout(() => {
      setView('welcome');
      setTimeout(() => {
        onLoginSuccess({
          name: selectedName,
          email: selectedEmail,
          avatarUrl: '',
          isLoggedIn: true,
        });
      }, 1200);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050509]/80 backdrop-blur-xl">
      <div className="relative w-full max-w-md bg-[#0e0e18] border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8 overflow-hidden text-center">
        {/* Glow backdrop */}
        <div className="absolute -top-20 -left-20 w-48 h-48 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        {canDismiss && onClose && (
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-white/40 hover:text-white rounded-full hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        {/* View 1: Initial Login Screen */}
        {view === 'initial' && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h2 className="font-cinzel text-3xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-200 to-white">
                MOVIEUP
              </h2>
              <div className="w-12 h-[1px] bg-rose-500/60 mx-auto" />
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-white tracking-tight">
                WELCOME TO MOVIEUP
              </h3>
              <p className="text-sm text-neutral-400">
                &ldquo;Your next movie experience starts here.&rdquo;
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleContinueWithGoogle}
                className="w-full py-3.5 px-5 bg-white hover:bg-neutral-100 text-neutral-900 font-medium rounded-xl flex items-center justify-center gap-3 transition-all duration-200 shadow-lg hover:shadow-rose-500/10 cursor-pointer text-sm"
              >
                {/* Google Logo SVG */}
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-xs text-neutral-400">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Safe instant sign-in &bull; Demo mode preview</span>
            </div>
          </div>
        )}

        {/* View 2: Google Account Selection Modal (Demo) */}
        {view === 'account_picker' && (
          <div className="space-y-5 text-left">
            <div className="text-center space-y-1">
              <div className="flex items-center justify-center gap-2 mb-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                <span className="font-semibold text-white text-base">Choose an account</span>
              </div>
              <p className="text-xs text-neutral-400">
                to continue to <strong className="text-rose-400 font-medium">MovieUp</strong>
              </p>
            </div>

            <div className="space-y-2 mt-4">
              {demoAccounts.map((acc) => {
                const isSelected = selectedEmail === acc.email;
                return (
                  <button
                    key={acc.email}
                    type="button"
                    onClick={() => handleSelectAccount(acc.name, acc.email)}
                    className={`w-full p-3.5 rounded-xl border flex items-center justify-between text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'border-rose-500/80 bg-rose-500/10'
                        : 'border-white/5 bg-white/[0.02] hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-9 h-9 rounded-full ${acc.color} text-white font-semibold flex items-center justify-center text-sm shadow`}
                      >
                        {acc.initial}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">{acc.name}</div>
                        <div className="text-xs text-neutral-400">{acc.email}</div>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="w-5 h-5 rounded-full bg-rose-500 flex items-center justify-center text-white">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="text-[11px] text-neutral-400 leading-relaxed pt-1">
              To confirm your identity, MovieUp uses standard demo authorization. No password is required.
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setView('initial')}
                className="flex-1 py-2.5 px-4 rounded-xl text-xs font-medium text-neutral-400 hover:text-white hover:bg-white/5 border border-white/10 transition-colors"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleConfirmAccount}
                className="flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-500 transition-colors shadow-lg shadow-rose-600/30"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* View 3: Authenticating animation */}
        {view === 'authenticating' && (
          <div className="py-8 space-y-4 text-center">
            <div className="relative w-16 h-16 mx-auto flex items-center justify-center">
              <div className="w-16 h-16 rounded-full border-2 border-rose-500/20 border-t-rose-500 animate-spin" />
              <Sparkles className="w-6 h-6 text-rose-400 absolute" />
            </div>
            <p className="text-sm text-neutral-300 font-medium">
              Connecting securely with Google...
            </p>
          </div>
        )}

        {/* View 4: Welcome Animation */}
        {view === 'welcome' && (
          <div className="py-6 space-y-3 text-center animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(16,185,129,0.3)]">
              <Check className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">
              Welcome to MovieUp!
            </h3>
            <p className="text-sm text-rose-200">
              Welcome back, {selectedName.split(' ')[0]}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
