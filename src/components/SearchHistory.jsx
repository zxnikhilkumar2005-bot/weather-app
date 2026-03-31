import { motion } from 'framer-motion';
import { FiClock, FiX } from 'react-icons/fi';

export const SearchHistory = ({ history, onSelect, onClear }) => {
  if (history.length === 0) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-8 bg-white/20 backdrop-blur-xl rounded-3xl p-6 border border-white/30 text-white w-full max-w-sm"
    >
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-medium flex items-center gap-2">
          <FiClock /> Recent Searches
        </h3>
        <button 
          onClick={onClear}
          className="text-white/60 hover:text-white transition-colors text-sm"
        >
          Clear
        </button>
      </div>
      <ul className="flex flex-wrap gap-2">
        {history.map((city, idx) => (
          <li key={`${city}-${idx}`}>
            <button
              onClick={() => onSelect(city)}
              className="px-3 py-1.5 bg-white/10 hover:bg-white/30 border border-white/20 rounded-full text-sm transition-colors text-white whitespace-nowrap"
            >
              {city}
            </button>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};
