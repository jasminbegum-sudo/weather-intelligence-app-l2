import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Navigation, X, Loader2, Sparkles } from 'lucide-react';
import { GeocodingResult, TemperatureUnit, SelectedLocation } from '../types';
import { getCachedGeocoding, setCachedGeocoding } from '../utils/weatherCache';

interface NavbarProps {
  onSelectLocation: (loc: SelectedLocation) => void;
  onUseCurrentLocation: () => void;
  unit: TemperatureUnit;
  onToggleUnit: () => void;
  isGeolocating: boolean;
  selectedCityName?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onSelectLocation,
  onUseCurrentLocation,
  unit,
  onToggleUnit,
  isGeolocating,
  selectedCityName,
}) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<GeocodingResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Debounced search for geocoding with 500ms delay & cache check
  useEffect(() => {
    if (!query.trim() || query.length < 2) {
      setSuggestions([]);
      setIsLoading(false);
      setSearchError(null);
      return;
    }

    const trimmed = query.trim();
    // Check geocoding cache first
    const cachedResults = getCachedGeocoding(trimmed);
    if (cachedResults) {
      if (cachedResults.length > 0) {
        setSuggestions(cachedResults);
        setSearchError(null);
      } else {
        setSuggestions([]);
        setSearchError(`No cities found for "${trimmed}"`);
      }
      setIsOpen(true);
      setIsLoading(false);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      setSearchError(null);
      try {
        const response = await fetch(
          `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
            trimmed
          )}&count=5&language=en&format=json`
        );
        if (response.status === 429) {
          setSearchError('Open-Meteo search rate limit reached. Try selecting from quick cities.');
          setSuggestions([]);
          setIsOpen(true);
          return;
        }
        if (!response.ok) {
          throw new Error('Geocoding service unavailable');
        }
        const data = await response.json();
        if (data.results && data.results.length > 0) {
          setSuggestions(data.results);
          setCachedGeocoding(trimmed, data.results);
          setIsOpen(true);
        } else {
          setSuggestions([]);
          setCachedGeocoding(trimmed, []);
          setSearchError(`No cities found for "${trimmed}"`);
          setIsOpen(true);
        }
      } catch {
        setSearchError('Search request failed. Check connection or try again.');
        setSuggestions([]);
        setIsOpen(true);
      } finally {
        setIsLoading(false);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [query]);

  // Click outside listener to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (item: GeocodingResult) => {
    const loc: SelectedLocation = {
      name: item.name,
      country: item.country,
      admin1: item.admin1,
      latitude: item.latitude,
      longitude: item.longitude,
    };
    onSelectLocation(loc);
    setQuery('');
    setSuggestions([]);
    setIsOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (suggestions.length > 0) {
      handleSelect(suggestions[0]);
    } else if (query.trim()) {
      // Trigger instant search for count=1 fallback
      setIsLoading(true);
      fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(
          query.trim()
        )}&count=1&language=en&format=json`
      )
        .then((res) => res.json())
        .then((data) => {
          if (data.results && data.results.length > 0) {
            handleSelect(data.results[0]);
          } else {
            setSearchError(`City "${query}" not found`);
            setIsOpen(true);
          }
        })
        .catch(() => {
          setSearchError('Search failed. Try again.');
          setIsOpen(true);
        })
        .finally(() => setIsLoading(false));
    }
  };

  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/80 dark:border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-sky-500 to-indigo-600 flex items-center justify-center text-white shadow-md shadow-sky-500/20">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h1 className="font-bold text-lg text-slate-900 dark:text-white tracking-tight leading-none">
              Weather<span className="text-sky-600 dark:text-sky-400">Intel</span>
            </h1>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wider uppercase">
              Open-Meteo Insights
            </p>
          </div>
        </div>

        {/* Center Search Bar */}
        <div className="relative flex-1 max-w-md" ref={dropdownRef}>
          <form onSubmit={handleSubmit} className="relative">
            <div className="relative flex items-center">
              <Search className="absolute left-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onFocus={() => {
                  if (suggestions.length > 0 || searchError) setIsOpen(true);
                }}
                placeholder={selectedCityName ? `Search city (current: ${selectedCityName})...` : 'Search city name (e.g. Tokyo, London)...'}
                className="w-full pl-10 pr-10 py-2 text-sm bg-slate-100 dark:bg-slate-800/90 text-slate-900 dark:text-slate-100 placeholder-slate-400 rounded-full border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:bg-white dark:focus:bg-slate-900 transition-all shadow-inner"
              />
              {isLoading ? (
                <Loader2 className="absolute right-3.5 w-4 h-4 text-sky-500 animate-spin" />
              ) : query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSuggestions([]);
                    setIsOpen(false);
                  }}
                  className="absolute right-3.5 p-0.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : null}
            </div>
          </form>

          {/* Autocomplete Suggestions Dropdown */}
          {isOpen && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              {suggestions.length > 0 ? (
                <ul className="py-1 divide-y divide-slate-100 dark:divide-slate-700/50 max-h-64 overflow-y-auto">
                  {suggestions.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleSelect(item)}
                        className="w-full text-left px-4 py-2.5 hover:bg-sky-50 dark:hover:bg-slate-700/60 flex items-center justify-between group transition-colors"
                      >
                        <div className="flex items-center gap-2.5">
                          <MapPin className="w-4 h-4 text-slate-400 group-hover:text-sky-500 shrink-0" />
                          <div>
                            <span className="font-semibold text-sm text-slate-800 dark:text-slate-100 group-hover:text-sky-600 dark:group-hover:text-sky-400">
                              {item.name}
                            </span>
                            {(item.admin1 || item.country) && (
                              <span className="text-xs text-slate-400 ml-1.5 font-normal">
                                {[item.admin1, item.country].filter(Boolean).join(', ')}
                              </span>
                            )}
                          </div>
                        </div>
                        <span className="text-[11px] font-mono text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300">
                          {item.latitude.toFixed(2)}°, {item.longitude.toFixed(2)}°
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : searchError ? (
                <div className="p-4 text-center">
                  <p className="text-xs text-rose-500 dark:text-rose-400 font-medium">{searchError}</p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    Try searching for major cities like "New York", "Paris", or "Singapore".
                  </p>
                </div>
              ) : null}
            </div>
          )}
        </div>

        {/* Right Actions: Geolocation & Unit Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onUseCurrentLocation}
            disabled={isGeolocating}
            title="Use My Current Location"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-slate-100 hover:bg-sky-50 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 transition-all active:scale-95 disabled:opacity-50"
          >
            {isGeolocating ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-500" />
            ) : (
              <Navigation className="w-3.5 h-3.5 text-sky-500" />
            )}
            <span className="hidden sm:inline">My Location</span>
          </button>

          {/* Unit Toggle (°C / °F) */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-full border border-slate-200 dark:border-slate-700">
            <button
              type="button"
              onClick={() => unit !== 'celsius' && onToggleUnit()}
              className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all ${
                unit === 'celsius'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              °C
            </button>
            <button
              type="button"
              onClick={() => unit !== 'fahrenheit' && onToggleUnit()}
              className={`px-2.5 py-1 text-xs font-bold rounded-full transition-all ${
                unit === 'fahrenheit'
                  ? 'bg-sky-600 text-white shadow-sm'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-white'
              }`}
            >
              °F
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
