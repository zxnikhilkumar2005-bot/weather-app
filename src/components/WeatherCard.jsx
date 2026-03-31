import { motion } from 'framer-motion';
import { FiDroplet, FiWind, FiMapPin } from 'react-icons/fi';

export const WeatherCard = ({ data, isFahrenheit }) => {
  if (!data) return null;

  const temperature = Math.round(isFahrenheit ? data.current.temp_f : data.current.temp_c);
  
  let iconUrl = data.current.condition.icon;
  if (iconUrl.startsWith('//')) {
    iconUrl = `https:${iconUrl}`;
  }
  
  const description = data.current.condition.text;
  const unit = isFahrenheit ? '°F' : '°C';

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      key={data.location.name}
      className="relative overflow-hidden w-full max-w-sm rounded-3xl bg-white/20 backdrop-blur-xl border border-white/30 shadow-2xl p-8 text-white mt-8"
    >
      <div className="flex flex-col items-center">
        <div className="flex items-center gap-2 mb-2 text-center">
          <FiMapPin className="text-white/80 shrink-0" />
          <h2 className="text-2xl font-bold tracking-tight">
            {data.location.name}, {data.location.country}
          </h2>
        </div>
        
        <p className="inline-block px-3 py-1 rounded-full bg-white/20 text-sm capitalize mb-4 font-medium backdrop-blur-md">
          {description}
        </p>
        
        <motion.div 
          animate={{ y: [0, -10, 0] }} 
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="relative w-32 h-32 filter drop-shadow-xl mb-4"
        >
          <img src={iconUrl} alt={description} className="w-full h-full object-contain scale-150" />
        </motion.div>
        
        <div className="text-7xl font-light tracking-tighter mb-8 flex items-start">
          {temperature}
          <span className="text-3xl font-normal text-white/70 ml-1 leading-normal">{unit}</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 pt-6 border-t border-white/20">
        <div className="flex items-center gap-3 bg-white/10 p-3 rounded-2xl">
          <div className="p-2 bg-white/20 rounded-full text-blue-100">
            <FiDroplet size={20} />
          </div>
          <div>
            <p className="text-xs text-white/60 mb-0.5">Humidity</p>
            <p className="font-semibold">{data.current.humidity}%</p>
          </div>
        </div>
        <div className="flex items-center gap-3 bg-white/10 p-3 rounded-2xl">
          <div className="p-2 bg-white/20 rounded-full text-gray-100">
            <FiWind size={20} />
          </div>
          <div>
            <p className="text-xs text-white/60 mb-0.5">Wind</p>
            <p className="font-semibold">
              {Math.round(data.current.wind_kph)} <span className="text-xs">km/h</span>
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
