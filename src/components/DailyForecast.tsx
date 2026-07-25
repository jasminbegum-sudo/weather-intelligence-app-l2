import React, { useState } from 'react';
import {
  OpenMeteoForecastResponse,
  TemperatureUnit,
} from '../types';
import {
  getWeatherCondition,
  formatTemp,
  formatTempNum,
  formatIsoDateDay,
  formatIsoDayName,
  formatWindSpeed,
} from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';
import {
  Calendar,
  Droplets,
  Wind,
  Sunrise,
  Sunset,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from 'lucide-react';

interface DailyForecastProps {
  data: OpenMeteoForecastResponse;
  unit: TemperatureUnit;
}

export const DailyForecast: React.FC<DailyForecastProps> = ({
  data,
  unit,
}) => {
  const daily = data.daily;
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  if (!daily || !daily.time || daily.time.length === 0) return null;

  // Calculate overall weekly min and max temp to scale temperature bars accurately
  const allMinsC = daily.temperature_2m_min;
  const allMaxsC = daily.temperature_2m_max;
  const weekMinC = Math.min(...allMinsC);
  const weekMaxC = Math.max(...allMaxsC);

  const formatSunTime = (isoStr: string) => {
    if (!isoStr) return '--:--';
    try {
      return new Date(isoStr).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
    } catch {
      return isoStr;
    }
  };

  const toggleExpand = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
      {/* Title Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-500">
            <Calendar className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              7-Day Weather Outlook
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Daily temperature ranges, conditions & precipitation forecasts
            </p>
          </div>
        </div>
      </div>

      {/* Daily Cards Grid / List */}
      <div className="space-y-2.5">
        {daily.time.map((timeStr, index) => {
          const code = daily.weather_code[index];
          const cond = getWeatherCondition(code);
          const minC = daily.temperature_2m_min[index];
          const maxC = daily.temperature_2m_max[index];
          const precipSum = daily.precipitation_sum ? daily.precipitation_sum[index] : 0;
          const precipProb = daily.precipitation_probability_max
            ? daily.precipitation_probability_max[index]
            : 0;
          const isExpanded = expandedIndex === index;

          // Range calculation for progress bar
          const minValNum = formatTempNum(minC, unit);
          const maxValNum = formatTempNum(maxC, unit);
          const weekMinNum = formatTempNum(weekMinC, unit);
          const weekMaxNum = formatTempNum(weekMaxC, unit);
          const rangeSpan = Math.max(1, weekMaxNum - weekMinNum);
          const leftPercent = Math.max(0, Math.min(100, ((minValNum - weekMinNum) / rangeSpan) * 100));
          const widthPercent = Math.max(10, Math.min(100 - leftPercent, ((maxValNum - minValNum) / rangeSpan) * 100));

          return (
            <div
              key={timeStr}
              className={`rounded-2xl border transition-all duration-200 ${
                isExpanded
                  ? 'bg-slate-50 dark:bg-slate-800/80 border-sky-400 dark:border-sky-500 shadow-md'
                  : 'bg-white dark:bg-slate-900/60 border-slate-200/70 dark:border-slate-800/80 hover:bg-slate-50/80 dark:hover:bg-slate-800/40'
              }`}
            >
              <div
                onClick={() => toggleExpand(index)}
                className="p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 cursor-pointer select-none"
              >
                {/* Day & Condition */}
                <div className="flex items-center gap-3.5 min-w-[200px]">
                  <div className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-sky-500 shrink-0">
                    <WeatherIcon name={cond.iconName} className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-baseline gap-2">
                      <span className="font-bold text-sm text-slate-900 dark:text-white">
                        {formatIsoDayName(timeStr, index)}
                      </span>
                      <span className="text-xs text-slate-400">
                        {formatIsoDateDay(timeStr, index)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {cond.label}
                    </p>
                  </div>
                </div>

                {/* Rain indicator */}
                <div className="flex items-center gap-2 text-xs min-w-[80px]">
                  {(precipProb > 0 || precipSum > 0) ? (
                    <span className="flex items-center gap-1 font-semibold text-sky-600 dark:text-sky-400 bg-sky-50 dark:bg-sky-950/50 px-2 py-0.5 rounded-md border border-sky-200 dark:border-sky-800">
                      <Droplets className="w-3 h-3" />
                      {precipProb > 0 ? `${precipProb}%` : `${precipSum}mm`}
                    </span>
                  ) : (
                    <span className="text-slate-400 text-[11px]">No Rain</span>
                  )}
                </div>

                {/* Temperature Range Bar */}
                <div className="flex items-center gap-3 flex-1 max-w-xs w-full">
                  <span className="text-xs font-semibold text-slate-500 w-9 text-right">
                    {formatTemp(minC, unit)}
                  </span>
                  <div className="flex-1 bg-slate-200 dark:bg-slate-700 h-2 rounded-full relative overflow-hidden">
                    <div
                      className="absolute top-0 bottom-0 rounded-full bg-gradient-to-r from-sky-400 via-amber-400 to-rose-500"
                      style={{
                        left: `${leftPercent}%`,
                        width: `${widthPercent}%`,
                      }}
                    />
                  </div>
                  <span className="text-xs font-extrabold text-slate-900 dark:text-white w-9">
                    {formatTemp(maxC, unit)}
                  </span>
                </div>

                {/* Expand Toggle Chevron */}
                <div className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-slate-200">
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </div>
              </div>

              {/* Extended Details Drawer */}
              {isExpanded && (
                <div className="px-4 pb-4 pt-2 border-t border-slate-200/50 dark:border-slate-700/50 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
                    <p className="text-[10px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                      <Sunrise className="w-3 h-3 text-amber-500" /> Sunrise
                    </p>
                    <p className="font-bold text-slate-800 dark:text-slate-200 mt-1">
                      {formatSunTime(daily.sunrise[index])}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
                    <p className="text-[10px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                      <Sunset className="w-3 h-3 text-indigo-400" /> Sunset
                    </p>
                    <p className="font-bold text-slate-800 dark:text-slate-200 mt-1">
                      {formatSunTime(daily.sunset[index])}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
                    <p className="text-[10px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                      <Wind className="w-3 h-3 text-sky-500" /> Max Wind
                    </p>
                    <p className="font-bold text-slate-800 dark:text-slate-200 mt-1">
                      {formatWindSpeed(daily.wind_speed_10m_max[index], unit)}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800">
                    <p className="text-[10px] text-slate-400 uppercase font-semibold flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-500" /> Max UV Index
                    </p>
                    <p className="font-bold text-slate-800 dark:text-slate-200 mt-1">
                      {daily.uv_index_max ? daily.uv_index_max[index].toFixed(1) : 'N/A'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
