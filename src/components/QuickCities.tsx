import React from 'react';
import { SelectedLocation } from '../types';
import { MapPin, History } from 'lucide-react';

interface QuickCitiesProps {
  currentLocationName: string;
  onSelectCity: (loc: SelectedLocation) => void;
  recentLocations: SelectedLocation[];
}

const FEATURED_CITIES: SelectedLocation[] = [
  { name: 'Tokyo', country: 'Japan', latitude: 35.6895, longitude: 139.6917 },
  { name: 'London', country: 'United Kingdom', latitude: 51.5074, longitude: -0.1278 },
  { name: 'New York', country: 'United States', latitude: 40.7128, longitude: -74.006 },
  { name: 'Paris', country: 'France', latitude: 48.8566, longitude: 2.3522 },
  { name: 'Singapore', country: 'Singapore', latitude: 1.3521, longitude: 103.8198 },
  { name: 'Sydney', country: 'Australia', latitude: -33.8688, longitude: 151.2093 },
  { name: 'Dubai', country: 'United Arab Emirates', latitude: 25.2048, longitude: 55.2708 },
  { name: 'San Francisco', country: 'United States', latitude: 37.7749, longitude: -122.4194 },
];

export const QuickCities: React.FC<QuickCitiesProps> = ({
  currentLocationName,
  onSelectCity,
  recentLocations,
}) => {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-white/60 dark:bg-slate-900/60 p-3 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 backdrop-blur-sm">
      <div className="flex items-center gap-2 overflow-x-auto py-0.5 scrollbar-none max-w-full">
        {recentLocations.length > 0 && (
          <>
            <span className="text-slate-400 font-semibold flex items-center gap-1 shrink-0">
              <History className="w-3.5 h-3.5" /> Recent:
            </span>
            {recentLocations.slice(0, 3).map((loc) => (
              <button
                key={`${loc.name}-${loc.latitude}`}
                type="button"
                onClick={() => onSelectCity(loc)}
                className={`px-3 py-1 rounded-full font-medium transition-all shrink-0 border ${
                  currentLocationName.toLowerCase() === loc.name.toLowerCase()
                    ? 'bg-sky-500 text-white border-sky-500 font-semibold shadow-sm'
                    : 'bg-slate-100 hover:bg-sky-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
                }`}
              >
                {loc.name}
              </button>
            ))}
            <span className="w-px h-4 bg-slate-300 dark:bg-slate-700 mx-1 shrink-0" />
          </>
        )}

        <span className="text-slate-400 font-semibold flex items-center gap-1 shrink-0">
          <MapPin className="w-3.5 h-3.5 text-sky-500" /> Popular:
        </span>
        {FEATURED_CITIES.map((city) => {
          const isSelected = currentLocationName.toLowerCase() === city.name.toLowerCase();
          return (
            <button
              key={city.name}
              type="button"
              onClick={() => onSelectCity(city)}
              className={`px-3 py-1 rounded-full font-medium transition-all shrink-0 border ${
                isSelected
                  ? 'bg-sky-600 text-white border-sky-600 font-bold shadow-sm'
                  : 'bg-slate-100 hover:bg-sky-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700'
              }`}
            >
              {city.name}
            </button>
          );
        })}
      </div>
    </div>
  );
};
