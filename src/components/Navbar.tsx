import React, { useState, useEffect } from 'react';
import { Search, MapPin, User, Ticket, Sparkles, LogOut, Check } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  currentCity: string;
  onOpenLocationModal: () => void;
  onOpenSearchModal: () => void;
  onOpenMyTickets: () => void;
  onOpenLoginModal: () => void;
  user: UserProfile | null;
  onLogout: () => void;
  ticketCount: number;
  activeNav: string;
  onNavClick: (nav: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentCity,
  onOpenLocationModal,
  onOpenSearchModal,
  onOpenMyTickets,
  onOpenLoginModal,
  user,
  onLogout,
  ticketCount,
  activeNav,
  onNavClick,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'discover', label: 'Discover' },
    { id: 'movies', label: 'Movies' },
    { id: 'cinemas', label: 'Cinemas' },
    { id: 'coming-soon', label: 'Coming Soon' },
    { id: 'offers', label: 'Offers' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#050509]/90 backdrop-blur-xl border-b border-white/10 shadow-2xl py-3.5'
          : 'bg-gradient-to-b from-[#050509]/90 via-[#050509]/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between gap-4">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => onNavClick('discover')}
          className="font-cinzel text-2xl md:text-3xl font-extrabold tracking-[0.2em] text-transparent bg-clip-text bg-gradient-to-r from-white via-neutral-100 to-rose-200 hover:opacity-90 transition-opacity cursor-pointer text-left"
        >
          MOVIEUP
        </button>

        {/* Zone 2: 4-6 nav links */}
        <nav className="hidden lg:flex items-center gap-7 text-sm font-medium tracking-wide">
          {navLinks.map((link) => {
            const isActive = activeNav === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => onNavClick(link.id)}
                className={`relative py-1 transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-rose-500 rounded-full" />
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={onOpenMyTickets}
            className="relative py-1 text-neutral-400 hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span>My Tickets</span>
            {ticketCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-rose-600 text-white text-[11px] font-bold flex items-center justify-center">
                {ticketCount}
              </span>
            )}
          </button>
        </nav>

        {/* Zone 3: 1-2 primary actions */}
        <div className="flex items-center gap-2.5 md:gap-3">
          {/* Search Trigger */}
          <button
            type="button"
            onClick={onOpenSearchModal}
            className="p-2.5 rounded-xl bg-white/[0.04] hover:bg-white/10 text-neutral-300 hover:text-white border border-white/10 transition-colors cursor-pointer"
            aria-label="Search movies, actors, or cinemas"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Location Selector */}
          <button
            type="button"
            onClick={onOpenLocationModal}
            className="flex items-center gap-1.5 py-2 px-3 rounded-xl bg-white/[0.04] hover:bg-white/10 text-neutral-300 hover:text-white border border-white/10 transition-colors cursor-pointer text-xs md:text-sm"
          >
            <MapPin className="w-3.5 h-3.5 text-rose-500" />
            <span className="font-medium whitespace-nowrap">{currentCity}</span>
          </button>

          {/* Profile / Account */}
          {user ? (
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowProfileMenu(!showProfileMenu)}
                className="flex items-center gap-2 py-1.5 px-2.5 rounded-xl bg-white/[0.05] hover:bg-white/10 border border-white/10 transition-colors cursor-pointer text-xs"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-rose-600 to-purple-600 text-white font-bold flex items-center justify-center text-xs shadow">
                  {user.name ? user.name[0].toUpperCase() : 'U'}
                </div>
                <span className="hidden md:inline font-medium text-white max-w-[90px] truncate">
                  {user.name.split(' ')[0]}
                </span>
              </button>

              {/* Profile Dropdown */}
              {showProfileMenu && (
                <div className="absolute right-0 mt-2 w-56 bg-[#0f0f1b] border border-white/10 rounded-xl shadow-2xl p-2 text-left z-50">
                  <div className="px-3 py-2 border-b border-white/5">
                    <p className="text-xs font-semibold text-white truncate">{user.name}</p>
                    <p className="text-[11px] text-neutral-400 truncate">{user.email}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setShowProfileMenu(false);
                      onOpenMyTickets();
                    }}
                    className="w-full mt-1 px-3 py-2 rounded-lg text-xs text-neutral-300 hover:text-white hover:bg-white/5 flex items-center gap-2 cursor-pointer"
                  >
                    <Ticket className="w-3.5 h-3.5 text-rose-400" />
                    <span>My Bookings ({ticketCount})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowProfileMenu(false);
                      onLogout();
                    }}
                    className="w-full px-3 py-2 rounded-lg text-xs text-rose-400 hover:bg-rose-500/10 flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenLoginModal}
              className="py-2 px-3.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs tracking-wide transition-all shadow-md shadow-rose-600/30 cursor-pointer whitespace-nowrap"
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
