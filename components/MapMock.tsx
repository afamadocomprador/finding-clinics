
import React from 'react';
import { Clinic } from '../types';

interface MapMockProps {
  clinics: Clinic[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const MapMock: React.FC<MapMockProps> = ({ clinics, selectedId, onSelect }) => {
  return (
    <section className="relative w-full h-[45vh] shrink-0 bg-[#e5e7eb] dark:bg-[#1f2937] overflow-hidden group">
      {/* SVG Background Patterns */}
      <svg className="absolute inset-0 w-full h-full text-gray-300 dark:text-gray-700 opacity-60" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M 100 0 L 0 0 0 100" fill="none" stroke="currentColor" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <path d="M0 80 Q 150 150 400 80 T 800 180" fill="none" stroke="white" strokeWidth="8" className="dark:stroke-gray-600" />
        <path d="M120 0 L 140 450" fill="none" stroke="white" strokeWidth="6" className="dark:stroke-gray-600" />
        <path d="M320 0 L 280 450" fill="none" stroke="white" strokeWidth="6" className="dark:stroke-gray-600" />
      </svg>

      {/* Markers */}
      {clinics.map((clinic) => {
        const isActive = selectedId === clinic.id;
        return (
          <div
            key={clinic.id}
            onClick={() => onSelect(clinic.id)}
            style={{ top: `${clinic.lat}%`, left: `${clinic.lng}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer transition-all duration-300 ${
              isActive ? 'z-40 scale-125' : 'z-10 opacity-70 scale-90'
            }`}
          >
            {isActive && (
              <div className="bg-white dark:bg-gray-900 px-2 py-1 rounded shadow-md text-[10px] font-bold mb-1 whitespace-nowrap border border-gray-100 dark:border-gray-700 text-dkv-dark dark:text-white">
                {clinic.name}
              </div>
            )}
            <div className="relative">
              {isActive && (
                <div className="w-3 h-3 bg-primary rounded-full absolute top-[55%] left-1/2 -translate-x-1/2 -translate-y-1/2 animate-ping opacity-75"></div>
              )}
              <span 
                className={`material-symbols-outlined fill text-[36px] drop-shadow-md transition-colors ${
                  isActive ? 'text-primary' : 'text-dkv-dark dark:text-white'
                }`}
              >
                location_on
              </span>
            </div>
          </div>
        );
      })}

      {/* Static Markers for visual filler */}
      <div className="absolute top-[80%] left-[15%] z-0 opacity-40 scale-75">
        <span className="material-symbols-outlined fill text-dkv-dark dark:text-white text-[32px]">location_on</span>
      </div>
      <div className="absolute top-[40%] left-[85%] z-0 opacity-40 scale-75">
        <span className="material-symbols-outlined fill text-dkv-dark dark:text-white text-[32px]">location_on</span>
      </div>

      {/* Map Controls */}
      <div className="absolute bottom-10 right-4 flex flex-col gap-2 z-20">
        <button className="w-9 h-9 bg-white dark:bg-gray-800 rounded-lg shadow-md flex items-center justify-center text-dkv-dark dark:text-white active:bg-gray-100">
          <span className="material-symbols-outlined text-[20px]">my_location</span>
        </button>
        <div className="flex flex-col rounded-lg shadow-md overflow-hidden">
          <button className="w-9 h-9 bg-white dark:bg-gray-800 flex items-center justify-center text-dkv-dark dark:text-white border-b border-gray-100 dark:border-gray-700 active:bg-gray-100">
            <span className="material-symbols-outlined text-[20px]">add</span>
          </button>
          <button className="w-9 h-9 bg-white dark:bg-gray-800 flex items-center justify-center text-dkv-dark dark:text-white active:bg-gray-100">
            <span className="material-symbols-outlined text-[20px]">remove</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default MapMock;
