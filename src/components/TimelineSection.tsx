import React from 'react';
import { TIMELINE_EVENTS } from '../constants';

const TimelineSection: React.FC = () => {
  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 
            className="text-2xl font-bold text-slate-800 mb-10 border-l-4 pl-4"
            style={{ borderColor: 'var(--theme-secondary)' }}
        >
            Development Milestones
        </h3>
        
        <div className="relative">
          {/* Mobile View: Vertical Timeline */}
          <div 
            className="md:hidden border-l-2 ml-4 space-y-8 pb-8"
            style={{ borderColor: 'var(--theme-light)' }}
          >
            {TIMELINE_EVENTS.map((event, index) => (
              <div key={index} className="relative pl-8">
                <div 
                    className="absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2"
                    style={{ 
                        backgroundColor: event.completed ? 'var(--theme-accent)' : '#fff',
                        borderColor: event.completed ? 'var(--theme-accent)' : '#cbd5e1'
                    }}
                ></div>
                <div className="mb-1 text-sm font-bold" style={{ color: 'var(--theme-primary)' }}>{event.year}</div>
                <h4 className="text-lg font-bold text-slate-800">{event.title}</h4>
                <p className="text-slate-600 text-sm mt-1">{event.description}</p>
              </div>
            ))}
          </div>

          {/* Desktop View: Horizontal Timeline */}
          <div className="hidden md:block relative pt-12 pb-24">
            {/* The Line */}
            <div className="absolute top-[4.5rem] left-0 w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div 
                    className="h-full w-3/4"
                    style={{ background: 'linear-gradient(to right, var(--theme-primary), var(--theme-secondary))' }}
                ></div>
            </div>

            <div className="grid grid-cols-4 gap-4">
              {TIMELINE_EVENTS.map((event, index) => (
                <div key={index} className="relative flex flex-col items-center text-center group">
                  {/* Dot */}
                  <div 
                    className={`w-8 h-8 rounded-full border-4 z-10 mb-4 transition-all duration-300 ${event.completed ? 'scale-110' : ''}`}
                    style={{ 
                        backgroundColor: event.completed ? 'var(--theme-accent)' : '#fff',
                        borderColor: event.completed ? 'var(--theme-light)' : '#cbd5e1'
                    }}
                  ></div>
                  
                  {/* Content */}
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow duration-300 w-full min-h-[140px]">
                    <span 
                        className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-2"
                        style={{ backgroundColor: 'var(--theme-light)', color: 'var(--theme-primary)' }}
                    >
                        {event.year}
                    </span>
                    <h4 className="font-bold text-slate-800 mb-2">{event.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TimelineSection;