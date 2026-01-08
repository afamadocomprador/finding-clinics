
import React from 'react';
import { Clinic } from '../types';

interface ClinicCardProps {
  clinic: Clinic;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

const ClinicCard: React.FC<ClinicCardProps> = ({ clinic, isSelected, onSelect }) => {
  return (
    <article 
      onClick={() => onSelect(clinic.id)}
      className={`group py-5 px-5 -mx-5 cursor-pointer transition-all border-l-4 ${
        isSelected 
          ? 'bg-primary/5 dark:bg-primary/10 border-primary' 
          : 'bg-transparent border-transparent hover:bg-gray-50 dark:hover:bg-gray-800/50'
      }`}
    >
      <div className="flex justify-between items-start">
        <div className="w-full">
          <h3 className={`font-bold text-lg text-dkv-dark dark:text-white transition-colors ${isSelected ? 'text-primary-dark' : 'group-hover:text-primary'}`}>
            {clinic.name}
          </h3>
          <address className="mt-1 text-sm text-dkv-text dark:text-gray-400 not-italic leading-relaxed">
            {clinic.address}<br />
            {clinic.postalCode} {clinic.city}
          </address>
          <a 
            className="inline-flex mt-2 text-sm font-bold text-dkv-dark dark:text-white hover:text-primary transition-colors items-center gap-1"
            href={`tel:${clinic.phone.replace(/\s/g, '')}`}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="material-symbols-outlined text-[16px] text-gray-400">call</span> 
            {clinic.phone}
          </a>
        </div>
        
        {isSelected && (
          <div className="mt-1 w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center shrink-0 ml-4 shadow-sm shadow-primary/30">
            <span className="material-symbols-outlined text-[18px]">chevron_right</span>
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2 border-t border-gray-100 dark:border-gray-700/50 pt-3">
        <a 
          href={`tel:${clinic.phone.replace(/\s/g, '')}`}
          onClick={(e) => e.stopPropagation()}
          className={`flex-1 h-9 rounded-lg flex items-center justify-center gap-2 text-xs font-bold transition-colors ${
            isSelected 
              ? 'bg-primary hover:bg-primary-dark text-white shadow-sm shadow-primary/20' 
              : 'bg-white hover:bg-primary/10 border border-primary text-primary'
          }`}
        >
          <span className="material-symbols-outlined text-[18px]">call</span>
          Llamar
        </a>
        <button 
          className="flex-1 bg-gray-50 hover:bg-gray-100 dark:bg-gray-800 dark:hover:bg-gray-700 text-dkv-text dark:text-gray-300 h-9 rounded-lg flex items-center justify-center gap-2 text-xs font-bold transition-colors border border-gray-100 dark:border-gray-700"
        >
          <span className="material-symbols-outlined text-[18px]">map</span>
          Mapa
        </button>
        <button className="w-9 h-9 flex items-center justify-center text-gray-400 hover:text-dkv-gray transition-colors rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 border border-transparent hover:border-gray-200 dark:hover:border-gray-700">
          <span className="material-symbols-outlined text-[20px]">share</span>
        </button>
      </div>
    </article>
  );
};

export default ClinicCard;
