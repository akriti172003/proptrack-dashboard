import React from 'react';
import { motion } from 'motion/react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  Sparkles as SparklesIcon,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { REVENUE_DATA } from '../utils/mockData';
import { formatCurrency, cn } from '../lib/utils';

const Analytics: React.FC = () => {
  const { recommendations, applyRecommendation } = useAppContext();

  const revenueStats = [
    { label: 'Avg. Revenue/Property', value: '₹83,000', change: '+5.2%', trend: 'up', description: 'Average monthly earnings per unit.' },
    { label: 'Direct Booking Ratio', value: '42%', change: '+12.0%', trend: 'up', description: 'Bookings made via your own website.' },
    { label: 'RevPAR', value: '₹4,200', change: '-2.1%', trend: 'down', description: 'Revenue per available room.' },
    { label: 'Cancellation Rate', value: '3.4%', change: '-0.8%', trend: 'up', description: 'Rate of cancelled reservations.' },
  ];

  return (
    <div className="space-y-10 pb-12">
      <header className="max-w-3xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4"
        >
          <TrendingUp size={12} />
          <span>Yield Management</span>
        </motion.div>
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100 mb-4">Revenue Optimization</h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed">
          Analyze performance trends and optimize your pricing strategy for maximum yield. 
          Our AI engine identifies high-demand periods to help you adjust rates proactively.
        </p>
      </header>

      {/* Optimization Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {revenueStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-white dark:bg-gray-900 p-8 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5 transition-all group"
          >
            <p className="text-xs text-gray-400 uppercase font-bold tracking-widest mb-4">{stat.label}</p>
            <div className="flex items-baseline justify-between mb-4">
              <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">{stat.value}</h3>
              <span className={cn(
                "text-xs font-bold px-2 py-1 rounded-lg flex items-center gap-1",
                stat.trend === 'up' ? "bg-emerald-50 text-emerald-600" : "bg-red-50 text-red-600"
              )}>
                {stat.trend === 'up' ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {stat.change}
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">{stat.description}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Revenue Chart */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-2 bg-white dark:bg-gray-900 p-6 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-sm"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold">Portfolio Revenue Performance</h3>
              <p className="text-xs text-gray-400">Monthly revenue across all properties</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-indigo-600" />
                <span className="text-xs font-medium text-gray-500">Current Year</span>
              </div>
              <div className="flex items-center gap-1.5 ml-4">
                <div className="w-3 h-3 rounded-full bg-indigo-200" />
                <span className="text-xs font-medium text-gray-500">Previous Year</span>
              </div>
            </div>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={REVENUE_DATA}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" strokeOpacity={0.5} />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#9ca3af' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#9ca3af' }} 
                  tickFormatter={(val) => `$${val/1000}k`}
                  dx={-10}
                />
                <Tooltip 
                  cursor={{ stroke: '#4f46e5', strokeWidth: 1 }}
                  contentStyle={{ 
                    backgroundColor: '#111827', 
                    border: 'none', 
                    borderRadius: '16px', 
                    color: '#fff',
                    boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)'
                  }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#4f46e5" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#colorRev)" 
                  animationDuration={1500}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Actionable Insights Panel */}
        <div className="space-y-6">
          <h3 className="text-lg font-bold flex items-center gap-2">
            <SparklesIcon className="text-amber-500" size={20} />
            Optimization Actions
          </h3>
          <div className="space-y-4">
            {recommendations.filter(r => r.type === 'positive').slice(0, 3).map((rec, i) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white dark:bg-gray-900 p-5 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm group hover:border-indigo-300 transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg flex items-center justify-center text-indigo-600">
                    <TrendingUp size={16} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                    {rec.impact}
                  </span>
                </div>
                <h4 className="text-sm font-bold mb-1">{rec.title}</h4>
                <p className="text-xs text-gray-500 mb-4 leading-relaxed">{rec.description}</p>
                <button 
                  onClick={() => applyRecommendation(rec.id)}
                  disabled={rec.applied}
                  className={cn(
                    "w-full py-2 rounded-xl text-xs font-bold transition-all",
                    rec.applied 
                      ? "bg-emerald-500 text-white" 
                      : "bg-gray-100 hover:bg-indigo-600 hover:text-white text-gray-900"
                  )}
                >
                  {rec.applied ? 'Optimization Applied' : rec.actionLabel}
                </button>
              </motion.div>
            ))}
          </div>
          
          <div className="bg-indigo-50 dark:bg-indigo-900/10 p-6 rounded-3xl border border-indigo-100 dark:border-indigo-900/20">
            <h4 className="text-sm font-bold text-indigo-900 dark:text-indigo-100 mb-2">Pro Tip</h4>
            <p className="text-xs text-indigo-700 dark:text-indigo-300 leading-relaxed">
              Properties with dynamic pricing enabled see an average of <span className="font-bold">22% higher revenue</span> during peak seasons in India.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
