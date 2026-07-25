import React from 'react';
import {
  OpenMeteoForecastResponse,
  TemperatureUnit,
} from '../types';
import {
  generateActionableRecommendations,
  calculateActivityScores,
} from '../utils/weatherUtils';
import { WeatherIcon } from './WeatherIcon';
import {
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  Info,
  Zap,
  TrendingUp,
} from 'lucide-react';

interface RecommendationsProps {
  data: OpenMeteoForecastResponse;
  unit: TemperatureUnit;
}

export const Recommendations: React.FC<RecommendationsProps> = ({
  data,
}) => {
  const recommendations = generateActionableRecommendations(data);
  const activityScores = calculateActivityScores(data);

  const getAlertStyle = (type: string) => {
    switch (type) {
      case 'alert':
        return 'bg-rose-500/10 text-rose-800 dark:text-rose-200 border-rose-500/30';
      case 'warning':
        return 'bg-amber-500/10 text-amber-800 dark:text-amber-200 border-amber-500/30';
      case 'success':
        return 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-200 border-emerald-500/30';
      case 'info':
      default:
        return 'bg-sky-500/10 text-sky-800 dark:text-sky-200 border-sky-500/30';
    }
  };

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'alert':
        return <Zap className="w-5 h-5 text-rose-500 shrink-0" />;
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />;
      case 'success':
        return <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />;
      case 'info':
      default:
        return <Info className="w-5 h-5 text-sky-500 shrink-0" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Title Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
            <Lightbulb className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
              Actionable Intelligence & Planning
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Smart recommendations based on Open-Meteo weather codes & metrics
            </p>
          </div>
        </div>
      </div>

      {/* Grid of Actionable Advice Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations.map((item) => (
          <div
            key={item.id}
            className={`p-4 rounded-2xl border flex items-start gap-3.5 transition-all hover:shadow-md ${getAlertStyle(
              item.type
            )}`}
          >
            <div className="mt-0.5">{getAlertIcon(item.type)}</div>
            <div className="flex-1">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-bold text-sm text-slate-900 dark:text-slate-100">
                  {item.title}
                </h4>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-white/60 dark:bg-slate-800/60 text-slate-600 dark:text-slate-300">
                  {item.category}
                </span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Outdoor Activity Suitability Index */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-sky-500" />
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Outdoor Activity Index
            </h4>
          </div>
          <span className="text-xs text-slate-400">
            Current Weather Suitability
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {activityScores.map((act) => (
            <div
              key={act.name}
              className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/50 dark:border-slate-700/50 flex flex-col justify-between gap-2"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <WeatherIcon name={act.icon} className="w-4 h-4 text-sky-500" />
                  <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {act.name}
                  </span>
                </div>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    act.label === 'Excellent'
                      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                      : act.label === 'Good'
                      ? 'bg-sky-500/15 text-sky-600 dark:text-sky-400'
                      : act.label === 'Moderate'
                      ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                      : 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                  }`}
                >
                  {act.label}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-200 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                <div
                  className={`h-full transition-all duration-500 rounded-full ${
                    act.score >= 80
                      ? 'bg-emerald-500'
                      : act.score >= 60
                      ? 'bg-sky-500'
                      : act.score >= 40
                      ? 'bg-amber-500'
                      : 'bg-rose-500'
                  }`}
                  style={{ width: `${act.score}%` }}
                />
              </div>

              <span className="text-[11px] text-slate-400 dark:text-slate-400 truncate">
                {act.reason}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
