import React, { useState } from 'react';
import { X, Star, Play, Ticket, Clock, Calendar, User, Film, Volume2, Sparkles } from 'lucide-react';
import { Movie } from '../types';

interface MovieDetailsModalProps {
  movie: Movie | null;
  onClose: () => void;
  onBookTickets: (movie: Movie) => void;
  onSelectCinemaForMovie: (movie: Movie) => void;
  allMovies: Movie[];
  onSelectRelatedMovie: (movie: Movie) => void;
}

export const MovieDetailsModal: React.FC<MovieDetailsModalProps> = ({
  movie,
  onClose,
  onBookTickets,
  onSelectCinemaForMovie,
  allMovies,
  onSelectRelatedMovie,
}) => {
  const [isPlayingTrailer, setIsPlayingTrailer] = useState(false);

  if (!movie) return null;

  const relatedMovies = allMovies
    .filter((m) => m.id !== movie.id && m.genre.some((g) => movie.genre.includes(g)))
    .slice(0, 3);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto p-4 md:p-6 bg-[#050509]/90 backdrop-blur-2xl flex items-center justify-center">
      <div className="relative w-full max-w-4xl bg-[#0d0d1a] border border-white/10 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-black/80 text-white/80 hover:text-white backdrop-blur-md border border-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Hero Backdrop with Trailer Simulator */}
        <div className="relative h-64 sm:h-80 md:h-96 w-full shrink-0 overflow-hidden bg-black">
          {isPlayingTrailer ? (
            <div className="w-full h-full relative flex items-center justify-center bg-black">
              {/* Cinematic simulated trailer sequence */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(244,63,94,0.15),transparent_70%)] animate-pulse" />
              <div className="text-center space-y-3 z-10 p-4">
                <div className="w-12 h-12 rounded-full bg-rose-600 flex items-center justify-center mx-auto text-white shadow-[0_0_25px_rgba(244,63,94,0.6)] animate-spin">
                  <Film className="w-6 h-6" />
                </div>
                <h4 className="font-cinzel text-xl font-bold text-white tracking-widest">
                  PLAYING OFFICIAL IMAX TEASER
                </h4>
                <p className="text-xs text-neutral-400 font-mono">
                  Audio: Dolby Atmos 7.1 Surround Reel (Demo Trailer Stream)
                </p>
                <button
                  type="button"
                  onClick={() => setIsPlayingTrailer(false)}
                  className="px-4 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold text-white border border-white/10 cursor-pointer"
                >
                  Return to Details
                </button>
              </div>
            </div>
          ) : (
            <>
              <img
                src={movie.backdropUrl}
                alt={movie.title}
                className="w-full h-full object-cover object-center filter brightness-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d1a] via-[#0d0d1a]/50 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0d0d1a] via-transparent to-transparent" />

              {/* Play Trailer Floating Button */}
              <button
                type="button"
                onClick={() => setIsPlayingTrailer(true)}
                className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-rose-600/80 hover:bg-rose-600 text-white flex items-center justify-center backdrop-blur-md border border-rose-400 shadow-[0_0_30px_rgba(244,63,94,0.6)] transition-all hover:scale-110 cursor-pointer group"
                aria-label="Play Trailer"
              >
                <Play className="w-7 h-7 fill-white translate-x-0.5" />
              </button>

              <div className="absolute bottom-4 left-6 md:left-8 flex items-center gap-2 text-xs font-mono text-white/70">
                <Volume2 className="w-4 h-4 text-rose-400" />
                <span>OFFICIAL THEATRICAL TRAILER AVAILABLE</span>
              </div>
            </>
          )}
        </div>

        {/* Scrollable Content */}
        <div className="p-6 md:p-8 overflow-y-auto space-y-6">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Poster Thumbnail */}
            <img
              src={movie.posterUrl}
              alt={movie.title}
              className="w-28 sm:w-36 aspect-[3/4] object-cover rounded-2xl border border-white/10 shadow-2xl shrink-0 -mt-16 md:-mt-20 relative z-10 bg-[#0d0d1a]"
            />

            {/* Title & Metadata */}
            <div className="space-y-3 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md bg-rose-600/30 text-rose-300 border border-rose-500/30 text-xs font-bold font-mono">
                  {movie.ageRating}
                </span>
                <span className="px-2.5 py-0.5 rounded-md bg-white/5 border border-white/10 text-xs text-neutral-300">
                  {movie.primaryLanguage}
                </span>
                {movie.formats.map((f) => (
                  <span
                    key={f}
                    className="px-2 py-0.5 rounded bg-white/5 text-[10px] text-neutral-400 font-mono"
                  >
                    {f}
                  </span>
                ))}
              </div>

              <h2 className="font-cinzel text-2xl md:text-3xl font-extrabold text-white">
                {movie.title}
              </h2>

              {/* Clean unboxed metadata with separators */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-neutral-300">
                <div className="flex items-center gap-1 text-amber-400 font-bold">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>{movie.rating.toFixed(1)}/10</span>
                  <span className="text-neutral-400 font-normal">({movie.votesCount})</span>
                </div>
                <span aria-hidden="true">&bull;</span>
                <span>{movie.duration}</span>
                <span aria-hidden="true">&bull;</span>
                <span>{movie.genre.join(', ')}</span>
                <span aria-hidden="true">&bull;</span>
                <span>Released {movie.releaseDate}</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onBookTickets(movie)}
              className="flex-1 py-3.5 px-6 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs tracking-wider transition-all shadow-[0_0_25px_rgba(225,29,72,0.4)] flex items-center justify-center gap-2 cursor-pointer"
            >
              <Ticket className="w-4 h-4" />
              <span>BOOK TICKETS</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectCinemaForMovie(movie)}
              className="py-3.5 px-6 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs tracking-wider transition-all border border-white/10 cursor-pointer"
            >
              SELECT CINEMA
            </button>
          </div>

          {/* Synopsis */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400">
              About The Movie
            </h3>
            <p className="text-sm text-neutral-300 leading-relaxed">
              {movie.description}
            </p>
          </div>

          {/* Cast & Crew */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#141424] p-4 rounded-2xl border border-white/5 text-xs">
            <div>
              <span className="text-neutral-400 font-semibold">Director:</span>
              <p className="text-white font-medium mt-0.5">{movie.director}</p>
            </div>
            <div>
              <span className="text-neutral-400 font-semibold">Starring Cast:</span>
              <p className="text-white font-medium mt-0.5">{movie.cast.join(', ')}</p>
            </div>
          </div>

          {/* More Like This */}
          {relatedMovies.length > 0 && (
            <div className="space-y-3 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                More Like This
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {relatedMovies.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => onSelectRelatedMovie(rel)}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/5 transition-all cursor-pointer group"
                  >
                    <img
                      src={rel.posterUrl}
                      alt={rel.title}
                      className="w-12 h-16 object-cover rounded-lg shrink-0"
                    />
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-white group-hover:text-rose-400 transition-colors truncate">
                        {rel.title}
                      </h4>
                      <p className="text-[11px] text-neutral-400 mt-0.5">
                        {rel.primaryLanguage} &bull; {rel.rating.toFixed(1)} &starf;
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
