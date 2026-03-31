import { useState, useCallback } from 'react';
import { fetchWeatherByCity } from '../utils/api';

export const useWeather = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const getWeather = useCallback(async (city) => {
    if (!city || !city.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const weatherData = await fetchWeatherByCity(city.trim());
      setData(weatherData);
      return weatherData;
    } catch (err) {
      setError(err.message);
      setData(null);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  return { data, loading, error, getWeather };
};
