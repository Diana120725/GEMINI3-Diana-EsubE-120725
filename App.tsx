import React from 'react';
import HeroSection from './components/HeroSection';
import TimelineSection from './components/TimelineSection';
import StatsSection from './components/StatsSection';
import ProcessSection from './components/ProcessSection';
import FutureSection from './components/FutureSection';
import Sidebar from './components/Sidebar';
import { ThemeProvider } from './contexts/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col font-sans relative">
        <Sidebar />
        <div className="ml-0 transition-all duration-300">
            <HeroSection />
            <TimelineSection />
            <StatsSection />
            <ProcessSection />
            <FutureSection />
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;