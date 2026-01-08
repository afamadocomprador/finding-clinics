
import React from 'react';

const Header: React.FC = () => {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-background-dark/90 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors">
      <div className="max-w-md mx-auto px-4 py-3 flex justify-between items-center">
        <button className="group flex items-center gap-1.5 text-dkv-dark dark:text-white transition-opacity hover:opacity-70">
          <span className="material-symbols-outlined text-[22px] group-hover:-translate-x-1 transition-transform">arrow_back</span>
          <span className="text-sm font-bold tracking-wide">Refinar búsqueda</span>
        </button>
        <button className="w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-primary-dark dark:text-primary hover:bg-gray-200 transition-colors">
          <span className="material-symbols-outlined text-[20px]">tune</span>
        </button>
      </div>
    </div>
  );
};

export default Header;
