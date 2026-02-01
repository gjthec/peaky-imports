
import React from 'react';

interface HeaderProps {
  onOpenMenu: () => void;
  isStoreClosed: boolean;
  onLogoClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenMenu, isStoreClosed, onLogoClick }) => {
  return (
    <header className="fixed top-0 left-0 right-0 h-20 bg-[#0B0B0B] border-b border-[#222] z-50 px-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <img 
          src="https://i.ibb.co/LzTds9n4/image-3.png" 
          alt="Peaky Imports" 
          className="h-9 w-auto cursor-pointer object-contain transition-transform active:scale-95"
          onClick={onLogoClick}
        />
        {isStoreClosed && (
          <span className="bg-red-600 text-[10px] px-2 py-0.5 rounded uppercase font-bold text-white tracking-wider">
            Fechado
          </span>
        )}
      </div>

      <button 
        onClick={onOpenMenu}
        className="w-12 h-12 flex items-center justify-center text-white focus:outline-none"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      </button>
    </header>
  );
};

export default Header;
