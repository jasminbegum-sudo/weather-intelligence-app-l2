import { OpenMeteoForecastResponse, SelectedLocation } from '../types';

interface CacheEntry {
  timestamp: number;
  data: OpenMeteoForecastResponse;
}

const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes cache
const GEOCODING_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour cache for geocoding

const forecastCache = new Map<string, CacheEntry>();
const geocodingCache = new Map<string, { timestamp: number; data: any }>();

export function getCacheKey(lat: number, lon: number): string {
  return `${lat.toFixed(2)}_${lon.toFixed(2)}`;
}

export function getCachedForecast(lat: number, lon: number): OpenMeteoForecastResponse | null {
  const key = getCacheKey(lat, lon);
  const entry = forecastCache.get(key);
  if (!entry) return null;

  // Check TTL
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    forecastCache.delete(key);
    return null;
  }
  return entry.data;
}

export function setCachedForecast(lat: number, lon: number, data: OpenMeteoForecastResponse): void {
  const key = getCacheKey(lat, lon);
  forecastCache.set(key, { timestamp: Date.now(), data });
}

export function getCachedGeocoding(query: string): any | null {
  const key = query.toLowerCase().trim();
  const entry = geocodingCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > GEOCODING_CACHE_TTL_MS) {
    geocodingCache.delete(key);
    return null;
  }
  return entry.data;
}

export function setCachedGeocoding(query: string, data: any): void {
  const key = query.toLowerCase().trim();
  geocodingCache.set(key, { timestamp: Date.now(), data });
}

// Generates fallback offline mock data if rate-limited and no cache exists
export function generateFallbackForecast(location: SelectedLocation): OpenMeteoForecastResponse {
  const now = new Date();
  const times: string[] = [];
  const temps: number[] = [];
  const weatherCodes: number[] = [];
  const precipProbs: number[] = [];

  for (let i = 0; i < 24; i++) {
    const t = new Date(now.getTime() + i * 3600 * 1000);
    times.push(t.toISOString());
    // realistic temp cycle
    const hour = t.getHours();
    const tempVar = Math.sin(((hour - 6) / 24) * 2 * Math.PI) * 5;
    temps.push(Math.round(18 + tempVar));
    weatherCodes.push(hour > 10 && hour < 16 ? 1 : 2);
    precipProbs.push(hour > 14 && hour < 18 ? 20 : 5);
  }

  const dailyTimes: string[] = [];
  const dailyCodes: number[] = [];
  const maxTemps: number[] = [];
  const minTemps: number[] = [];
  const sunrises: string[] = [];
  const sunsets: string[] = [];
  const uvMaxs: number[] = [];
  const precipSums: number[] = [];
  const precipProbMaxs: number[] = [];
  const windMaxs: number[] = [];

  for (let d = 0; d < 7; d++) {
    const dayDate = new Date(now.getTime() + d * 24 * 3600 * 1000);
    const dateStr = dayDate.toISOString().split('T')[0];
    dailyTimes.push(dateStr);
    dailyCodes.push(d % 3 === 0 ? 0 : d % 2 === 0 ? 2 : 1);
    maxTemps.push(22 + (d % 3));
    minTemps.push(14 - (d % 2));
    sunrises.push(`${dateStr}T06:15`);
    sunsets.push(`${dateStr}T20:30`);
    uvMaxs.push(5 + (d % 3));
    precipSums.push(d % 3 === 0 ? 0.2 : 0);
    precipProbMaxs.push(d % 3 === 0 ? 30 : 10);
    windMaxs.push(12 + (d * 2) % 10);
  }

  return {
    latitude: location.latitude,
    longitude: location.longitude,
    generationtime_ms: 0.1,
    utc_offset_seconds: 0,
    timezone: 'UTC',
    timezone_abbreviation: 'UTC',
    elevation: 50,
    current: {
      time: now.toISOString(),
      interval: 900,
      temperature_2m: 20,
      relative_humidity_2m: 55,
      apparent_temperature: 20.5,
      is_day: 1,
      precipitation: 0,
      weather_code: 1,
      surface_pressure: 1015,
      wind_speed_10m: 12,
      wind_direction_10m: 180,
      uv_index: 4.5,
    },
    hourly: {
      time: times,
      temperature_2m: temps,
      precipitation_probability: precipProbs,
      weather_code: weatherCodes,
    },
    daily: {
      time: dailyTimes,
      weather_code: dailyCodes,
      temperature_2m_max: maxTemps,
      temperature_2m_min: minTemps,
      sunrise: sunrises,
      sunset: sunsets,
      uv_index_max: uvMaxs,
      precipitation_sum: precipSums,
      precipitation_probability_max: precipProbMaxs,
      wind_speed_10m_max: windMaxs,
    },
  };
}
