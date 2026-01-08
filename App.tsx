
import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import MapMock from './components/MapMock';
import ClinicCard from './components/ClinicCard';
import Footer from './components/Footer';
import { CLINICS } from './constants';

const App: React.FC = () => {
  const [selectedClinicId, setSelectedClinicId] = useState<string | null>('4');
  const listRef = useRef<HTMLDivElement>(null);

  const handleClinicSelect = (id: string) => {
    setSelectedClinicId(id);
    // Smooth scroll to card would go here if needed
  };

  useEffect(() => {
    // Scroll selected card into view if needed
    if (selectedClinicId && listRef.current) {
      // Basic visibility check or scroll logic
    }
  }, [selectedClinicId]);

  return (
    <div className="h-screen flex flex-col antialiased text-dkv-text dark:text-white">
      <Header />
      
      <main className="flex-1 flex flex-col w-full max-w-md mx-auto pt-[52px]">
        {/* Map Section */}
        <MapMock 
          clinics={CLINICS} 
          selectedId={selectedClinicId} 
          onSelect={handleClinicSelect} 
        />

        {/* List Section (Bottom Sheet Style) */}
        <section className="flex-1 bg-white dark:bg-background-dark relative -mt-6 rounded-t-3xl shadow-sheet z-20 flex flex-col overflow-hidden w-full max-w-md mx-auto">
          {/* Drag Handle */}
          <div className="w-full flex justify-center pt-3 pb-1 shrink-0 cursor-grab active:cursor-grabbing">
            <div className="w-12 h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
          </div>

          <div className="flex-1 overflow-y-auto px-5 pb-32 scroll-smooth" id="clinics-list" ref={listRef}>
            {/* List Header */}
            <header className="sticky top-0 z-30 -mx-5 px-5 py-3 mb-2 bg-gray-50/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 transition-colors">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold text-dkv-dark dark:text-white uppercase tracking-wider">
                  Clínicas DKV en Madrid
                </h2>
                <span className="text-[10px] font-semibold text-dkv-text dark:text-gray-400 bg-white dark:bg-gray-800 px-2 py-1 rounded-md shadow-sm border border-gray-100 dark:border-gray-700">
                  {CLINICS.length} Resultados
                </span>
              </div>
            </header>

            {/* List Content */}
            <div className="flex flex-col space-y-0 divide-y divide-gray-100 dark:divide-gray-800">
              {CLINICS.map((clinic) => (
                <ClinicCard 
                  key={clinic.id} 
                  clinic={clinic} 
                  isSelected={selectedClinicId === clinic.id}
                  onSelect={handleClinicSelect}
                />
              ))}
            </div>

            {/* End Indicator */}
            <div className="text-center pt-8 pb-4 opacity-50">
              <p className="text-xs text-dkv-text dark:text-gray-400">Has llegado al final de los resultados.</p>
            </div>
          </div>

          {/* Scroll Fade Overlay */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 z-30 h-24 bg-gradient-to-t from-white via-white/80 to-transparent dark:from-background-dark dark:via-background-dark/80 mb-[80px]"></div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;
