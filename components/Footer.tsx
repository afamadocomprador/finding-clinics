
import React from 'react';

const Footer: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-background-dark border-t border-gray-100 dark:border-gray-800 shadow-[0_-4px_20px_rgba(0,0,0,0.1)] z-50">
      <div className="max-w-md mx-auto flex items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase font-bold text-dkv-text dark:text-gray-400 tracking-wider">Oferta Online</span>
          <span className="text-base font-extrabold text-dkv-dark dark:text-white">Desde 12€<span className="text-xs font-normal text-dkv-text dark:text-gray-500 ml-0.5">/mes</span></span>
        </div>
        <button className="bg-primary hover:bg-primary-dark text-white font-bold rounded-lg px-5 py-3 text-sm shadow-md shadow-primary/20 transition-all active:scale-95 flex items-center gap-2 group">
          Contratar
          <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
        </button>
      </div>
    </div>
  );
};

export default Footer;
