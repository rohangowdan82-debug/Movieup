import React, { useState, useMemo } from 'react';
import { Search, X, Star, Film, MapPin, Sparkles, User, Ticket } from 'lucide-react';
import { Movie, Cinema } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  movies: Movie[];
  cinemas: Cinema[];
  onSelectMovie: (movie: Movie) => void;
  onSelectCinema: (cinema: Cinema) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  movies,
  cinemas,
  onSelectMovie,
  onSelectCinema,
}) => {
  const [query, setQuery] = useState('');

  const trimmedQuery = query.trim().toLowerCase();

  const matchingMovies = useMemo(() => {
    if (!trimmedQuery) return [];
    return movies.filter(
      (m) =>
        m.title.toLowerCase().includes(trimmedQuery) ||
        m.cast.some((actor) => actor.toLowerCase().includes(trimmedQuery)) ||
        m.genre.some((g) => g.toLowerCase().includes(trimmedQuery)) ||
        m.director.toLowerCase().includes(trimmedQuery) ||
        m.primaryLanguage.toLowerCase().includes(trimmedQuery)
    );
  }, [movies, trimmedQuery]);

  const matchingCinemas = useMemo(() => {
    if (!trimmedQuery) return [];
    return cinemas.filter(
      (c) =>
        c.name.toLowerCase().includes(trimmedQuery) ||
        c.area.toLowerCase().includes(trimmedQuery) ||
        c.city.toLowerCase().includes(trimmedQuery) ||
        (c.mall && c.mall.toLowerCase().includes(trimmedQuery))
    );
  }, [cinemas, trimmedQuery]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 md:pt-24 px-4 bg-[#050509]/85 backdrop-blur-2xl">
      <div className="relative w-full max-w-2xl bg-[#0e0e1a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 p-4 md:p-5 border-b border-white/10 bg-white/[0.02]">
          <Search className="w-5 h-5 text-rose-500 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search movies, actors, genres or cinemas..."
            className="w-full bg-transparent text-white placeholder-neutral-500 text-sm md:text-base outline-none focus:ring-0"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-neutral-400 hover:text-white hover:bg-white/10"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="px-2.5 py-1 rounded-lg text-xs font-medium text-neutral-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5"
            >
              ESC
            </button>
          )}
        </div>

        {/* Search Results / Suggestions */}
        <div className="p-4 md:p-6 overflow-y-auto space-y-6">
          {!trimmedQuery ? (
            <div className="space-y-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                Trending Searches
              </div>
              <div className="flex flex-wrap gap-2">
                {['Celestial Odyssey', 'IMAX', 'Bengaluru Cinemas', 'Yash', 'Kantara', 'Christopher Nolan'].map(
                  (tag) => (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => setQuery(tag)}
                      className="px-3 py-1.5 rounded-lg text-xs bg-white/5 hover:bg-white/10 text-neutral-300 hover:text-white border border-white/5 transition-colors cursor-pointer"
                    >
                      {tag}
                    </button>
                  )
                )}
              </div>
            </div>
          ) : (
            <>
              {/* Movies Result */}
              {matchingMovies.length > 0 && (
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                    <Film className="w-3.5 h-3.5" />
                    <span>Movies ({matchingMovies.length})</span>
                  </div>
                  <div className="space-y-2">
                    {matchingMovies.map((movie) => (
                      <div
                        key={movie.id}
                        onClick={() => {
                          onSelectMovie(movie);
                          onClose();
                        }}
                        className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center gap-3">
                          <img
                            src={movie.posterUrl}
                            alt={movie.title}
                            className="w-10 h-14 object-cover rounded-lg"
                          />
                          <div>
                            <h4 className="text-sm font-semibold text-white group-hover:text-rose-400 transition-colors">
                              {movie.title}
                            </h4>
                            <div className="flex items-center gap-2 text-xs text-neutral-400 mt-0.5">
                              <span>{movie.primaryLanguage}</span>
                              <span>&bull;</span>
                              <span>{movie.genre.slice(0, 2).join(', ')}</span>
                              <span>&bull;</span>
                              <span className="flex items-center gap-0.5 text-amber-400">
                                <Star className="w-3 h-3 fill-amber-400" />
                                {movie.rating.toFixed(1)}
                              </span>
                            </div>
                            <div className="text-[11px] text-neutral-500 line-clamp-1 mt-0.5">
                              Cast: {movie.cast.join(', ')}
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="px-3 py-1.5 rounded-lg bg-rose-600 group-hover:bg-rose-500 text-white text-xs font-semibold transition-colors flex items-center gap-1 shrink-0"
                        >
                          <Ticket className="w-3.5 h-3.5" />
                          <span>Book</span>
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Cinemas Result */}
              {matchingCinemas.length > 0 && (
                <div className="space-y-3">
                  <div className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>Cinemas & Theatres ({matchingCinemas.length})</span>
                  </div>
                  <div className="space-y-2">
                    {matchingCinemas.map((cinema) => (
                      <div
                        key={cinema.id}
                        onClick={() => {
                          onSelectCinema(cinema);
                          onClose();
                        }}
                        className="flex items-center justify-between p-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/5 transition-all cursor-pointer group"
                      >
                        <div>
                          <h4 className="text-sm font-semibold text-white group-hover:text-rose-400 transition-colors">
                            {cinema.name}
                          </h4>
                          <p className="text-xs text-neutral-400 mt-0.5">
                            {cinema.area}, {cinema.city} &bull; {cinema.distanceKm || 2.5} km away
                          </p>
                          <div className="flex items-center gap-1.5 mt-1.5">
                            {cinema.facilities.slice(0, 3).map((f) => (
                              <span
                                key={f}
                                className="px-2 py-0.5 rounded bg-white/5 text-[10px] text-neutral-400"
                              >
                                {f}
                              </span>
                            ))}
                          </div>
                        </div>
                        <span className="text-xs text-rose-400 group-hover:underline">
                          Select &rarr;
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {matchingMovies.length === 0 && matchingCinemas.length === 0 && (
                <div className="py-12 text-center text-neutral-400 text-sm">
                  No matching movies, actors, or cinemas found for &ldquo;{query}&rdquo;.
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
