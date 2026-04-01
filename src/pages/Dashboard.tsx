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
  Sparkles as SparklesIcon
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

const Dashboard: React.FC = () => {
  const { properties, recommendations, impactMetrics, setSelectedItem, applyRecommendation } = useAppContext();
  const [aiQuery, setAiQuery] = React.useState('');
  const [chatHistory, setChatHistory] = React.useState<{ role: 'user' | 'ai', content: string }[]>([]);
  const [isAsking, setIsAsking] = React.useState(false);

  const handleAskAI = async (query?: string) => {
    const finalQuery = query || aiQuery;
    if (!finalQuery.trim()) return;
    
    setChatHistory(prev => [...prev, { role: 'user', content: finalQuery }]);
    setAiQuery('');
    setIsAsking(true);
    
    const response = await askAIAboutPortfolio(finalQuery, properties);
    setChatHistory(prev => [...prev, { role: 'ai', content: response || 'I apologize, I could not analyze that at the moment.' }]);
    setIsAsking(false);
  };

  const quickPrompts = [
    "How to increase revenue?",
    "Which property is underperforming?",
    "Occupancy trends for next month"
  ];

  return (
    <div className="space-y-8 pb-12">
      <header className="relative overflow-hidden bg-indigo-900 rounded-3xl p-8 text-white shadow-2xl">
        <div className="relative z-10 max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight mb-2">Business Overview</h1>
          <p className="text-indigo-100 text-lg mb-6">
            Property managers often struggle with fragmented data and reactive pricing. 
            <span className="font-bold text-white"> PropTrack</span> solves this by unifying your portfolio data and providing AI-driven proactive recommendations to optimize your revenue and occupancy.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-sm font-medium">AI Engine Active</span>
            </div>
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/10">
              <TrendingUp size={16} className="text-indigo-300" />
              <span className="text-sm font-medium">Portfolio Optimized</span>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full opacity-10 pointer-events-none">
          <Building size={300} className="translate-x-20 -translate-y-10" />
        </div>
      </header>

      {/* Impact Metrics */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <TrendingUp className="text-indigo-600" />
            Business Impact
          </h2>
          <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Last 30 Days</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {impactMetrics.map((metric, i) => (
            <motion.div
              key={metric.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-gray-900 p-6 rounded-2xl border border-gray-200 dark:border-gray-800 shadow-sm relative overflow-hidden group"
            >
              <div className="relative z-10">
                <p className="text-sm text-gray-500 dark:text-gray-400 font-medium mb-1">{metric.label}</p>
                <div className="flex items-baseline gap-2">
                  <h3 className="text-3xl font-bold text-gray-900 dark:text-gray-100">{metric.value}</h3>
                  <span className={cn(
                    "text-sm font-bold",
                    metric.trend === 'up' ? "text-emerald-600" : "text-red-600"
                  )}>
                    {metric.change}
                  </span>
                </div>
                <p className="text-xs text-gray-400 mt-3 leading-relaxed">{metric.description}</p>
              </div>
              <div className="absolute -right-4 -bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                {metric.trend === 'up' ? <ArrowUpRight size={100} /> : <ArrowDownRight size={100} />}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Smart Recommendations */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <SparklesIcon className="text-amber-500" />
              Smart Recommendations
            </h2>
            <button className="text-sm font-bold text-indigo-600 hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendations.slice(0, 4).map((rec, i) => (
              <motion.div
                key={rec.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className={cn(
                  "p-5 rounded-2xl border transition-all relative overflow-hidden",
                  rec.applied 
                    ? "bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-800 opacity-75" 
                    : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-700 shadow-sm"
                )}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className={cn(
                    "p-2 rounded-lg",
                    rec.type === 'positive' ? "bg-emerald-100 text-emerald-600" :
                    rec.type === 'negative' ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-600"
                  )}>
                    <SparklesIcon size={18} />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/40 px-2 py-1 rounded-md">
                    {rec.impact}
                  </span>
                </div>
                <h4 className="font-bold text-gray-900 dark:text-gray-100 mb-1">{rec.title}</h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2 mb-4 leading-relaxed">
                  {rec.description}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <button 
                    onClick={() => setSelectedItem(rec)}
                    className="text-xs font-bold text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    View Details
                  </button>
                  <button 
                    onClick={() => applyRecommendation(rec.id)}
                    disabled={rec.applied}
                    className={cn(
                      "px-4 py-2 rounded-xl text-xs font-bold transition-all",
                      rec.applied 
                        ? "bg-emerald-500 text-white cursor-default" 
                        : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-500/20"
                    )}
                  >
                    {rec.applied ? 'Applied' : rec.actionLabel}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* AI Assistant Chat */}
        <div className="space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <SparklesIcon className="text-indigo-500" />
            AI Assistant
          </h2>
          <div className="bg-white dark:bg-gray-900 rounded-3xl border border-gray-200 dark:border-gray-800 shadow-xl overflow-hidden flex flex-col h-[500px]">
            <div className="p-4 bg-indigo-600 text-white flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                <SparklesIcon size={18} />
              </div>
              <div>
                <p className="text-sm font-bold">Portfolio Guide</p>
                <p className="text-[10px] opacity-80">Online • AI Powered</p>
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
              {chatHistory.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center space-y-4">
                  <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl flex items-center justify-center text-indigo-600">
                    <SparklesIcon size={24} />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold">How can I help you today?</p>
                    <p className="text-xs text-gray-500">Ask me about your revenue, occupancy, or property performance.</p>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2 pt-2">
                    {quickPrompts.map(prompt => (
                      <button 
                        key={prompt}
                        onClick={() => handleAskAI(prompt)}
                        className="text-[10px] font-medium bg-gray-100 dark:bg-gray-800 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 hover:text-indigo-600 px-3 py-1.5 rounded-full transition-colors"
                      >
                        {prompt}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                chatHistory.map((msg, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={cn(
                      "max-w-[85%] p-3 rounded-2xl text-sm leading-relaxed",
                      msg.role === 'user' 
                        ? "bg-indigo-600 text-white ml-auto rounded-tr-none" 
                        : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 mr-auto rounded-tl-none"
                    )}
                  >
                    {msg.content}
                  </motion.div>
                ))
              )}
              {isAsking && (
                <div className="bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 mr-auto rounded-2xl rounded-tl-none p-3 max-w-[85%]">
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}
            </div>

            <div className="p-4 border-t border-gray-100 dark:border-gray-800">
              <div className="relative">
                <input 
                  type="text" 
                  value={aiQuery}
                  onChange={(e) => setAiQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
                  placeholder="Type your question..."
                  className="w-full bg-gray-50 dark:bg-gray-800 border-none rounded-xl pl-4 pr-12 py-3 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                />
                <button 
                  onClick={() => handleAskAI()}
                  disabled={isAsking || !aiQuery.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-indigo-600 disabled:opacity-30"
                >
                  <ArrowUpRight size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
