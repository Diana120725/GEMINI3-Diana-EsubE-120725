import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, 
  AreaChart, Area, PieChart, Pie, Cell 
} from 'recharts';
import { SUBMISSION_MODE_DATA, ANNUAL_GROWTH_DATA, DISTRIBUTION_DATA, QUARTERLY_TREND_DATA } from '../constants';
import { useTheme } from '../contexts/ThemeContext';

const StatsSection: React.FC = () => {
  const { currentTheme } = useTheme();

  return (
    <div className="py-16 transition-colors duration-500" style={{ backgroundColor: 'var(--theme-light)' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h3 
            className="text-2xl font-bold text-slate-800 mb-2 border-l-4 pl-4"
            style={{ borderColor: 'var(--theme-secondary)' }}
        >
            Performance Metrics
        </h3>
        <p className="text-slate-500 mb-10 pl-5">Comprehensive data analysis from 2022 to 2025</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Chart 1: Electronic vs Paper */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h4 className="text-lg font-bold text-slate-800 mb-4">Submission Mode Comparison</h4>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={SUBMISSION_MODE_DATA} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    cursor={{ fill: currentTheme.light }}
                  />
                  <Legend iconType="circle" />
                  <Bar dataKey="Esubmission" fill={currentTheme.accent} name="E-submission" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="Paper" fill={currentTheme.secondary} name="Paper" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 text-sm text-slate-500 text-center">
              Comparison of total submissions by type. E-submissions are gaining traction in 'New' applications.
            </div>
          </div>

          {/* Chart 2: Annual Growth */}
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
            <h4 className="text-lg font-bold text-slate-800 mb-4">Annual Caseload Growth</h4>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ANNUAL_GROWTH_DATA} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar dataKey="Cases" fill={currentTheme.primary} radius={[4, 4, 0, 0]}>
                    {ANNUAL_GROWTH_DATA.map((entry, index) => (
                        <Cell 
                            key={`cell-${index}`} 
                            fill={index === 3 ? currentTheme.secondary : currentTheme.primary}
                            fillOpacity={0.5 + (index * 0.15)}
                        />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
             <div className="mt-4 flex justify-between text-xs sm:text-sm font-medium text-slate-600 px-4 sm:px-8">
                 <span>2022: 709</span>
                 <span>2023: 1,434</span>
                 <span>2024: 2,082</span>
                 <span className="font-bold" style={{ color: currentTheme.secondary }}>2025: 2,415</span>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
             {/* Chart 3: Distribution Donut */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-1">
                <h4 className="text-lg font-bold text-slate-800 mb-4">Application Type Distribution</h4>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={DISTRIBUTION_DATA}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={80}
                                paddingAngle={5}
                                dataKey="value"
                            >
                                <Cell fill={currentTheme.primary} />
                                <Cell fill={currentTheme.secondary} />
                                <Cell fill={currentTheme.accent} />
                            </Pie>
                            <Tooltip />
                            <Legend verticalAlign="bottom" height={36}/>
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

             {/* Chart 4: Quarterly Trend Stacked Area */}
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 lg:col-span-2">
                <h4 className="text-lg font-bold text-slate-800 mb-4">Quarterly Volume Trends</h4>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={QUARTERLY_TREND_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={currentTheme.primary} stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor={currentTheme.primary} stopOpacity={0}/>
                                </linearGradient>
                                <linearGradient id="colorChange" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={currentTheme.secondary} stopOpacity={0.8}/>
                                    <stop offset="95%" stopColor={currentTheme.secondary} stopOpacity={0}/>
                                </linearGradient>
                            </defs>
                            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                            <YAxis axisLine={false} tickLine={false} />
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                            <Tooltip />
                            <Area type="monotone" dataKey="New" stackId="1" stroke={currentTheme.primary} fill="url(#colorNew)" />
                            <Area type="monotone" dataKey="Change" stackId="1" stroke={currentTheme.secondary} fill="url(#colorChange)" />
                            <Area type="monotone" dataKey="Extend" stackId="1" stroke={currentTheme.accent} fill={currentTheme.accent} fillOpacity={0.6} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>

      </div>
    </div>
  );
};

export default StatsSection;