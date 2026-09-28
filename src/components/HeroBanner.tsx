import React from 'react';
import { Star, Play, Ticket, Clock, Volume2, Sparkles, ShieldAlert } from 'lucide-react';
import { Movie } from '../types';

interface HeroBannerProps {
  movie: Movie;
  onBookTickets: (movie: Movie) => void;
  onViewDetails: (movie: Movie) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({
  movie,
  onBookTickets,
  onViewDetails,
}) => {
  return (
    <section className="relative w-full min-h-[85vh] lg:min-h-[92vh] flex items-end pb-16 md:pb-24 pt-32 overflow-hidden">
      {/* Background Backdrop with Cinematic Scrims */}
      <div className="absolute inset-0 z-0">
        <img
          src={movie.backdropUrl}
          alt={movie.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-105 transition-transform duration-1000 ease-out animate-pulse-subtle filter contrast-105 brightness-90"
        />
        {/* Layered cinematic gradients to guarantee 4.5:1 text contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#050509] via-[#050509]/75 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050509] via-[#050509]/70 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,63,94,0.15),transparent_65%)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8 w-full">
        <div className="max-w-2xl space-y-4 md:space-y-6">
          {/* Now Showing Indicator & Format Highlights */}
          <div className="flex items-center gap-3 text-xs tracking-wider uppercase text-rose-300 font-semibold">
            <span className="flex items-center gap-1.5 text-rose-400">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping inline-block" />
              <span>NOW SHOWING IN CINEMAS</span>
            </span>
            <span className="text-white/30">&bull;</span>
            <span className="text-white/70">{movie.ageRating}</span>
            <span className="text-white/30">&bull;</span>
            <span className="text-white/70">IMAX EXCLUSIVE</span>
          </div>

          {/* Movie Title */}
          <h1 className="font-cinzel text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-wide leading-[1.05] drop-shadow-xl text-balance">
            {movie.title}
          </h1>

          {/* Clean Unboxed Metadata with Typographic Separators */}
          <div className="flex flex-wrap items-center gap-2.5 text-xs md:text-sm text-neutral-300 font-medium">
            <div className="flex items-center gap-1 text-amber-400 font-bold">
              <Star className="w-4 h-4 fill-amber-400" />
              <span>{movie.rating.toFixed(1)}/10</span>
              <span className="text-neutral-400 text-xs font-normal">({movie.votesCount})</span>
            </div>
            <span className="text-white/30">&bull;</span>
            <span>{movie.duration}</span>
            <span className="text-white/30">&bull;</span>
            <span>{movie.languages.slice(0, 3).join(', ')}</span>
            <span className="text-white/30">&bull;</span>
            <span>{movie.genre.join(', ')}</span>
          </div>

          {/* Tagline & Short Description */}
          <p className="text-sm md:text-base text-neutral-300/90 leading-relaxed line-clamp-3 max-w-xl">
            {movie.description}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onBookTickets(movie)}
              className="py-3.5 px-8 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-semibold text-sm tracking-wide transition-all shadow-[0_0_30px_rgba(225,29,72,0.4)] hover:shadow-[0_0_40px_rgba(225,29,72,0.6)] hover:-translate-y-0.5 flex items-center gap-2.5 cursor-pointer"
            >
              <Ticket className="w-4 h-4" />
              <span>BOOK TICKETS</span>
            </button>

            <button
              type="button"
              onClick={() => onViewDetails(movie)}
              className="py-3.5 px-6 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm border border-white/15 backdrop-blur-md transition-all hover:-translate-y-0.5 flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 text-rose-400 fill-rose-400" />
              <span>VIEW DETAILS</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
