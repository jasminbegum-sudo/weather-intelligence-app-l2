import React, { useState } from 'react';
import {
  OpenMeteoForecastResponse,
  TemperatureUnit,
} from '../types';
import {
  formatTempNum,
  formatTemp,
  getWeatherCondition,
  formatIsoHour,
} from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Clock, Droplets, LineChart, LayoutGrid } from 'lucide-react';

interface HourlyForecastProps {
  data: OpenMeteoForecastResponse;
  unit: TemperatureUnit;
}

export const HourlyForecast: React.FC<HourlyForecastProps> = ({
  data,
  unit,
}) => {
  const [viewMode, setViewMode] = useState<'chart' | 'cards'>('chart');
  const hourly = data.hourly;

  if (!hourly || !hourly.time || hourly.time.length === 0) return null;

  // Take the next 24 hours starting from current time or index 0
  const next24 = hourly.time.slice(0, 24).map((timeStr, idx) => {
    const tempC = hourly.temperature_2m[idx];
    const precipProb = hourly.precipitation_probability ? hourly.precipitation_probability[idx] : 0;
    const code = hourly.weather_code[idx];
    const condition = getWeatherCondition(code);

    return {
      rawTime: timeStr,
      timeLabel: formatIsoHour(timeStr),
      temp: formatTempNum(tempC, unit),
      tempFormatted: formatTemp(tempC, unit),
      precipProb,
      weatherCode: code,
      iconName: condition.iconName,
      label: condition.label,
    };
  });

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
      {/* Header with toggle */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-sky-500/10 text-sky-500">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              24-Hour Hourly Forecast
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Temperature trend & precipitation likelihood
            </p>
          </div>
        </div>

        {/* View Mode Switcher */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
          <button
            type="button"
            onClick={() => setViewMode('chart')}
            className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
              viewMode === 'chart'
                ? 'bg-white dark:bg-slate-700 text-sky-600 dark:text-sky-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            <LineChart className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Chart</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('cards')}
            className={`p-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 transition-all ${
              viewMode === 'cards'
                ? 'bg-white dark:bg-slate-700 text-sky-600 dark:text-sky-400 shadow-sm'
                : 'text-slate-500 hover:text-slate-800 dark:hover:text-white'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Cards</span>
          </button>
        </div>
      </div>

      {/* Chart View */}
      {viewMode === 'chart' ? (
        <div className="pt-2">
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={next24} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="tempGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0284c7" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#0284c7" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="timeLabel"
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  tickLine={false}
                  axisLine={{ stroke: '#e2e8f0' }}
                  interval={2}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: '#94a3b8' }}
                  tickLine={false}
                  axisLine={false}
                  domain={['dataMin - 2', 'dataMax + 2']}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const item = payload[0].payload;
                      return (
                        <div className="bg-slate-900/90 backdrop-blur-md text-white p-3 rounded-xl border border-slate-700 shadow-xl text-xs space-y-1">
                          <p className="font-bold text-sky-400">{item.timeLabel}</p>
                          <p className="flex items-center gap-2 font-semibold">
                            <span>{item.label}</span>
                            <span className="text-amber-300">{item.temp}°{unit === 'fahrenheit' ? 'F' : 'C'}</span>
                          </p>
                          <p className="text-[11px] text-slate-300 flex items-center gap-1">
                            <Droplets className="w-3 h-3 text-sky-400" />
                            Rain Prob: {item.precipProb}%
                          </p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="temp"
                  stroke="#0284c7"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#tempGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Horizontal mini bar for quick reference */}
          <div className="flex overflow-x-auto gap-3 pt-3 pb-1 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-800">
            {next24.map((item, i) => (
              <div
                key={i}
                className="flex flex-col items-center justify-between min-w-[64px] p-2 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-100 dark:border-slate-800 text-center shrink-0"
              >
                <span className="text-[11px] font-medium text-slate-400">{item.timeLabel}</span>
                <WeatherIcon name={item.iconName} className="w-6 h-6 my-1.5 text-sky-500" />
                <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{item.temp}°</span>
                {item.precipProb > 0 && (
                  <span className="text-[10px] text-sky-500 font-semibold flex items-center gap-0.5 mt-0.5">
                    <Droplets className="w-2.5 h-2.5" /> {item.precipProb}%
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Cards Grid View */
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
          {next24.slice(0, 12).map((item, i) => (
            <div
              key={i}
              className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-700/60 flex flex-col items-center text-center gap-1"
            >
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {item.timeLabel}
              </span>
              <WeatherIcon name={item.iconName} className="w-8 h-8 my-1 text-sky-500" />
              <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                {item.tempFormatted}
              </span>
              <span className="text-[10px] text-slate-400 truncate max-w-full">
                {item.label}
              </span>
              {item.precipProb > 0 && (
                <span className="text-[10px] text-sky-500 font-semibold flex items-center gap-0.5">
                  <Droplets className="w-3 h-3" /> {item.precipProb}%
                </span>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
