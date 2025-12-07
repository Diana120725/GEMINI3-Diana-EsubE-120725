import React from 'react';
import { FUTURE_UPGRADES } from '../constants';
import { Calendar, Globe, Phone, ExternalLink, QrCode } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const FutureSection: React.FC = () => {
  const { currentTheme } = useTheme();

  return (
    <div 
        className="text-white pt-16 pb-8 transition-colors duration-700"
        style={{ backgroundColor: currentTheme.primary }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Future Upgrades */}
            <div>
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                    <Calendar className="mr-3" style={{ color: currentTheme.accent }} />
                    Future Upgrades
                </h3>
                <div className="space-y-6">
                    {FUTURE_UPGRADES.map((upgrade, index) => (
                        <div key={index} 
                             className="relative pl-6 border-l-2"
                             style={{ borderColor: upgrade.isImportant ? currentTheme.accent : currentTheme.secondary }}
                        >
                            <div className="text-lg font-bold mb-1" style={{ color: currentTheme.accent }}>{upgrade.date}</div>
                            <p className="text-white/90 leading-relaxed">{upgrade.description}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Help & Links */}
            <div 
                className="rounded-2xl p-8 border"
                style={{ backgroundColor: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.1)' }}
            >
                <h3 className="text-xl font-bold mb-6 text-white">Contact & Support</h3>
                
                <div className="space-y-4">
                    <div className="flex items-start">
                        <Globe className="mt-1 mr-3 opacity-70" size={20} />
                        <div>
                            <div className="font-semibold opacity-90">TFDA Homepage</div>
                            <a href="http://www.fda.gov.tw" target="_blank" rel="noreferrer" className="text-white hover:opacity-80 transition-colors underline flex items-center">
                                www.fda.gov.tw <ExternalLink size={14} className="ml-1"/>
                            </a>
                        </div>
                    </div>

                    <div className="flex items-start">
                         <Phone className="mt-1 mr-3 opacity-70" size={20} />
                         <div>
                            <div className="font-semibold opacity-90">Help Desk</div>
                            <div className="text-white">03-5732043 / 03-5743868</div>
                         </div>
                    </div>

                     <div className="flex items-start pt-4 border-t border-white/10 mt-4">
                         <div className="bg-white p-2 rounded-lg mr-4">
                             <QrCode className="text-slate-900" size={64} />
                         </div>
                         <div>
                             <div className="font-semibold opacity-90">Online Resources</div>
                             <a href="https://tinyurl.com/4mjbcwh8" className="text-sm opacity-70 break-all hover:text-white">https://tinyurl.com/4mjbcwh8</a>
                         </div>
                    </div>
                </div>
            </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm opacity-60">
            <p>&copy; 2024 Taiwan Food and Drug Administration. All rights reserved.</p>
            <p className="mt-2 md:mt-0">Source data updated: October 2024</p>
        </div>

      </div>
    </div>
  );
};

export default FutureSection;