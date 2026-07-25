import {
  WeatherConditionInfo,
  RecommendationItem,
  OpenMeteoForecastResponse,
  TemperatureUnit,
} from '../types';

export const WMO_WEATHER_CODES: Record<number, WeatherConditionInfo> = {
  0: {
    code: 0,
    label: 'Clear Sky',
    description: 'Unobstructed sunshine and clear skies',
    iconName: 'Sun',
    category: 'clear',
  },
  1: {
    code: 1,
    label: 'Mainly Clear',
    description: 'Mostly sunny with scattered thin clouds',
    iconName: 'SunMedium',
    category: 'clear',
  },
  2: {
    code: 2,
    label: 'Partly Cloudy',
    description: 'Mix of sun and passing clouds',
    iconName: 'CloudSun',
    category: 'cloudy',
  },
  3: {
    code: 3,
    label: 'Overcast',
    description: 'Cloud cover dominating the sky',
    iconName: 'Cloud',
    category: 'cloudy',
  },
  45: {
    code: 45,
    label: 'Foggy',
    description: 'Reduced visibility due to fog',
    iconName: 'CloudFog',
    category: 'fog',
  },
  48: {
    code: 48,
    label: 'Depositing Rime Fog',
    description: 'Freezing fog depositing ice crystals',
    iconName: 'CloudFog',
    category: 'fog',
  },
  51: {
    code: 51,
    label: 'Light Drizzle',
    description: 'Very light fine mist falling',
    iconName: 'CloudDrizzle',
    category: 'drizzle',
  },
  53: {
    code: 53,
    label: 'Moderate Drizzle',
    description: 'Continuous steady drizzle',
    iconName: 'CloudDrizzle',
    category: 'drizzle',
  },
  55: {
    code: 55,
    label: 'Dense Drizzle',
    description: 'Heavy drizzle reducing visibility',
    iconName: 'CloudDrizzle',
    category: 'drizzle',
  },
  56: {
    code: 56,
    label: 'Light Freezing Drizzle',
    description: 'Supercooled drizzle freezing on contact',
    iconName: 'CloudSnow',
    category: 'snow',
  },
  57: {
    code: 57,
    label: 'Dense Freezing Drizzle',
    description: 'Heavy freezing drizzle causing icy ground',
    iconName: 'CloudSnow',
    category: 'snow',
  },
  61: {
    code: 61,
    label: 'Slight Rain',
    description: 'Gentle rainfall',
    iconName: 'CloudRain',
    category: 'rain',
  },
  63: {
    code: 63,
    label: 'Moderate Rain',
    description: 'Steady rainfall',
    iconName: 'CloudRain',
    category: 'rain',
  },
  65: {
    code: 65,
    label: 'Heavy Rain',
    description: 'Downpour rainfall',
    iconName: 'CloudRainWind',
    category: 'rain',
  },
  66: {
    code: 66,
    label: 'Light Freezing Rain',
    description: 'Rain freezing upon ground contact',
    iconName: 'CloudSnow',
    category: 'snow',
  },
  67: {
    code: 67,
    label: 'Heavy Freezing Rain',
    description: 'Heavy icy rain creating dangerous slick surfaces',
    iconName: 'CloudSnow',
    category: 'snow',
  },
  71: {
    code: 71,
    label: 'Slight Snow Fall',
    description: 'Light snow flurries',
    iconName: 'Snowflake',
    category: 'snow',
  },
  73: {
    code: 73,
    label: 'Moderate Snow Fall',
    description: 'Steady snow accumulation',
    iconName: 'Snowflake',
    category: 'snow',
  },
  75: {
    code: 75,
    label: 'Heavy Snow Fall',
    description: 'Dense snowfall and reduced visibility',
    iconName: 'Snowflake',
    category: 'snow',
  },
  77: {
    code: 77,
    label: 'Snow Grains',
    description: 'Very small white icy grains',
    iconName: 'Snowflake',
    category: 'snow',
  },
  80: {
    code: 80,
    label: 'Light Rain Showers',
    description: 'Brief localized rain showers',
    iconName: 'CloudSunRain',
    category: 'rain',
  },
  81: {
    code: 81,
    label: 'Moderate Rain Showers',
    description: 'Passing rain showers',
    iconName: 'CloudRain',
    category: 'rain',
  },
  82: {
    code: 82,
    label: 'Violent Rain Showers',
    description: 'Sudden intense rain bursts',
    iconName: 'CloudRainWind',
    category: 'rain',
  },
  85: {
    code: 85,
    label: 'Slight Snow Showers',
    description: 'Brief passing snow flurries',
    iconName: 'Snowflake',
    category: 'snow',
  },
  86: {
    code: 86,
    label: 'Heavy Snow Showers',
    description: 'Sudden heavy snow squalls',
    iconName: 'Snowflake',
    category: 'snow',
  },
  95: {
    code: 95,
    label: 'Thunderstorm',
    description: 'Lightning and thunder present',
    iconName: 'CloudLightning',
    category: 'thunderstorm',
  },
  96: {
    code: 96,
    label: 'Thunderstorm with Light Hail',
    description: 'Thunderstorm accompanied by small hail',
    iconName: 'CloudHail',
    category: 'thunderstorm',
  },
  99: {
    code: 99,
    label: 'Thunderstorm with Heavy Hail',
    description: 'Severe thunderstorm with large damaging hail',
    iconName: 'CloudHail',
    category: 'thunderstorm',
  },
};

export function getWeatherCondition(code: number): WeatherConditionInfo {
  return (
    WMO_WEATHER_CODES[code] || {
      code,
      label: 'Variable Weather',
      description: 'Mixed atmospheric conditions',
      iconName: 'Cloud',
      category: 'cloudy',
    }
  );
}

// Temperature Conversion Helpers
export function celsiusToFahrenheit(c: number): number {
  return (c * 9) / 5 + 32;
}

export function formatTemp(tempC: number, unit: TemperatureUnit): string {
  if (tempC === undefined || tempC === null || isNaN(tempC)) return '--°';
  const val = unit === 'fahrenheit' ? celsiusToFahrenheit(tempC) : tempC;
  return `${Math.round(val)}°${unit === 'fahrenheit' ? 'F' : 'C'}`;
}

export function formatTempNum(tempC: number, unit: TemperatureUnit): number {
  const val = unit === 'fahrenheit' ? celsiusToFahrenheit(tempC) : tempC;
  return Math.round(val);
}

export function formatWindSpeed(kmh: number, unit: TemperatureUnit): string {
  if (kmh === undefined || kmh === null || isNaN(kmh)) return '--';
  if (unit === 'fahrenheit') {
    // Convert km/h to mph
    const mph = Math.round(kmh * 0.621371);
    return `${mph} mph`;
  }
  return `${Math.round(kmh)} km/h`;
}

export function getWindDirectionLabel(degrees: number): string {
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index] || 'N';
}

export function formatIsoTime(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
  } catch {
    return isoString;
  }
}

export function formatIsoHour(isoString: string): string {
  try {
    const date = new Date(isoString);
    return date.toLocaleTimeString([], { hour: 'numeric', hour12: true });
  } catch {
    return isoString;
  }
}

export function formatIsoDateDay(isoString: string, index: number): string {
  if (index === 0) return 'Today';
  try {
    const date = new Date(isoString + 'T00:00:00');
    return date.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' });
  } catch {
    return isoString;
  }
}

export function formatIsoDayName(isoString: string, index: number): string {
  if (index === 0) return 'Today';
  try {
    const date = new Date(isoString + 'T00:00:00');
    return date.toLocaleDateString([], { weekday: 'short' });
  } catch {
    return isoString;
  }
}

export function getWeatherThemeGradients(weatherCode: number, isDay: boolean = true) {
  const cond = getWeatherCondition(weatherCode);

  if (!isDay) {
    return {
      background: 'from-slate-900 via-indigo-950 to-slate-900',
      heroBg: 'bg-gradient-to-br from-indigo-900/80 via-slate-900/90 to-slate-950/90',
      badgeBg: 'bg-indigo-500/20 text-indigo-200 border-indigo-500/30',
      accentColor: '#818cf8',
      cardBorder: 'border-indigo-800/40',
    };
  }

  switch (cond.category) {
    case 'clear':
      return {
        background: 'from-amber-500/10 via-sky-50 to-blue-50',
        heroBg: 'bg-gradient-to-br from-amber-500/15 via-sky-400/15 to-blue-500/10 dark:from-amber-900/30 dark:via-sky-950/40 dark:to-slate-900/50',
        badgeBg: 'bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/30 dark:text-amber-200 dark:border-amber-700/50',
        accentColor: '#f59e0b',
        cardBorder: 'border-amber-200/60 dark:border-amber-800/30',
      };
    case 'rain':
    case 'drizzle':
      return {
        background: 'from-sky-500/10 via-blue-50 to-slate-100',
        heroBg: 'bg-gradient-to-br from-blue-500/15 via-sky-500/15 to-slate-600/10 dark:from-blue-950/50 dark:via-sky-950/40 dark:to-slate-900/50',
        badgeBg: 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-900/30 dark:text-blue-200 dark:border-blue-700/50',
        accentColor: '#3b82f6',
        cardBorder: 'border-blue-200/60 dark:border-blue-800/30',
      };
    case 'snow':
      return {
        background: 'from-cyan-500/10 via-slate-50 to-indigo-50',
        heroBg: 'bg-gradient-to-br from-cyan-500/15 via-indigo-400/10 to-slate-500/10 dark:from-cyan-950/40 dark:via-indigo-950/40 dark:to-slate-900/50',
        badgeBg: 'bg-cyan-100 text-cyan-800 border-cyan-300 dark:bg-cyan-900/30 dark:text-cyan-200 dark:border-cyan-700/50',
        accentColor: '#06b6d4',
        cardBorder: 'border-cyan-200/60 dark:border-cyan-800/30',
      };
    case 'thunderstorm':
      return {
        background: 'from-purple-500/10 via-slate-100 to-amber-500/10',
        heroBg: 'bg-gradient-to-br from-purple-900/20 via-slate-900/30 to-amber-900/20 dark:from-purple-950/60 dark:via-slate-950/60 dark:to-indigo-950/50',
        badgeBg: 'bg-purple-100 text-purple-800 border-purple-300 dark:bg-purple-900/40 dark:text-purple-200 dark:border-purple-700/50',
        accentColor: '#a855f7',
        cardBorder: 'border-purple-200/60 dark:border-purple-800/40',
      };
    case 'fog':
      return {
        background: 'from-slate-200/50 via-slate-50 to-gray-100',
        heroBg: 'bg-gradient-to-br from-slate-400/15 via-gray-400/15 to-slate-500/10 dark:from-slate-800/40 dark:via-slate-900/40 dark:to-gray-950/50',
        badgeBg: 'bg-slate-200 text-slate-800 border-slate-300 dark:bg-slate-800/50 dark:text-slate-200 dark:border-slate-700',
        accentColor: '#64748b',
        cardBorder: 'border-slate-300/60 dark:border-slate-700/50',
      };
    case 'cloudy':
    default:
      return {
        background: 'from-sky-500/5 via-slate-50 to-blue-50/30',
        heroBg: 'bg-gradient-to-br from-sky-400/10 via-slate-400/10 to-blue-400/10 dark:from-sky-950/30 dark:via-slate-900/40 dark:to-slate-950/50',
        badgeBg: 'bg-sky-100 text-sky-800 border-sky-300 dark:bg-sky-900/30 dark:text-sky-200 dark:border-sky-700/50',
        accentColor: '#0284c7',
        cardBorder: 'border-sky-200/60 dark:border-sky-800/30',
      };
  }
}

// Recommendation Engine based on weather codes, daily forecast, UV index, wind speed & temperature
export function generateActionableRecommendations(
  data: OpenMeteoForecastResponse
): RecommendationItem[] {
  const current = data.current;
  const daily = data.daily;
  const recommendations: RecommendationItem[] = [];

  const temp = current.temperature_2m;
  const code = current.weather_code;
  const wind = current.wind_speed_10m;
  const uv = current.uv_index ?? (daily.uv_index_max ? daily.uv_index_max[0] : 0);
  const maxRainProb = daily.precipitation_probability_max ? daily.precipitation_probability_max[0] : 0;
  const rainToday = (daily.precipitation_sum ? daily.precipitation_sum[0] : 0) > 0.5 || maxRainProb > 40;

  // 1. Rain / Drizzle / Storm Recommendations
  const cond = getWeatherCondition(code);
  if (['rain', 'drizzle', 'thunderstorm'].includes(cond.category) || rainToday) {
    recommendations.push({
      id: 'rain-umbrella',
      category: 'clothing',
      title: 'Pack an Umbrella & Rain Shell',
      description: `Rain is expected today (${maxRainProb > 0 ? maxRainProb + '% chance' : 'precipitation forecast'}). Keep a compact umbrella in your bag and wear waterproof footwear.`,
      iconName: 'Umbrella',
      type: 'warning',
    });
  }

  // 2. Thunderstorm warning
  if (cond.category === 'thunderstorm') {
    recommendations.push({
      id: 'storm-safety',
      category: 'travel',
      title: 'Lightning & Thunder Alert',
      description: 'Thunderstorms are active in your area. Avoid open fields, metal structures, and stay indoors during heavy thunder bursts.',
      iconName: 'Zap',
      type: 'alert',
    });
  }

  // 3. Sun protection (UV)
  if (uv >= 6) {
    recommendations.push({
      id: 'sun-protection',
      category: 'health',
      title: 'High UV Radiation (Level ' + Math.round(uv) + ')',
      description: 'Sunburn risk is high. Apply SPF 30+ broad-spectrum sunscreen, wear UV-blocking sunglasses, and seek shade between 11 AM and 3 PM.',
      iconName: 'Sun',
      type: 'warning',
    });
  } else if (cond.category === 'clear' && uv >= 3) {
    recommendations.push({
      id: 'clear-sun',
      category: 'outdoors',
      title: 'Clear Skies & Bright Sunshine',
      description: 'Great solar visibility today. Wear sunglasses and lightweight sun-protective apparel if outdoors for extended periods.',
      iconName: 'Glasses',
      type: 'success',
    });
  }

  // 4. Cold / Snow / Freezing attire
  if (temp < 0) {
    recommendations.push({
      id: 'subzero-gear',
      category: 'clothing',
      title: 'Heavy Winter Insulation Required',
      description: 'Sub-zero temperatures! Dress in thermal base layers, a down parka, insulated gloves, a beanie, and thermal socks.',
      iconName: 'Shirt',
      type: 'alert',
    });
  } else if (temp >= 0 && temp < 10) {
    recommendations.push({
      id: 'chilly-coat',
      category: 'clothing',
      title: 'Layer Up: Cold Air Ahead',
      description: 'Cool weather outdoors. Wear a heavy wool coat or insulated jacket with a scarf.',
      iconName: 'Shirt',
      type: 'info',
    });
  } else if (temp >= 10 && temp < 18) {
    recommendations.push({
      id: 'mild-jacket',
      category: 'clothing',
      title: 'Light Outerwear Recommended',
      description: 'Crisp mild air. A denim jacket, cardigan, or fleece coat is ideal for comfortable outdoor movement.',
      iconName: 'Shirt',
      type: 'info',
    });
  } else if (temp >= 28) {
    recommendations.push({
      id: 'hot-weather',
      category: 'health',
      title: 'Heat Caution & Hydration',
      description: 'Warm conditions! Carry a reusable water bottle, wear breathable cotton/linen, and stay hydrated throughout the day.',
      iconName: 'Droplets',
      type: 'warning',
    });
  }

  // 5. Wind
  if (wind >= 25) {
    recommendations.push({
      id: 'windy-caution',
      category: 'outdoors',
      title: `Strong Winds (${Math.round(wind)} km/h)`,
      description: 'Windy conditions ahead! Hold onto hats, secure outdoor patio furniture, and take extra care when cycling or high-profile driving.',
      iconName: 'Wind',
      type: 'info',
    });
  }

  // 6. Fog / Low visibility
  if (cond.category === 'fog') {
    recommendations.push({
      id: 'fog-driving',
      category: 'travel',
      title: 'Low Visibility Driving Notice',
      description: 'Foggy conditions present. Use low-beam headlights, maintain safe braking distances, and allow extra commute time.',
      iconName: 'Car',
      type: 'warning',
    });
  }

  // 7. Outdoor Activity Green Light
  if (cond.category === 'clear' || (cond.category === 'cloudy' && !rainToday && wind < 25 && temp >= 12 && temp <= 27)) {
    recommendations.push({
      id: 'outdoor-workout',
      category: 'outdoors',
      title: 'Ideal for Outdoor Activities',
      description: 'Favorable atmosphere! Perfect conditions for running, outdoor cycling, park strolls, or outdoor dining.',
      iconName: 'Footprints',
      type: 'success',
    });
  }

  return recommendations;
}

// Activity Suitability Score calculation (0 to 100)
export interface ActivityScore {
  name: string;
  score: number;
  label: 'Excellent' | 'Good' | 'Moderate' | 'Poor';
  icon: string;
  reason: string;
}

export function calculateActivityScores(data: OpenMeteoForecastResponse): ActivityScore[] {
  const current = data.current;
  const temp = current.temperature_2m;
  const wind = current.wind_speed_10m;
  const code = current.weather_code;
  const isRain = [51, 53, 55, 61, 63, 65, 80, 81, 82, 95, 96, 99].includes(code);
  const isSnow = [56, 57, 66, 67, 71, 73, 75, 77, 85, 86].includes(code);

  // 1. Running / Jogging
  let runScore = 90;
  if (isRain) runScore -= 40;
  if (isSnow) runScore -= 50;
  if (temp > 28) runScore -= 30;
  if (temp < 0) runScore -= 30;
  if (wind > 30) runScore -= 20;
  runScore = Math.max(10, Math.min(100, runScore));

  // 2. Outdoor Cycling
  let cycleScore = 95;
  if (isRain) cycleScore -= 50;
  if (isSnow) cycleScore -= 60;
  if (wind > 20) cycleScore -= (wind - 20) * 2;
  if (temp < 5 || temp > 32) cycleScore -= 25;
  cycleScore = Math.max(10, Math.min(100, cycleScore));

  // 3. Stargazing (Needs clear night)
  let starScore = 80;
  if (!current.is_day) {
    if (code === 0) starScore = 95;
    else if (code === 1 || code === 2) starScore = 70;
    else starScore = 20;
  } else {
    starScore = 10;
  }

  // 4. Patio / Outdoor Dining
  let diningScore = 85;
  if (isRain || isSnow) diningScore -= 70;
  if (temp < 15 || temp > 30) diningScore -= 35;
  if (wind > 20) diningScore -= 30;
  diningScore = Math.max(10, Math.min(100, diningScore));

  const getLabel = (score: number): 'Excellent' | 'Good' | 'Moderate' | 'Poor' => {
    if (score >= 80) return 'Excellent';
    if (score >= 60) return 'Good';
    if (score >= 40) return 'Moderate';
    return 'Poor';
  };

  return [
    {
      name: 'Running & Cardio',
      score: runScore,
      label: getLabel(runScore),
      icon: 'Footprints',
      reason: isRain ? 'Slippery trails' : temp > 28 ? 'Warm heat factor' : 'Good climate balance',
    },
    {
      name: 'Outdoor Cycling',
      score: cycleScore,
      label: getLabel(cycleScore),
      icon: 'Bike',
      reason: wind > 25 ? 'Strong gusts' : isRain ? 'Wet pavement' : 'Comfortable wind speed',
    },
    {
      name: 'Patio & Outdoor Dining',
      score: diningScore,
      label: getLabel(diningScore),
      icon: 'Utensils',
      reason: isRain ? 'Rain interference' : temp < 15 ? 'Cool breeze' : 'Pleasant ambient air',
    },
    {
      name: 'Night Stargazing',
      score: starScore,
      label: getLabel(starScore),
      icon: 'Sparkles',
      reason: current.is_day ? 'Daytime sunshine' : code === 0 ? 'Crystal clear night' : 'Cloud cover',
    },
  ];
}
