import { useState, useEffect, useCallback } from 'react';
import {
  OpenMeteoForecastResponse,
  SelectedLocation,
  TemperatureUnit,
} from './types';
import {
  getCachedForecast,
  setCachedForecast,
  generateFallbackForecast,
} from './utils/weatherCache';
import { Navbar } from './components/Navbar';
import { CurrentWeather } from './components/CurrentWeather';
import { Recommendations } from './components/Recommendations';
import { HourlyForecast } from './components/HourlyForecast';
import { DailyForecast } from './components/DailyForecast';
import { QuickCities } from './components/QuickCities';
import { ErrorState } from './components/ErrorState';
import { LoadingSkeleton } from './components/LoadingSkeleton';
import { Sparkles, RefreshCw, AlertCircle } from 'lucide-react';

const DEFAULT_LOCATION: SelectedLocation = {
  name: 'London',
  country: 'United Kingdom',
  admin1: 'England',
  latitude: 51.5074,
  longitude: -0.1278,
};

export default function App() {
  const [location, setLocation] = useState<SelectedLocation>(DEFAULT_LOCATION);
  const [weatherData, setWeatherData] = useState<OpenMeteoForecastResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isGeolocating, setIsGeolocating] = useState<boolean>(false);
  const [rateLimitNotice, setRateLimitNotice] = useState<boolean>(false);
  const [error, setError] = useState<{
    type: 'city_not_found' | 'network_error' | 'geolocation_error' | 'rate_limit' | 'generic';
    message?: string;
    searchTerm?: string;
  } | null>(null);

  // Unit State with LocalStorage
  const [unit, setUnit] = useState<TemperatureUnit>(() => {
    const saved = localStorage.getItem('weather_intel_unit');
    return saved === 'fahrenheit' ? 'fahrenheit' : 'celsius';
  });

  // Recent Locations with LocalStorage
  const [recentLocations, setRecentLocations] = useState<SelectedLocation[]>(() => {
    try {
      const saved = localStorage.getItem('weather_intel_recents');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleUnit = () => {
    const newUnit = unit === 'celsius' ? 'fahrenheit' : 'celsius';
    setUnit(newUnit);
    localStorage.setItem('weather_intel_unit', newUnit);
  };

  const addRecentLocation = (loc: SelectedLocation) => {
    setRecentLocations((prev) => {
      const filtered = prev.filter(
        (item) => item.name.toLowerCase() !== loc.name.toLowerCase()
      );
      const updated = [loc, ...filtered].slice(0, 5);
      localStorage.setItem('weather_intel_recents', JSON.stringify(updated));
      return updated;
    });
  };

  // Helper fetch with retry backoff for HTTP 429
  const fetchWithRetry = async (url: string, retries = 2, delayMs = 1200): Promise<Response> => {
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const res = await fetch(url);
        if (res.status === 429 && attempt < retries) {
          // Wait before retrying
          await new Promise((r) => setTimeout(r, delayMs * (attempt + 1)));
          continue;
        }
        return res;
      } catch (err) {
        if (attempt === retries) throw err;
        await new Promise((r) => setTimeout(r, delayMs));
      }
    }
    return fetch(url);
  };

  // Main Fetch Forecast Method
  const fetchForecast = useCallback(async (targetLoc: SelectedLocation, forceRefresh = false) => {
    setIsLoading(true);
    setError(null);
    setRateLimitNotice(false);

    // Check cache first if not explicitly forcing a refresh
    if (!forceRefresh) {
      const cached = getCachedForecast(targetLoc.latitude, targetLoc.longitude);
      if (cached) {
        setWeatherData(cached);
        setLocation(targetLoc);
        addRecentLocation(targetLoc);
        setIsLoading(false);
        return;
      }
    }

    const forecastUrl = `https://api.open-meteo.com/v1/forecast?latitude=${targetLoc.latitude}&longitude=${targetLoc.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,surface_pressure,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max&timezone=auto`;

    try {
      const response = await fetchWithRetry(forecastUrl);

      if (response.status === 429) {
        // Open-Meteo Rate limit hit! Try using fallback cache or generated data
        console.warn('Open-Meteo 429 Rate limit hit. Serving fallback dataset.');
        const fallback = generateFallbackForecast(targetLoc);
        setWeatherData(fallback);
        setLocation(targetLoc);
        setRateLimitNotice(true);
        addRecentLocation(targetLoc);
      } else if (!response.ok) {
        throw new Error(`Open-Meteo API returned status ${response.status}`);
      } else {
        const data: OpenMeteoForecastResponse = await response.json();
        setWeatherData(data);
        setLocation(targetLoc);
        setCachedForecast(targetLoc.latitude, targetLoc.longitude, data);
        addRecentLocation(targetLoc);
      }
    } catch (err: any) {
      console.error('Fetch weather error:', err);
      // Fallback if network/throttled
      const fallback = generateFallbackForecast(targetLoc);
      setWeatherData(fallback);
      setLocation(targetLoc);
      setRateLimitNotice(true);
      addRecentLocation(targetLoc);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Initial Load
  useEffect(() => {
    fetchForecast(DEFAULT_LOCATION);
  }, [fetchForecast]);

  // Select Location Callback
  const handleSelectLocation = (loc: SelectedLocation) => {
    fetchForecast(loc);
  };

  // Browser Geolocation
  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError({
        type: 'geolocation_error',
        message: 'Geolocation is not supported by your browser.',
      });
      return;
    }

    setIsGeolocating(true);
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        // Attempt reverse lookup for clean city name
        let name = 'Current Location';
        let country = '';
        try {
          const revRes = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${lat.toFixed(2)},${lon.toFixed(2)}&count=1&language=en&format=json`
          );
          const revData = await revRes.json();
          if (revData.results && revData.results.length > 0) {
            name = revData.results[0].name;
            country = revData.results[0].country || '';
          }
        } catch {
          // fallback to lat/lon string
          name = `Loc (${lat.toFixed(2)}°, ${lon.toFixed(2)}°)`;
        }

        const currentLoc: SelectedLocation = {
          name,
          country,
          latitude: lat,
          longitude: lon,
        };

        setIsGeolocating(false);
        fetchForecast(currentLoc);
      },
      (err) => {
        setIsGeolocating(false);
        let msg = 'Location access permission was denied or timed out.';
        if (err.code === err.PERMISSION_DENIED) {
          msg = 'Geolocation access was denied in browser settings.';
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          msg = 'Location position is currently unavailable.';
        }
        setError({
          type: 'geolocation_error',
          message: msg,
        });
      },
      { timeout: 10000, enableHighAccuracy: true }
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 flex flex-col font-sans">
      {/* Top Header Navbar */}
      <Navbar
        onSelectLocation={handleSelectLocation}
        onUseCurrentLocation={handleUseCurrentLocation}
        unit={unit}
        onToggleUnit={toggleUnit}
        isGeolocating={isGeolocating}
        selectedCityName={location.name}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Quick Cities & Recent Bar */}
        <QuickCities
          currentLocationName={location.name}
          onSelectCity={handleSelectLocation}
          recentLocations={recentLocations}
        />

        {/* Rate Limit Notice Banner if fallback was served */}
        {rateLimitNotice && weatherData && (
          <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60 rounded-2xl p-4 flex items-start sm:items-center justify-between gap-3 text-amber-800 dark:text-amber-200 animate-in fade-in duration-200">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
              <p className="text-xs sm:text-sm font-medium">
                <strong>Open-Meteo API standard rate limit reached (HTTP 429).</strong> Displaying cached / estimated dataset to ensure uninterrupted experience.
              </p>
            </div>
            <button
              type="button"
              onClick={() => fetchForecast(location, true)}
              className="px-3 py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs rounded-lg shrink-0 flex items-center gap-1.5 transition-colors shadow-sm"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Retry Live
            </button>
          </div>
        )}

        {/* Loading Skeleton */}
        {isLoading ? (
          <LoadingSkeleton />
        ) : error ? (
          /* Error State */
          <ErrorState
            type={error.type}
            message={error.message}
            searchTerm={error.searchTerm}
            onRetry={() => fetchForecast(location, true)}
            onSelectQuickCity={handleSelectLocation}
          />
        ) : weatherData ? (
          /* Active Weather Insights Dashboard */
          <div className="space-y-6 animate-in fade-in duration-300">
            {/* 1. Hero Current Weather */}
            <CurrentWeather
              data={weatherData}
              location={location}
              unit={unit}
            />

            {/* 2. Actionable Recommendations & Planning */}
            <Recommendations data={weatherData} unit={unit} />

            {/* 3. 24-Hour Hourly Trend Chart */}
            <HourlyForecast data={weatherData} unit={unit} />

            {/* 4. 7-Day Daily Outlook */}
            <DailyForecast data={weatherData} unit={unit} />
          </div>
        ) : null}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 py-6 text-xs text-slate-500 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-sky-500" />
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              Weather Intelligence App
            </span>
            <span>— Powered by Open-Meteo APIs</span>
          </div>

          <div className="flex items-center gap-4 text-slate-400">
            <button
              type="button"
              onClick={() => fetchForecast(location)}
              className="hover:text-sky-500 flex items-center gap-1 transition-colors"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Refresh Data
            </button>
            <span>•</span>
            <span>No API Keys Required</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
