import React, { useState } from 'react';
import { MapPin, Navigation, Sparkles, SlidersHorizontal, Check } from 'lucide-react';
import { Cinema } from '../../types';

interface CinemaSelectorProps {
  cinemas: Cinema[];
  selectedCinema: Cinema | null;
  onSelectCinema: (cinema: Cinema) => void;
  currentCity: string;
  onOpenLocationModal: () => void;
}

export const CinemaSelector: React.FC<CinemaSelectorProps> = ({
  cinemas,
  selectedCinema,
  onSelectCinema,
  currentCity,
  onOpenLocationModal,
}) => {
  const [filterNearMe, setFilterNearMe] = useState(false);
  const [selectedFacility, setSelectedFacility] = useState<string>('All');

  // Filter cinemas for current city
  const cityCinemas = cinemas.filter((c) => c.city === currentCity);

  const displayedCinemas = cityCinemas
    .filter((c) => {
      if (filterNearMe && (c.distanceKm || 0) > 3.0) return false;
      if (selectedFacility !== 'All' && !c.facilities.includes(selectedFacility)) return false;
      return true;
    })
    .sort((a, b) => (a.distanceKm || 0) - (b.distanceKm || 0));

  const facilitiesList = ['All', 'IMAX', 'Dolby Atmos', 'Recliner', 'Food & Beverages', '3D'];

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold tracking-[0.2em] text-rose-500 uppercase">
            STEP 2 &bull; LOCATE
          </div>
          <h2 className="font-cinzel text-2xl md:text-3xl font-bold text-white tracking-wide mt-1">
            CINEMAS NEAR YOU
          </h2>
          <p className="text-xs md:text-sm text-neutral-400 mt-0.5">
            Showing auditoriums and screens in <strong className="text-white">{currentCity}</strong>.
            <button
              type="button"
              onClick={onOpenLocationModal}
              className="ml-2 text-rose-400 hover:text-rose-300 underline font-semibold cursor-pointer"
            >
              Change City
            </button>
          </p>
        </div>

        {/* Near Me Toggle */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFilterNearMe(!filterNearMe)}
            className={`py-2 px-3.5 rounded-xl text-xs font-semibold tracking-wide transition-all border flex items-center gap-1.5 cursor-pointer ${
              filterNearMe
                ? 'bg-rose-600 text-white border-rose-500 shadow-lg shadow-rose-600/30'
                : 'bg-white/5 text-neutral-400 hover:text-white border-white/10'
            }`}
          >
            <Navigation className="w-3.5 h-3.5" />
            <span>NEAR ME (&lt; 3 km)</span>
          </button>
        </div>
      </div>

      {/* Facility Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {facilitiesList.map((fac) => {
          const isSelected = selectedFacility === fac;
          return (
            <button
              key={fac}
              type="button"
              onClick={() => setSelectedFacility(fac)}
              className={`py-1.5 px-3 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                isSelected
                  ? 'bg-white/20 text-white border border-white/20'
                  : 'bg-white/[0.03] text-neutral-400 hover:text-white border border-white/5'
              }`}
            >
              {fac}
            </button>
          );
        })}
      </div>

      {/* Cinema Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {displayedCinemas.length === 0 ? (
          <div className="col-span-full py-16 text-center text-neutral-400 bg-[#0d0d18] rounded-2xl border border-white/5 space-y-2">
            <p className="text-sm">No cinemas match your active filter in {currentCity}.</p>
            <button
              type="button"
              onClick={() => {
                setFilterNearMe(false);
                setSelectedFacility('All');
              }}
              className="text-xs text-rose-400 font-semibold underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          displayedCinemas.map((cinema) => {
            const isSelected = selectedCinema?.id === cinema.id;

            return (
              <div
                key={cinema.id}
                onClick={() => onSelectCinema(cinema)}
                className={`p-5 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex flex-col justify-between space-y-4 group ${
                  isSelected
                    ? 'bg-rose-500/10 border-rose-500 shadow-xl shadow-rose-950/40 -translate-y-1'
                    : 'bg-[#0d0d1a] border-white/10 hover:border-white/25 hover:bg-[#121222] hover:-translate-y-0.5'
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-cinzel text-lg font-bold text-white group-hover:text-rose-400 transition-colors">
                      {cinema.name}
                    </h3>
                    {cinema.distanceKm !== undefined && (
                      <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-xs font-mono font-medium shrink-0">
                        {cinema.distanceKm} km away
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-neutral-400 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                    <span>{cinema.area}, {cinema.city}</span>
                  </p>

                  <p className="text-[11px] text-neutral-400 line-clamp-1">
                    {cinema.address}
                  </p>
                </div>

                {/* Facilities & Formats */}
                <div className="space-y-3 pt-3 border-t border-white/5">
                  <div className="flex flex-wrap gap-1.5">
                    {cinema.facilities.map((fac) => (
                      <span
                        key={fac}
                        className="py-0.5 px-2 rounded bg-white/5 border border-white/5 text-[10px] text-neutral-300 font-medium"
                      >
                        {fac}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-neutral-400">
                      {cinema.screensCount} Audi Screens
                    </span>
                    <span
                      className={`font-semibold transition-colors flex items-center gap-1 ${
                        isSelected ? 'text-rose-400' : 'text-neutral-400 group-hover:text-white'
                      }`}
                    >
                      {isSelected ? 'Selected' : 'Select Cinema'} &rarr;
                    </span>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
