import { useState, useEffect } from 'react';
import { useWeather } from './hooks/useWeather';
import { SearchBar } from './components/SearchBar';
import { WeatherCard } from './components/WeatherCard';
import { Toggle } from './components/Toggle';
import { SearchHistory } from './components/SearchHistory';
import { FiLoader, FiAlertCircle } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

function App() {
  const { data, loading, error, getWeather } = useWeather();
  const [isFahrenheit, setIsFahrenheit] = useState(false);
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('weatherHistory');
    return saved ? JSON.parse(saved) : [];
  });

  const [bgClass, setBgClass] = useState('bg-gradient-to-br from-blue-500 to-cyan-500');

  useEffect(() => {
    getWeather('Delhi');
  }, [getWeather]);

  useEffect(() => {
    if (!data) return;
    const text = data.current.condition.text.toLowerCase();
    
    if (text.includes('sunny') || text.includes('clear')) {
      // Also handle night if needed, but this works for day nicely
      setBgClass('bg-gradient-to-br from-amber-400 to-orange-500'); 
    } else if (text.includes('cloud') || text.includes('overcast')) {
      setBgClass('bg-gradient-to-br from-slate-400 to-gray-500');
    } else if (text.includes('rain') || text.includes('drizzle') || text.includes('thunder')) {
      setBgClass('bg-gradient-to-br from-indigo-800 to-blue-900');
    } else if (text.includes('snow') || text.includes('ice') || text.includes('blizzard')) {
      setBgClass('bg-gradient-to-br from-blue-100 to-slate-300');
    } else if (text.includes('mist') || text.includes('fog')) {
      setBgClass('bg-gradient-to-br from-gray-300 to-gray-400');
    } else {
      setBgClass('bg-gradient-to-br from-blue-500 to-cyan-500');
    }
  }, [data]);

  const handleSearch = async (city) => {
    const result = await getWeather(city);
    if (result) {
      const cityName = result.location.name;
      const newHistory = [cityName, ...history.filter(h => h.toLowerCase() !== cityName.toLowerCase())].slice(0, 5);
      setHistory(newHistory);
      localStorage.setItem('weatherHistory', JSON.stringify(newHistory));
    }
  };

  const clearHistory = () => {
    setHistory([]);
    localStorage.removeItem('weatherHistory');
  };

  return (
    <div className={`min-h-screen ${bgClass} transition-colors duration-1000 flex flex-col items-center py-12 px-6 relative`}>
      <div className="absolute inset-0 bg-black/10 mix-blend-overlay pointer-events-none" />
      
      <div className="w-full max-w-sm flex flex-col items-center relative z-10">
        <div className="w-full flex justify-between items-center mb-6">
          <h1 className="text-white text-3xl font-bold tracking-tight shadow-sm">
            Weather<span className="font-light">App</span>
          </h1>
          <Toggle isFahrenheit={isFahrenheit} onToggle={() => setIsFahrenheit(!isFahrenheit)} />
        </div>
        
        <div className="w-full mb-8">
          <SearchBar onSearch={handleSearch} isLoading={loading} />
        </div>

        <AnimatePresence mode="wait">
          {loading && (
            <motion.div 
              key="loader"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center gap-3 text-white py-12 bg-white/10 backdrop-blur-md px-10 rounded-full"
            >
              <FiLoader className="animate-spin" size={24} />
              <span className="font-medium">Fetching skyline...</span>
            </motion.div>
          )}

          {error && !loading && (
             <motion.div 
               key="error"
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0, scale: 0.9 }}
               className="flex flex-col items-center gap-2 text-white bg-red-500/20 backdrop-blur-md border border-red-500/50 p-6 rounded-3xl w-full text-center"
             >
               <FiAlertCircle size={40} className="text-red-200" />
               <p className="font-medium text-red-100">{error}</p>
             </motion.div>
          )}

          {!loading && !error && data && (
            <motion.div key="card" className="w-full h-full flex justify-center">
              <WeatherCard data={data} isFahrenheit={isFahrenheit} />
            </motion.div>
          )}
        </AnimatePresence>

        <SearchHistory 
          history={history} 
          onSelect={handleSearch} 
          onClear={clearHistory}
        />
      </div>
    </div>
  );
}

export default App;
