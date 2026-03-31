import { useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import { motion } from 'framer-motion';

export const SearchBar = ({ onSearch, isLoading }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
      setQuery('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full relative shadow-sm selection:bg-blue-200">
      <input
        type="text"
        placeholder="Search for a city..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        disabled={isLoading}
        className="w-full pl-5 pr-14 py-4 rounded-full border-none focus:outline-none focus:ring-4 focus:ring-white/40 bg-white/30 backdrop-blur-md text-white placeholder-white/80 transition-shadow disabled:opacity-70"
      />
      <button 
        type="submit" 
        disabled={isLoading || !query.trim()}
        className="absolute right-2 top-2 bottom-2 aspect-square rounded-full bg-white/20 hover:bg-white/40 flex items-center justify-center text-white transition-colors disabled:opacity-50 disabled:hover:bg-white/20"
      >
        <FiSearch size={20} />
      </button>
    </form>
  );
};
