import React, { useState } from 'react';
import { Sparkles, Bell, BellRing, Check, Calendar, Clock, Film } from 'lucide-react';
import { Movie } from '../types';

interface ComingSoonSectionProps {
  movies: Movie[];
}

export const ComingSoonSection: React.FC<ComingSoonSectionProps> = ({ movies }) => {
  const [remindedMovieIds, setRemindedMovieIds] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleToggleRemind = (movie: Movie) => {
    if (remindedMovieIds.includes(movie.id)) {
      setRemindedMovieIds(remindedMovieIds.filter((id) => id !== movie.id));
      setToastMessage(`Reminder removed for ${movie.title}`);
    } else {
      setRemindedMovieIds([...remindedMovieIds, movie.id]);
      setToastMessage(`Reminder set! You'll be alerted when advance bookings open for ${movie.title}.`);
    }

    setTimeout(() => setToastMessage(null), 3500);
  };

  return (
    <section id="coming-soon" className="max-w-7xl mx-auto px-4 md:px-8 py-12 md:py-20 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/5 pb-6">
        <div>
          <div className="flex items-center gap-2 text-purple-400 text-xs font-bold tracking-[0.2em] uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>ANTICIPATED RELEASES</span>
          </div>
          <h2 className="font-cinzel text-3xl md:text-4xl font-bold text-white tracking-wide mt-1">
            COMING SOON
          </h2>
          <p className="text-xs md:text-sm text-neutral-400 mt-1">
            Explore grand premieres and set instant alerts for ticket drop notifications.
          </p>
        </div>
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 py-3 px-5 rounded-2xl bg-rose-600 text-white text-xs font-medium shadow-2xl flex items-center gap-2 animate-bounce">
          <BellRing className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Grid of Coming Soon Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {movies.map((movie) => {
          const isReminded = remindedMovieIds.includes(movie.id);

          return (
            <div
              key={movie.id}
              className="bg-[#0d0d1a] border border-white/5 hover:border-purple-500/30 rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={movie.backdropUrl}
                  alt={movie.title}
                  className="w-full h-full object-cover object-center filter brightness-90 hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d1a] via-[#0d0d1a]/40 to-transparent" />

                <div className="absolute top-3 right-3 py-1 px-2.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-[10px] font-mono font-bold text-purple-300">
                  {movie.releaseDate}
                </div>

                <div className="absolute bottom-3 left-3 flex items-center gap-1.5">
                  {movie.formats.map((f) => (
                    <span
                      key={f}
                      className="px-2 py-0.5 rounded bg-purple-950/80 border border-purple-500/30 text-[10px] font-bold text-purple-200"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <h3 className="font-cinzel text-lg font-bold text-white line-clamp-1">
                    {movie.title}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-neutral-400">
                    <span className="text-purple-300">{movie.primaryLanguage}</span>
                    <span aria-hidden="true">&bull;</span>
                    <span>{movie.genre.join(', ')}</span>
                  </div>
                  <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                    {movie.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                  <span className="text-[11px] text-neutral-500 font-mono">
                    Dir: {movie.director}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleToggleRemind(movie)}
                    className={`py-2 px-3.5 rounded-xl text-xs font-semibold tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                      isReminded
                        ? 'bg-purple-600 text-white shadow-md shadow-purple-600/30'
                        : 'bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border border-white/10'
                    }`}
                  >
                    {isReminded ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-white" />
                        <span>REMINDED</span>
                      </>
                    ) : (
                      <>
                        <Bell className="w-3.5 h-3.5 text-purple-400" />
                        <span>REMIND ME</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
