import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { X, Menu, Loader2, ChevronLeft, ChevronRight } from 'lucide-react';

const Sidebar: React.FC = () => {
  const { currentTheme, setTheme, themes } = useTheme();
  const [isOpen, setIsOpen] = useState(true);
  const [isSpinning, setIsSpinning] = useState(false);

  const spinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    
    // Simulate spinning effect
    let spins = 0;
    const maxSpins = 20;
    const interval = setInterval(() => {
      const randomIndex = Math.floor(Math.random() * themes.length);
      setTheme(themes[randomIndex].name);
      spins++;
      if (spins >= maxSpins) {
        clearInterval(interval);
        setIsSpinning(false);
      }
    }, 100);
  };

  return (
    <>
        {/* Toggle Button */}
        <button
            onClick={() => setIsOpen(!isOpen)}
            className="fixed top-4 left-4 z-50 p-2 rounded-full shadow-lg text-white transition-all duration-300"
            style={{ backgroundColor: currentTheme.secondary }}
        >
            {isOpen ? <ChevronLeft size={24} /> : <ChevronRight size={24} />}
        </button>

        {/* Sidebar Panel */}
        <div 
            className={`fixed top-0 left-0 h-full w-80 bg-white shadow-2xl z-40 transform transition-transform duration-300 ease-in-out overflow-y-auto ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
        >
            <div className="p-6 pt-16">
                <h2 className="text-2xl font-bold mb-6 text-slate-800">Theme Selector</h2>
                
                {/* Lucky Wheel Section */}
                <div className="mb-8 p-6 rounded-2xl border-2 border-dashed border-slate-200 text-center bg-slate-50">
                    <h3 className="font-bold text-slate-700 mb-4">Luck Wheel</h3>
                    <div className="relative w-24 h-24 mx-auto mb-4 rounded-full flex items-center justify-center border-4 transition-colors duration-200"
                         style={{ borderColor: currentTheme.primary, backgroundColor: currentTheme.light }}
                    >
                         {isSpinning ? (
                             <Loader2 className="animate-spin text-slate-400" size={40} />
                         ) : (
                             <span className="text-3xl">🌸</span>
                         )}
                    </div>
                    <button
                        onClick={spinWheel}
                        disabled={isSpinning}
                        className="w-full py-2 rounded-lg font-bold text-white shadow-md transform hover:scale-105 transition-all"
                        style={{ backgroundColor: currentTheme.secondary }}
                    >
                        {isSpinning ? 'Spinning...' : 'Spin for Style!'}
                    </button>
                    <p className="text-xs text-slate-500 mt-2">Current: {currentTheme.name}</p>
                </div>

                {/* Theme Grid */}
                <h3 className="font-bold text-slate-700 mb-4">Choose Flower Style</h3>
                <div className="grid grid-cols-2 gap-3">
                    {themes.map((theme) => (
                        <button
                            key={theme.name}
                            onClick={() => setTheme(theme.name)}
                            className={`p-3 rounded-xl text-xs font-semibold text-left transition-all border-2 flex flex-col justify-between h-20 ${currentTheme.name === theme.name ? 'ring-2 ring-offset-2' : 'hover:bg-slate-50 border-transparent bg-slate-100'}`}
                            style={{ 
                                borderColor: currentTheme.name === theme.name ? theme.primary : 'transparent',
                            }}
                        >
                            <span>{theme.name}</span>
                            <div className="flex gap-1 mt-2">
                                <div className="w-4 h-4 rounded-full" style={{ background: theme.primary }}></div>
                                <div className="w-4 h-4 rounded-full" style={{ background: theme.secondary }}></div>
                                <div className="w-4 h-4 rounded-full" style={{ background: theme.accent }}></div>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    </>
  );
};

export default Sidebar;