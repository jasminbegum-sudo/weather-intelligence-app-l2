import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="space-y-6 animate-pulse max-w-7xl mx-auto">
      {/* Current Weather Hero Skeleton */}
      <div className="bg-slate-200/80 dark:bg-slate-800/80 rounded-3xl p-8 h-96 border border-slate-300/40 dark:border-slate-700/40 flex flex-col justify-between">
        <div className="flex justify-between items-center">
          <div className="h-8 bg-slate-300 dark:bg-slate-700 rounded-xl w-48" />
          <div className="h-6 bg-slate-300 dark:bg-slate-700 rounded-xl w-32" />
        </div>
        <div className="flex items-center gap-6 my-6">
          <div className="w-20 h-20 bg-slate-300 dark:bg-slate-700 rounded-3xl" />
          <div className="space-y-3">
            <div className="h-16 bg-slate-300 dark:bg-slate-700 rounded-2xl w-40" />
            <div className="h-4 bg-slate-300 dark:bg-slate-700 rounded-lg w-56" />
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="h-16 bg-slate-300/70 dark:bg-slate-700/70 rounded-2xl" />
          <div className="h-16 bg-slate-300/70 dark:bg-slate-700/70 rounded-2xl" />
          <div className="h-16 bg-slate-300/70 dark:bg-slate-700/70 rounded-2xl" />
          <div className="h-16 bg-slate-300/70 dark:bg-slate-700/70 rounded-2xl" />
        </div>
      </div>

      {/* Recommendations & Hourly Skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="h-32 bg-slate-200/80 dark:bg-slate-800/80 rounded-2xl" />
        <div className="h-32 bg-slate-200/80 dark:bg-slate-800/80 rounded-2xl" />
      </div>

      {/* 7-Day Outlook Skeleton */}
      <div className="bg-slate-200/80 dark:bg-slate-800/80 rounded-3xl p-6 h-80 space-y-3">
        <div className="h-6 bg-slate-300 dark:bg-slate-700 rounded-xl w-40 mb-4" />
        <div className="h-12 bg-slate-300/60 dark:bg-slate-700/60 rounded-2xl" />
        <div className="h-12 bg-slate-300/60 dark:bg-slate-700/60 rounded-2xl" />
        <div className="h-12 bg-slate-300/60 dark:bg-slate-700/60 rounded-2xl" />
        <div className="h-12 bg-slate-300/60 dark:bg-slate-700/60 rounded-2xl" />
      </div>
    </div>
  );
};
