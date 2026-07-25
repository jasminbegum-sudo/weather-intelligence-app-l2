import React from 'react';
import {
  Sun,
  SunMedium,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudRainWind,
  CloudSunRain,
  Snowflake,
  CloudLightning,
  CloudHail,
  Umbrella,
  Wind,
  Droplets,
  Eye,
  Thermometer,
  Compass,
  Gauge,
  Sunrise,
  Sunset,
  ArrowUp,
  ArrowDown,
  Car,
  Footprints,
  Shirt,
  Zap,
  Glasses,
  Bike,
  Utensils,
  Sparkles,
  MapPin,
  Search,
  Navigation,
  RefreshCw,
  AlertTriangle,
  Info,
  CheckCircle2,
  XCircle,
  HelpCircle,
  LucideProps,
} from 'lucide-react';

interface WeatherIconProps extends LucideProps {
  name: string;
}

export const WeatherIcon: React.FC<WeatherIconProps> = ({ name, ...props }) => {
  switch (name) {
    case 'Sun':
      return <Sun {...props} />;
    case 'SunMedium':
      return <SunMedium {...props} />;
    case 'CloudSun':
      return <CloudSun {...props} />;
    case 'Cloud':
      return <Cloud {...props} />;
    case 'CloudFog':
      return <CloudFog {...props} />;
    case 'CloudDrizzle':
      return <CloudDrizzle {...props} />;
    case 'CloudRain':
      return <CloudRain {...props} />;
    case 'CloudRainWind':
      return <CloudRainWind {...props} />;
    case 'CloudSunRain':
      return <CloudSunRain {...props} />;
    case 'Snowflake':
      return <Snowflake {...props} />;
    case 'CloudLightning':
      return <CloudLightning {...props} />;
    case 'CloudHail':
      return <CloudHail {...props} />;
    case 'Umbrella':
      return <Umbrella {...props} />;
    case 'Wind':
      return <Wind {...props} />;
    case 'Droplets':
      return <Droplets {...props} />;
    case 'Eye':
      return <Eye {...props} />;
    case 'Thermometer':
      return <Thermometer {...props} />;
    case 'Compass':
      return <Compass {...props} />;
    case 'Gauge':
      return <Gauge {...props} />;
    case 'Sunrise':
      return <Sunrise {...props} />;
    case 'Sunset':
      return <Sunset {...props} />;
    case 'ArrowUp':
      return <ArrowUp {...props} />;
    case 'ArrowDown':
      return <ArrowDown {...props} />;
    case 'Car':
      return <Car {...props} />;
    case 'Footprints':
      return <Footprints {...props} />;
    case 'Shirt':
      return <Shirt {...props} />;
    case 'Zap':
      return <Zap {...props} />;
    case 'Glasses':
      return <Glasses {...props} />;
    case 'Bike':
      return <Bike {...props} />;
    case 'Utensils':
      return <Utensils {...props} />;
    case 'Sparkles':
      return <Sparkles {...props} />;
    case 'MapPin':
      return <MapPin {...props} />;
    case 'Search':
      return <Search {...props} />;
    case 'Navigation':
      return <Navigation {...props} />;
    case 'RefreshCw':
      return <RefreshCw {...props} />;
    case 'AlertTriangle':
      return <AlertTriangle {...props} />;
    case 'Info':
      return <Info {...props} />;
    case 'CheckCircle2':
      return <CheckCircle2 {...props} />;
    case 'XCircle':
      return <XCircle {...props} />;
    default:
      return <HelpCircle {...props} />;
  }
};
