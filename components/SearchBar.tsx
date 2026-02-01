
import React from 'react';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  return (
    <div className="relative mb-6">
      <input
        type="text"
        placeholder="Digite para buscar no cardápio..."
        onChange={(e) => onSearch(e.target.value)}
        className="w-full bg-[#121212] border border-[#222] rounded-2xl py-4 pl-12 pr-4 text-sm focus:outline-none focus:border-[#00FF00]/50 transition-colors"
      />
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
        </svg>
      </div>
    </div>
  );
};

export default SearchBar;
