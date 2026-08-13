import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { weatherService } from '../services/api';

const WeatherContext = createContext(null);

export function WeatherProvider({ activeFarm, children }) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchSingleSourceWeather = useCallback(async (farm) => {
    if (!farm) return;
    setLoading(true);
    setError(null);
    try {
      const data = await weatherService.getCurrentWeather(
        farm.latitude,
        farm.longitude,
        farm.location
      );
      setWeather(data);
      if (data.status === 'UNAVAILABLE') {
        setError(data.error_message || 'Live weather unavailable');
      }
    } catch (err) {
      console.error("Single Source Weather Fetch Error:", err);
      setError("Failed to connect to weather telemetry service");
      setWeather({
        status: 'UNAVAILABLE',
        source: 'Open-Meteo Telemetry API v1',
        timestamp: new Date().toISOString(),
        data_type: 'RETRIEVED',
        location: farm.location || 'Unknown Farm Location',
        latitude: farm.latitude || null,
        longitude: farm.longitude || null,
        temperature: null,
        feels_like: null,
        humidity: null,
        rainfall: null,
        rain_probability: null,
        wind_speed: null,
        wind_direction: null,
        cloud_cover: null,
        condition: 'Live weather unavailable',
        forecast: [],
        api_endpoint: 'https://api.open-meteo.com/v1/forecast',
        error_message: 'Network error reaching Open-Meteo telemetry API.'
      });
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  // Single fetch on activeFarm change
  useEffect(() => {
    if (activeFarm) {
      fetchSingleSourceWeather(activeFarm);
    }
  }, [activeFarm?.id, activeFarm?.location, activeFarm?.latitude, activeFarm?.longitude, fetchSingleSourceWeather]);

  const refreshWeather = async () => {
    setIsRefreshing(true);
    await fetchSingleSourceWeather(activeFarm);
  };

  return (
    <WeatherContext.Provider value={{ weather, loading, error, isRefreshing, refreshWeather }}>
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeather() {
  const ctx = useContext(WeatherContext);
  if (!ctx) {
    throw new Error("useWeather must be used within a WeatherProvider");
  }
  return ctx;
}
