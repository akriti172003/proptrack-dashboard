import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Users, 
  Building, 
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  Sparkles as SparklesIcon,
  BarChart3
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { useAppContext } from '../context/AppContext';
import { REVENUE_DATA } from '../utils/mockData';
import { formatCurrency, cn } from '../lib/utils';
import { askAIAboutPortfolio } from '../services/aiService';

import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const { properties, recommendations, impactMetrics, setSelectedItem, applyRecommendation, setAiAssistantOpen } = useAppContext();
  const navigate = useNavigate();

  return (
    <div className="space-y-8 pb-12">
      {/* Problem Statement Banner */}
      <header className="relative overflow-hidden bg-gradient-to-br from-indigo-900 via-indigo-800 to-indigo-900 rounded-[2.5rem] p-8 md:p-12 text-white shadow-2xl border border-white/10">
        <div className="relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 mb-6"
          >
            <SparklesIcon size={16} className="text-amber-400" />
            <span className="text-xs font-bold tracking-widest uppercase">AI-Powered Portfolio Optimization</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold tracking-tight mb-6 leading-[1.1]"
          >
            Optimize your property revenue with <span className="text-indigo-300">AI-powered insights.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-indigo-100/80 text-lg md:text-xl mb-8 max-w-2xl leading-relaxed"
          >
            Property managers struggle with fragmented data and reactive pricing. 
            <span className="font-bold text-white"> PropTrack</span> unifies your portfolio data and provides proactive recommendations to maximize occupancy and revenue.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <button 
              onClick={() => setAiAssistantOpen(true)}
              className="px-8 py-4 bg-white text-indigo-900 font-bold rounded-2xl shadow-xl shadow-white/10 hover:bg-indigo-50 transition-all hover:scale-105"
            >
              Analyze Portfolio
            </button>
            <button 
              onClick={() => navigate('/insights')}
              className="px-8 py-4 bg-white/10 backdrop-blur-md text-white font-bold rounded-2xl border border-white/20 hover:bg-white/20 transition-all"
            >
              View Recommendations
            </button>
          </motion.div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <Building size={400} className="translate-x-20 -translate-y-10" />
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-indigo-900/50 to-transparent pointer-events-none" />
      </header>

      {/* Impact Metrics */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <TrendingUp className="text-indigo-600" />
              Business Impact
            </h2>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Real-time performance metrics across your entire portfolio.</p>
          </div>
          <div className="flex items-center gap-2 bg-white dark:bg-gray-900 p-1 rounded-xl border border-gray-200 dark:border-gray-800">
            <button className="px-4 py-2 text-xs font-bold bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-lg">Last 30 Days</button>
            <button className="px-4 py-2 text-xs font-bold text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">Last Year</button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {impactMetrics.map((metric, i) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              onClick={() => setSelectedItem(metric)}
              className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden group cursor-pointer hover:shadow-xl hover:shadow-indigo-500/5 transition-all hover:border-indigo-200 dark:hover:border-indigo-800"
            >
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center",
                    metric.trend === 'up' ? "bg-emerald-50 dark:bg-emerald-900/20 text-emerald-600" : "bg-red-50 dark:bg-red-900/20 text-red-600"
                  )}>
                    {metric.label.includes('Revenue') ? <DollarSign size={24} /> : metric.label.includes('Occupancy') ? <Users size={24} /> : <TrendingUp size={24} />}
                  </div>
                  <div className={cn(
                    "flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold",
                    metric.trend === 'up' ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
                  )}>
                    {metric.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {metric.change}
                  </div>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{metric.label}</p>
                <h3 className="text-4xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">{metric.value}</h3>
                <p className="text-xs text-gray-400 mt-4 leading-relaxed font-medium">{metric.description}</p>
              </div>
              <div className="absolute -right-4 -bottom-4 opacity-[0.03] group-hover:opacity-[0.08] transition-opacity">
                {metric.trend === 'up' ? <ArrowUpRight size={140} /> : <ArrowDownRight size={140} />}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Smart Recommendations */}
        <div className="xl:col-span-2 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <SparklesIcon className="text-amber-500" />
                Recommended Actions
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">AI-driven strategies to improve your portfolio performance.</p>
            </div>
            <button className="px-4 py-2 text-sm font-bold text-indigo-600 bg-indigo-50 dark:bg-indigo-900/40 rounded-xl hover:bg-indigo-100 transition-colors">View All Strategy</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {recommendations.slice(0, 4).map((rec, i) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "p-6 rounded-[2rem] border transition-all relative overflow-hidden group",
                  rec.applied 
                    ? "bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-800 opacity-75" 
                    : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-700 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5"
                )}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={cn(
                    "w-12 h-12 rounded-2xl flex items-center justify-center shadow-lg",
                    rec.type === 'positive' ? "bg-emerald-100 text-emerald-600 shadow-emerald-500/10" :
                    rec.type === 'negative' ? "bg-red-100 text-red-600 shadow-red-500/10" : "bg-amber-100 text-amber-600 shadow-amber-500/10"
                  )}>
                    <SparklesIcon size={24} />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/40 px-3 py-1 rounded-full">
                      {rec.impact}
                    </span>
                    {rec.type === 'positive' && <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">High Demand</span>}
                  </div>
                </div>
                
                <h4 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2 group-hover:text-indigo-600 transition-colors">{rec.title}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400 line-clamp-2 mb-6 leading-relaxed">
                  {rec.description}
                </p>
                
                <div className="flex items-center justify-between pt-4 border-t border-gray-100 dark:border-gray-800">
                  <button 
                    onClick={() => setSelectedItem(rec)}
                    className="text-sm font-bold text-gray-400 hover:text-indigo-600 transition-colors"
                  >
                    Analysis
                  </button>
                  <button 
                    onClick={() => applyRecommendation(rec.id)}
                    disabled={rec.applied}
                    className={cn(
                      "px-6 py-3 rounded-2xl text-sm font-bold transition-all",
                      rec.applied 
                        ? "bg-emerald-500 text-white cursor-default" 
                        : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20 hover:scale-105"
                    )}
                  >
                    {rec.applied ? 'Applied' : rec.actionLabel}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Revenue Performance Chart */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <BarChart3 className="text-indigo-600" />
              Revenue Trends
            </h2>
            <button className="text-sm font-bold text-indigo-600 hover:underline">Full Report</button>
          </div>
          
          <div className="bg-white dark:bg-gray-900 p-6 rounded-[2.5rem] border border-gray-200 dark:border-gray-800 shadow-sm h-[400px] flex flex-col">
            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mb-1">Total Portfolio Revenue</p>
                <h3 className="text-2xl font-bold">₹12,45,000</h3>
              </div>
              <div className="text-right">
                <p className="text-emerald-600 font-bold text-sm flex items-center gap-1 justify-end">
                  <ArrowUpRight size={16} />
                  +14.2%
                </p>
                <p className="text-[10px] text-gray-400 uppercase font-bold">vs Last Month</p>
              </div>
            </div>
            
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={REVENUE_DATA}>
                  <defs>
                    <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" opacity={0.5} />
                  <XAxis 
                    dataKey="month" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fontSize: 10, fontWeight: 600, fill: '#9ca3af' }}
                    dy={10}
                  />
                  <YAxis hide />
                  <Tooltip 
                    contentStyle={{ 
                      borderRadius: '16px', 
                      border: 'none', 
                      boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)',
                      fontSize: '12px',
                      fontWeight: 'bold'
                    }} 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="revenue" 
                    stroke="#4f46e5" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorRevenue)" 
                    animationDuration={2000}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-indigo-600 rounded-full" />
                <span className="text-xs font-bold text-gray-500">Projected Revenue</span>
              </div>
              <p className="text-xs font-bold text-indigo-600">₹14.2L Target</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
