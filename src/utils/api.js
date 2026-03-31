const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY; 
const BASE_URL = 'https://api.weatherapi.com/v1';

export const fetchWeatherByCity = async (city) => {
  if (!API_KEY || API_KEY === 'your_api_key_here') {
    throw new Error('API Key is missing or invalid. Please check your .env file.');
  }
  
  const res = await fetch(`${BASE_URL}/current.json?key=${API_KEY}&q=${city}&aqi=no`);
  
  if (!res.ok) {
    if (res.status === 400) {
      throw new Error('City not found. Please try another search.');
    }
    if (res.status === 401 || res.status === 403) {
      throw new Error('Invalid API Key provided.');
    }
    
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData?.error?.message || 'Failed to fetch weather data. Please try again later.');
  }

  const data = await res.json();
  return data;
};
