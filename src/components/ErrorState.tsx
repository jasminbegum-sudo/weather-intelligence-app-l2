import React from 'react';
import { AlertTriangle, RefreshCw, MapPin, SearchX, WifiOff } from 'lucide-react';
import { SelectedLocation } from '../types';

interface ErrorStateProps {
  type: 'city_not_found' | 'network_error' | 'geolocation_error' | 'rate_limit' | 'generic';
  message?: string;
  searchTerm?: string;
  onRetry: () => void;
  onSelectQuickCity: (loc: SelectedLocation) => void;
}

const POPULAR_CITIES: SelectedLocation[] = [
  { name: 'Tokyo', country: 'Japan', latitude: 35.6895, longitude: 139.6917 },
  { name: 'London', country: 'United Kingdom', latitude: 51.5074, longitude: -0.1278 },
  { name: 'New York', country: 'United States', latitude: 40.7128, longitude: -74.006 },
  { name: 'Paris', country: 'France', latitude: 48.8566, longitude: 2.3522 },
  { name: 'Singapore', country: 'Singapore', latitude: 1.3521, longitude: 103.8198 },
  { name: 'Sydney', country: 'Australia', latitude: -33.8688, longitude: 151.2093 },
];

export const ErrorState: React.FC<ErrorStateProps> = ({
  type,
  message,
  searchTerm,
  onRetry,
  onSelectQuickCity,
}) => {
  const getIcon = () => {
    switch (type) {
      case 'city_not_found':
        return <SearchX className="w-12 h-12 text-rose-500" />;
      case 'network_error':
        return <WifiOff className="w-12 h-12 text-amber-500" />;
      case 'geolocation_error':
        return <MapPin className="w-12 h-12 text-sky-500" />;
      default:
        return <AlertTriangle className="w-12 h-12 text-rose-500" />;
    }
  };

  const getTitle = () => {
    switch (type) {
      case 'city_not_found':
        return searchTerm ? `City "${searchTerm}" Not Found` : 'Location Not Found';
      case 'network_error':
        return 'Network Connection Failed';
      case 'geolocation_error':
        return 'Unable to Acquire Location';
      case 'rate_limit':
        return 'Open-Meteo Rate Limit Reached';
      default:
        return 'Weather Data Unavailable';
    }
  };

  const getDescription = () => {
    if (message) return message;
    switch (type) {
      case 'city_not_found':
        return 'We couldn\'t find any weather station matching your search query. Please double check spelling or try a major nearby city.';
      case 'network_error':
        return 'Failed to establish connection with Open-Meteo public API services. Please verify internet connectivity and retry.';
      case 'geolocation_error':
        return 'Browser location access was denied, unavailable, or timed out. You can pick a city below or search manually above.';
      case 'rate_limit':
        return 'The public Open-Meteo API standard rate limit has been exceeded. Please wait a minute before requesting live weather data again.';
      default:
        return 'An unexpected error occurred while processing weather data. Please try again.';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-xl max-w-2xl mx-auto text-center space-y-6 my-8 animate-in fade-in duration-300">
      <div className="w-20 h-20 rounded-3xl bg-rose-500/10 dark:bg-rose-500/20 flex items-center justify-center mx-auto">
        {getIcon()}
      </div>

      <div className="space-y-2">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white">
          {getTitle()}
        </h3>
        <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
          {getDescription()}
        </p>
      </div>

      <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="w-full sm:w-auto px-6 py-2.5 rounded-full bg-sky-600 hover:bg-sky-500 text-white font-semibold text-sm shadow-md shadow-sky-500/20 flex items-center justify-center gap-2 transition-all active:scale-95"
        >
          <RefreshCw className="w-4 h-4" />
          Retry Request
        </button>
      </div>

      {/* Popular Fallback Cities */}
      <div className="pt-6 border-t border-slate-100 dark:border-slate-800 space-y-3">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Or Select a Popular Destination
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {POPULAR_CITIES.map((city) => (
            <button
              key={city.name}
              type="button"
              onClick={() => onSelectQuickCity(city)}
              className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-sky-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-medium border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 transition-all"
            >
              <MapPin className="w-3 h-3 text-sky-500" />
              {city.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
