import React from 'react';
import {
  OpenMeteoForecastResponse,
  SelectedLocation,
  TemperatureUnit,
} from '../types';
import {
  getWeatherCondition,
  formatTemp,
  formatWindSpeed,
  getWindDirectionLabel,
  getWeatherThemeGradients,
} from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';
import {
  Wind,
  Droplets,
  Eye,
  Thermometer,
  Gauge,
  Sunrise,
  Sunset,
  ArrowUp,
  ArrowDown,
  MapPin,
  Clock,
  Sparkles,
} from 'lucide-react';

interface CurrentWeatherProps {
  data: OpenMeteoForecastResponse;
  location: SelectedLocation;
  unit: TemperatureUnit;
}

export const CurrentWeather: React.FC<CurrentWeatherProps> = ({
  data,
  location,
  unit,
}) => {
  const current = data.current;
  const daily = data.daily;
  const condition = getWeatherCondition(current.weather_code);
  const theme = getWeatherThemeGradients(current.weather_code, Boolean(current.is_day));

  const todayMin = daily.temperature_2m_min[0];
  const todayMax = daily.temperature_2m_max[0];
  const sunriseIso = daily.sunrise ? daily.sunrise[0] : '';
  const sunsetIso = daily.sunset ? daily.sunset[0] : '';

  const formatSunTime = (isoStr: string) => {
    if (!isoStr) return '--:--';
    try {
      const d = new Date(isoStr);
      return d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    } catch {
      return isoStr;
    }
  };

  // UV index level indicator
  const getUvBadge = (uv: number) => {
    if (uv < 3) return { text: 'Low Risk', color: 'bg-emerald-500/20 text-emerald-700 dark:text-emerald-300' };
    if (uv < 6) return { text: 'Moderate', color: 'bg-amber-500/20 text-amber-700 dark:text-amber-300' };
    if (uv < 8) return { text: 'High Risk', color: 'bg-orange-500/20 text-orange-700 dark:text-orange-300' };
    if (uv < 11) return { text: 'Very High', color: 'bg-rose-500/20 text-rose-700 dark:text-rose-300' };
    return { text: 'Extreme', color: 'bg-purple-500/20 text-purple-700 dark:text-purple-300' };
  };

  const uvVal = current.uv_index ?? (daily.uv_index_max ? daily.uv_index_max[0] : 0);
  const uvBadge = getUvBadge(uvVal);

  return (
    <div
      className={`relative overflow-hidden rounded-3xl p-6 sm:p-8 border shadow-xl transition-all duration-300 ${theme.heroBg} ${theme.cardBorder}`}
    >
      {/* Decorative subtle background elements */}
      <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-sky-400/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none" />

      {/* Header Info */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200/40 dark:border-slate-800/60">
        <div>
          <div className="flex items-center gap-2 text-slate-800 dark:text-white">
            <MapPin className="w-5 h-5 text-sky-500 shrink-0" />
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              {location.name}
            </h2>
            {location.country && (
              <span className="text-sm px-2.5 py-0.5 rounded-full bg-slate-200/60 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-medium">
                {location.country}
              </span>
            )}
          </div>
          {location.admin1 && (
            <p className="text-xs text-slate-500 dark:text-slate-400 ml-7 mt-0.5">
              {location.admin1}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 text-xs font-medium text-slate-500 dark:text-slate-400 bg-white/50 dark:bg-slate-900/40 px-3.5 py-2 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 self-start sm:self-auto">
          <Clock className="w-4 h-4 text-sky-500" />
          <span>
            {new Date().toLocaleDateString([], {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
            })}
          </span>
          <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-slate-700" />
          <span>{data.timezone}</span>
        </div>
      </div>

      {/* Main Temperature & Visual Conditions */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 my-8 items-center">
        {/* Main Temperature Left */}
        <div className="md:col-span-7 flex flex-col sm:flex-row items-start sm:items-center gap-6">
          <div className="p-4 rounded-3xl bg-white/70 dark:bg-slate-800/70 border border-slate-200/60 dark:border-slate-700/60 shadow-lg shrink-0">
            <WeatherIcon
              name={condition.iconName}
              className="w-20 h-20 text-sky-500 dark:text-sky-400 animate-pulse"
              style={{ animationDuration: '4s' }}
            />
          </div>

          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl sm:text-7xl font-extrabold tracking-tighter text-slate-900 dark:text-white">
                {formatTemp(current.temperature_2m, unit)}
              </span>
              <div className="flex flex-col text-xs text-slate-500 dark:text-slate-400 font-medium">
                <span className="flex items-center gap-1 text-rose-500">
                  <ArrowUp className="w-3 h-3" /> {formatTemp(todayMax, unit)}
                </span>
                <span className="flex items-center gap-1 text-sky-500">
                  <ArrowDown className="w-3 h-3" /> {formatTemp(todayMin, unit)}
                </span>
              </div>
            </div>

            <p className="text-lg font-semibold text-slate-800 dark:text-slate-100 mt-1">
              {condition.label}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Feels like <span className="font-semibold text-slate-700 dark:text-slate-200">{formatTemp(current.apparent_temperature, unit)}</span>
              {' • '}{condition.description}
            </p>
          </div>
        </div>

        {/* Quick Highlights / Sun cycle right */}
        <div className="md:col-span-5 bg-white/60 dark:bg-slate-900/60 rounded-2xl p-4 border border-slate-200/50 dark:border-slate-800/50 flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs pb-2 border-b border-slate-200/40 dark:border-slate-800/50">
            <span className="text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> UV Index
            </span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-800 dark:text-slate-200">{uvVal.toFixed(1)}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${uvBadge.color}`}>
                {uvBadge.text}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="flex items-center gap-3 bg-amber-500/10 dark:bg-amber-500/5 p-2.5 rounded-xl border border-amber-500/20">
              <Sunrise className="w-6 h-6 text-amber-500 shrink-0" />
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Sunrise</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{formatSunTime(sunriseIso)}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 bg-indigo-500/10 dark:bg-indigo-500/5 p-2.5 rounded-xl border border-indigo-500/20">
              <Sunset className="w-6 h-6 text-indigo-400 shrink-0" />
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-500">Sunset</p>
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{formatSunTime(sunsetIso)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Atmospheric Metrics Grid */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
        {/* Wind */}
        <div className="bg-white/60 dark:bg-slate-900/60 p-3.5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-sky-500/10 text-sky-500 shrink-0">
            <Wind className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Wind</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {formatWindSpeed(current.wind_speed_10m, unit)}
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              {getWindDirectionLabel(current.wind_direction_10m)} ({current.wind_direction_10m}°)
            </p>
          </div>
        </div>

        {/* Humidity */}
        <div className="bg-white/60 dark:bg-slate-900/60 p-3.5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-blue-500/10 text-blue-500 shrink-0">
            <Droplets className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Humidity</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {current.relative_humidity_2m}%
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              {current.relative_humidity_2m > 70 ? 'High Moisture' : current.relative_humidity_2m < 30 ? 'Dry Air' : 'Comfortable'}
            </p>
          </div>
        </div>

        {/* Pressure */}
        <div className="bg-white/60 dark:bg-slate-900/60 p-3.5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-500 shrink-0">
            <Gauge className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Pressure</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {Math.round(current.surface_pressure)} hPa
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              {current.surface_pressure > 1013 ? 'High Pressure' : 'Low Pressure'}
            </p>
          </div>
        </div>

        {/* Precipitation */}
        <div className="bg-white/60 dark:bg-slate-900/60 p-3.5 rounded-2xl border border-slate-200/50 dark:border-slate-800/50 flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-teal-500/10 text-teal-500 shrink-0">
            <Eye className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Precipitation</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">
              {current.precipitation} mm
            </p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400">
              {current.precipitation > 0 ? 'Active Rain/Snow' : 'No Rainfall'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
