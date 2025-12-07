import React from 'react';
import { Monitor, CreditCard, Search, ArrowRight, Server, Database, CheckCircle, FileText, Lock } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ProcessSection: React.FC = () => {
  const { currentTheme } = useTheme();

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 
            className="text-2xl font-bold text-slate-800 mb-10 border-l-4 pl-4"
            style={{ borderColor: 'var(--theme-secondary)' }}
        >
            System Workflow
        </h3>
        
        {/* Top Bar: User Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="bg-slate-50 rounded-xl p-6 flex flex-col items-center text-center border-b-4" style={{ borderColor: currentTheme.primary }}>
                <div className="bg-white p-4 rounded-full shadow-sm mb-4" style={{ color: currentTheme.primary }}>
                    <FileText size={32} />
                </div>
                <h4 className="font-bold text-lg text-slate-800">Application</h4>
                <p className="text-sm text-slate-500 mt-2">Submit documents online</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-6 flex flex-col items-center text-center border-b-4" style={{ borderColor: currentTheme.accent }}>
                <div className="bg-white p-4 rounded-full shadow-sm mb-4" style={{ color: currentTheme.accent }}>
                    <CreditCard size={32} />
                </div>
                <h4 className="font-bold text-lg text-slate-800">Payment</h4>
                <p className="text-sm text-slate-500 mt-2">Secure online processing</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-6 flex flex-col items-center text-center border-b-4" style={{ borderColor: currentTheme.secondary }}>
                <div className="bg-white p-4 rounded-full shadow-sm mb-4" style={{ color: currentTheme.secondary }}>
                    <Search size={32} />
                </div>
                <h4 className="font-bold text-lg text-slate-800">Inquiry</h4>
                <p className="text-sm text-slate-500 mt-2">Track status real-time</p>
            </div>
        </div>

        {/* Workflow Diagram */}
        <div className="relative bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-200">
             <div 
                className="absolute top-0 left-0 text-white text-xs font-bold px-4 py-2 rounded-br-2xl rounded-tl-2xl"
                style={{ backgroundColor: currentTheme.secondary }}
             >
                 CORE ARCHITECTURE
             </div>

             <div className="flex flex-col lg:flex-row justify-between items-center gap-8 relative z-10">
                {/* Step 1: Applicant */}
                <div className="flex flex-col items-center text-center max-w-[200px]">
                    <div className="w-20 h-20 bg-white rounded-2xl shadow-md flex items-center justify-center mb-4 border border-slate-200">
                        <Monitor className="text-slate-700" size={40} />
                    </div>
                    <span className="font-bold text-slate-800">Online Application</span>
                    <span className="text-xs text-slate-500">Applicants</span>
                </div>

                {/* Arrow */}
                <ArrowRight className="text-slate-300 hidden lg:block" size={32} />
                <div className="lg:hidden h-8 border-l-2 border-slate-300 border-dashed"></div>

                {/* Step 2: System */}
                <div 
                    className="font-bold px-8 py-6 rounded-2xl shadow-lg transform hover:scale-105 transition-transform duration-300 flex flex-col items-center"
                    style={{ backgroundColor: currentTheme.accent, color: currentTheme.primary }}
                >
                    <span>TFDA MD</span>
                    <span>E-submission</span>
                </div>

                {/* Arrow */}
                <ArrowRight className="text-slate-300 hidden lg:block" size={32} />
                <div className="lg:hidden h-8 border-l-2 border-slate-300 border-dashed"></div>

                {/* Step 3: TFDA Review */}
                <div className="flex flex-col items-center text-center max-w-[200px]">
                    <div className="w-20 h-20 bg-white rounded-2xl shadow-md flex items-center justify-center mb-4 border border-slate-200 overflow-hidden relative">
                         <div className="absolute inset-0 opacity-20" style={{ backgroundColor: currentTheme.light }}></div>
                         <Search className="relative z-10" size={32} style={{ color: currentTheme.secondary }} />
                    </div>
                    <span className="font-bold text-slate-800">Online Review</span>
                    <span className="text-xs text-slate-500">TFDA Officials</span>
                </div>
             </div>
             
             {/* Bottom Flow: Approval & Storage */}
             <div className="mt-12 pt-8 border-t-2 border-slate-200 border-dashed flex flex-col lg:flex-row justify-between items-center gap-8">
                 
                 <div className="flex items-center space-x-4">
                    <Server className="text-slate-400" size={24} />
                    <div className="text-left">
                        <div className="font-bold text-slate-700">TFDA Datacenter</div>
                        <div className="text-xs text-slate-500">Secure Storage</div>
                    </div>
                 </div>

                 <div className="flex-1 w-full lg:w-auto flex items-center justify-center">
                    <div className="h-0.5 bg-slate-200 w-full lg:w-32 mx-4"></div>
                    <div className="bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm font-bold flex items-center shadow-sm">
                        <CheckCircle size={16} className="mr-2"/> Approval
                    </div>
                    <div className="h-0.5 bg-slate-200 w-full lg:w-32 mx-4"></div>
                 </div>

                 <div className="bg-white border p-4 rounded-xl flex items-center gap-4 w-full lg:w-auto" style={{ borderColor: currentTheme.accent }}>
                    <div className="p-2 rounded-lg" style={{ backgroundColor: currentTheme.accent, color: currentTheme.primary }}>
                        <Database size={20} />
                    </div>
                    <div>
                         <div className="font-bold text-slate-800 text-sm">MD License Database</div>
                         <div className="text-xs text-slate-500 flex items-center gap-1">
                             <Lock size={10} /> Data Security
                         </div>
                    </div>
                 </div>

             </div>

        </div>
      </div>
    </div>
  );
};

export default ProcessSection;