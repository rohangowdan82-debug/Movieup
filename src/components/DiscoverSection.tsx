import React, { useState } from 'react';
import { Star, Ticket, Clock, Play, Sparkles, Filter } from 'lucide-react';
import { Movie, Language } from '../types';

interface DiscoverSectionProps {
  movies: Movie[];
  selectedLanguage: Language;
  onSelectLanguage: (lang: Language) => void;
  onBookTickets: (movie: Movie) => void;
  onViewDetails: (movie: Movie) => void;
  onOpenCinemaView: () => void;
}

const LANGUAGES: Language[] = [
  'All',
  'English',
  'Kannada',
  'Hindi',
  'Tamil',
  'Telugu',
  'Malayalam',
  'Bengali',
  'Marathi',
];

export const DiscoverSection: React.FC<DiscoverSectionProps> = ({
  movies,
  selectedLanguage,
  onSelectLanguage,
  onBookTickets,
  onViewDetails,
  onOpenCinemaView,
}) => {
  const [selectedFormat, setSelectedFormat] = useState<string>('All');

  // Filter movies by language and format
  const filteredMovies = movies.filter((m) => {
    const matchesLang =
      selectedLanguage === 'All' || m.languages.includes(selectedLanguage);
    const matchesFormat =
      selectedFormat === 'All' || m.formats.includes(selectedFormat as any);
    return matchesLang && matchesFormat;
  });

  return (
    <section id="discover" className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 space-y-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <div className="flex items-center gap-2 text-rose-500 text-xs font-bold tracking-[0.2em] uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>DISCOVER</span>
          </div>
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-white tracking-wide mt-1">
            Find something worth watching.
          </h2>
        </div>

        {/* Quick jump to Cinemas */}
        <button
          type="button"
          onClick={onOpenCinemaView}
          className="text-xs font-semibold tracking-wider text-rose-400 hover:text-rose-300 underline underline-offset-4 cursor-pointer text-left md:text-right"
        >
          View Cinemas & Theatres Near You &rarr;
        </button>
      </div>

      {/* Language Selector Bar (interactive segmented controls) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {LANGUAGES.map((lang) => {
          const isSelected = selectedLanguage === lang;
          return (
            <button
              key={lang}
              type="button"
              onClick={() => onSelectLanguage(lang)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide whitespace-nowrap transition-all duration-200 cursor-pointer ${
                isSelected
                  ? 'bg-rose-600 text-white shadow-lg shadow-rose-600/30'
                  : 'bg-white/[0.03] text-neutral-400 hover:text-white hover:bg-white/[0.08] border border-white/5'
              }`}
            >
              {lang}
            </button>
          );
        })}
      </div>

      {/* Movie Cards Grid */}
      {filteredMovies.length === 0 ? (
        <div className="py-20 text-center space-y-3 bg-[#0c0c16]/50 rounded-2xl border border-white/5">
          <p className="text-neutral-400 text-sm">
            No movies currently scheduled for <span className="text-white font-medium">{selectedLanguage}</span>.
          </p>
          <button
            type="button"
            onClick={() => onSelectLanguage('All')}
            className="text-xs text-rose-400 hover:text-rose-300 font-semibold underline underline-offset-4"
          >
            Show All Languages
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredMovies.map((movie) => (
            <div
              key={movie.id}
              className="group relative bg-[#0d0d18] border border-white/5 hover:border-rose-500/30 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-rose-950/20 flex flex-col"
            >
              {/* Poster Image Container */}
              <div
                className="relative aspect-[3/4] w-full overflow-hidden cursor-pointer"
                onClick={() => onViewDetails(movie)}
              >
                <img
                  src={movie.posterUrl}
                  alt={movie.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d18] via-transparent to-transparent opacity-80" />

                {/* Rating Badge */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 py-1 px-2.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-xs font-bold text-amber-400">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{movie.rating.toFixed(1)}</span>
                </div>

                {/* Age Rating Badge */}
                <div className="absolute top-3 right-3 py-0.5 px-2 rounded bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-neutral-300">
                  {movie.ageRating}
                </div>

                {/* Format chips on bottom of poster */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 flex-wrap">
                  {movie.formats.slice(0, 3).map((f) => (
                    <span
                      key={f}
                      className="px-2 py-0.5 rounded bg-rose-950/80 border border-rose-500/30 text-[10px] font-bold text-rose-300 backdrop-blur-sm"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              {/* Movie Info */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <h3
                    onClick={() => onViewDetails(movie)}
                    className="font-cinzel text-lg font-bold text-white hover:text-rose-400 transition-colors cursor-pointer line-clamp-1"
                  >
                    {movie.title}
                  </h3>

                  {/* Clean unboxed metadata with separators */}
                  <div className="flex items-center gap-2 text-xs text-neutral-400">
                    <span className="text-rose-300/90 font-medium">{movie.primaryLanguage}</span>
                    <span aria-hidden="true">&bull;</span>
                    <span>{movie.duration}</span>
                  </div>

                  <p className="text-xs text-neutral-500 line-clamp-1">
                    {movie.genre.join(', ')}
                  </p>
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                  <button
                    type="button"
                    onClick={() => onViewDetails(movie)}
                    className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white text-xs font-medium border border-white/10 transition-colors flex items-center justify-center cursor-pointer"
                    title="View Details"
                  >
                    <Play className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onBookTickets(movie)}
                    className="flex-1 py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-xs tracking-wider transition-all shadow-md shadow-rose-600/30 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Ticket className="w-3.5 h-3.5" />
                    <span>BOOK</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
