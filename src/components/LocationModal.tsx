import React, { useState } from 'react';
import { MapPin, Navigation, Check, X, Compass, LocateFixed } from 'lucide-react';
import { CITIES, CITY_COORDINATES } from '../data/mockData';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentCity: string;
  onSelectCity: (city: string, userCoords?: { lat: number; lng: number }) => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({
  isOpen,
  onClose,
  currentCity,
  onSelectCity,
}) => {
  const [isLocating, setIsLocating] = useState(false);
  const [locationStatus, setLocationStatus] = useState<string | null>(null);

  if (!isOpen) return null;

  // Calculate nearest city by haversine distance
  const findNearestCity = (lat: number, lng: number): string => {
    let nearestCity = 'Bengaluru';
    let minDistance = Infinity;

    for (const [city, coords] of Object.entries(CITY_COORDINATES)) {
      const dLat = (coords.lat - lat) * (Math.PI / 180);
      const dLng = (coords.lng - lng) * (Math.PI / 180);
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(lat * (Math.PI / 180)) *
          Math.cos(coords.lat * (Math.PI / 180)) *
          Math.sin(dLng / 2) *
          Math.sin(dLng / 2);
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
      const distance = 6371 * c; // Earth radius in km

      if (distance < minDistance) {
        minDistance = distance;
        nearestCity = city;
      }
    }
    return nearestCity;
  };

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setLocationStatus('Geolocation is not supported by your browser.');
      return;
    }

    setIsLocating(true);
    setLocationStatus('Requesting browser permission...');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;
        const detectedCity = findNearestCity(latitude, longitude);
        setIsLocating(false);
        setLocationStatus(`Detected location near ${detectedCity}`);
        setTimeout(() => {
          onSelectCity(detectedCity, { lat: latitude, lng: longitude });
          onClose();
        }, 600);
      },
      (err) => {
        setIsLocating(false);
        setLocationStatus('Location access was denied or timed out. Please choose a city below.');
      },
      { timeout: 8000 }
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050509]/85 backdrop-blur-xl">
      <div className="relative w-full max-w-lg bg-[#0e0e1a] border border-white/10 rounded-2xl shadow-2xl p-6 md:p-8 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-white/5">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-rose-500" />
            <h3 className="font-cinzel text-xl font-bold text-white tracking-wide">
              WHERE DO YOU WANT TO WATCH?
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-white hover:bg-white/5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Option 1: Use My Location Button */}
        <div>
          <button
            type="button"
            onClick={handleUseMyLocation}
            disabled={isLocating}
            className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-rose-600/20 to-purple-600/20 hover:from-rose-600/30 hover:to-purple-600/30 border border-rose-500/30 text-white font-semibold text-sm flex items-center justify-center gap-2.5 transition-all shadow-lg hover:shadow-rose-600/10 cursor-pointer"
          >
            <LocateFixed className={`w-4 h-4 text-rose-400 ${isLocating ? 'animate-spin' : ''}`} />
            <span>{isLocating ? 'Detecting Location...' : 'Use My Location'}</span>
          </button>
          {locationStatus && (
            <p className="text-xs text-rose-300/80 mt-2 text-center">{locationStatus}</p>
          )}
        </div>

        {/* Option 2: Select City */}
        <div className="space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-neutral-400">
            Or Select City
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {CITIES.map((city) => {
              const isSelected = currentCity === city;
              return (
                <button
                  key={city}
                  type="button"
                  onClick={() => {
                    onSelectCity(city);
                    onClose();
                  }}
                  className={`py-3 px-3.5 rounded-xl border text-left text-xs font-semibold tracking-wide flex items-center justify-between transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-600/30'
                      : 'bg-white/[0.03] text-neutral-300 hover:text-white hover:bg-white/[0.08] border-white/5'
                  }`}
                >
                  <span className="truncate">{city}</span>
                  {isSelected && <Check className="w-3.5 h-3.5" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="text-center text-[11px] text-neutral-500">
          Showing real-time screens, IMAX formats, and auditoriums in your selected region.
        </div>
      </div>
    </div>
  );
};
