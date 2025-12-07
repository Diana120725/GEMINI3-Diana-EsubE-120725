import React from 'react';
import { KEY_STATS } from '../constants';
import { Activity } from 'lucide-react';

const HeroSection: React.FC = () => {
  return (
    <div 
        className="text-white pb-12 pt-8 px-4 sm:px-6 lg:px-8 rounded-b-[3rem] shadow-xl transition-colors duration-700"
        style={{ background: 'linear-gradient(to right, var(--theme-primary), var(--theme-secondary))' }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div className="flex items-center space-x-4 mb-6 md:mb-0">
                <div className="bg-white/10 p-3 rounded-full backdrop-blur-sm">
                   <Activity size={32} className="text-[var(--theme-accent)]" />
                </div>
                <div>
                    <h1 className="text-3xl md:text-5xl font-bold tracking-tight">TFDA MD</h1>
                    <h2 className="text-xl md:text-3xl font-light opacity-90">E-submission System</h2>
                </div>
            </div>
            <div className="px-6 py-2 rounded-full font-bold shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-300"
                 style={{ backgroundColor: 'var(--theme-accent)', color: 'var(--theme-primary)' }}
            >
                Smart • Energy-efficient • Convenient
            </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {KEY_STATS.map((stat, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-md rounded-2xl p-6 hover:bg-white/20 transition-colors duration-300 border border-white/10">
              <div className="text-5xl font-extrabold mb-2 drop-shadow-md" style={{ color: 'var(--theme-accent)' }}>
                {stat.value.toLocaleString()}
                {stat.suffix && <span className="text-3xl ml-1">{stat.suffix}</span>}
              </div>
              <div className="text-white/90 text-lg font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>

        <p className="mt-12 text-blue-50 text-center max-w-3xl mx-auto leading-relaxed opacity-90">
          TFDA launched its electronic submission system for medical device registration in January 2022. 
          This initiative significantly improves application processing efficiency and progressively enables 
          digital case review and management, achieving the goals of smart application and smart review.
        </p>
      </div>
    </div>
  );
};

export default HeroSection;