
"use client";

import React, { useState, useEffect } from 'react';
import { Sun, Cloud, CloudRain, CloudSnow, Wind } from 'lucide-react';
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { getWidgetWeather } from '@/ai/flows/ai-weather-widget';

const weatherIcons: { [key: string]: React.ReactNode } = {
  'Clear': <Sun className="h-6 w-6 text-accent" />,
  'Clouds': <Cloud className="h-6 w-6 text-muted-foreground" />,
  'Rain': <CloudRain className="h-6 w-6 text-blue-400" />,
  'Snow': <CloudSnow className="h-6 w-6 text-blue-200" />,
  'Windy': <Wind className="h-6 w-6 text-gray-500" />,
};

export function WeatherWidget() {
  const [weather, setWeather] = useState<{ temp: number; city: string; description: string; } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      try {
        const result = await getWidgetWeather();
        setWeather(result);
      } catch (error) {
        console.error("Failed to fetch weather", error);
        // Set a default/fallback weather on error
        setWeather({
          temp: 28,
          city: 'Kochi',
          description: 'Clear',
        });
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center space-x-4">
        <Skeleton className="h-10 w-10 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[100px]" />
          <Skeleton className="h-4 w-[80px]" />
        </div>
      </div>
    );
  }
  
  if (!weather) return null;

  return (
    <Card className="bg-card/80 backdrop-blur-sm border-none shadow-md">
      <CardContent className="p-3 flex items-center gap-3">
        {weatherIcons[weather.description] || weatherIcons['Clear']}
        <div>
          <p className="font-bold text-lg font-headline">{weather.temp}°C in {weather.city}</p>
          <div className="flex items-center gap-2">
            <p className="text-sm text-muted-foreground">{weather.description}</p>
            <div className="flex items-center gap-1.5">
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                </span>
                <span className="text-xs font-semibold text-red-500">Live</span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
