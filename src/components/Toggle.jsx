import { motion } from 'framer-motion';

export const Toggle = ({ isFahrenheit, onToggle }) => {
  return (
    <div className="flex items-center gap-2 bg-white/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/30 self-end md:self-auto mb-4 md:mb-0">
      <span className={`text-sm font-medium ${!isFahrenheit ? 'text-white' : 'text-white/60'}`}>°C</span>
      <button
        onClick={onToggle}
        className="w-12 h-6 bg-white/30 rounded-full relative flex items-center p-1 cursor-pointer hover:bg-white/40 transition-colors"
      >
        <motion.div
          animate={{ x: isFahrenheit ? 24 : 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="w-4 h-4 rounded-full bg-white shadow-sm"
        />
      </button>
      <span className={`text-sm font-medium ${isFahrenheit ? 'text-white' : 'text-white/60'}`}>°F</span>
    </div>
  );
};
