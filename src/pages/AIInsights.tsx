import React from 'react';
import { motion } from 'motion/react';
import { 
  Sparkles as SparklesIcon, 
  TrendingUp
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { cn } from '../lib/utils';

const SmartRecommendations: React.FC = () => {
  const { recommendations, applyRecommendation, setSelectedItem } = useAppContext();

  return (
    <div className="space-y-10 pb-12">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4"
          >
            <SparklesIcon size={12} />
            <span>AI-Powered Insights</span>
          </motion.div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100 mb-4">Smart Recommendations</h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed">
            AI-driven suggestions to improve your portfolio's performance. 
            Our engine analyzes market trends, competitor pricing, and seasonal demand to provide actionable strategies.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/20 px-6 py-3 rounded-2xl border border-indigo-100 dark:border-indigo-900/20 shadow-sm">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">AI Engine Active</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((rec, i) => (
          <motion.div
            key={rec.id}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "bg-white dark:bg-gray-900 p-8 rounded-[2.5rem] border transition-all relative overflow-hidden flex flex-col group",
              rec.applied 
                ? "border-emerald-200 dark:border-emerald-900/40 bg-emerald-50/30 dark:bg-emerald-900/5 shadow-inner" 
                : "border-gray-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-700 shadow-sm hover:shadow-xl hover:shadow-indigo-500/5"
            )}
          >
            <div className="flex items-start justify-between mb-6">
              <div className={cn(
                "p-4 rounded-2xl shadow-sm",
                rec.type === 'positive' ? "bg-emerald-50 text-emerald-600" :
                rec.type === 'negative' ? "bg-red-50 text-red-600" : "bg-amber-50 text-amber-600"
              )}>
                <SparklesIcon size={24} />
              </div>
              <div className="flex flex-col items-end gap-2">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/40 px-3 py-1 rounded-full">
                  {rec.impact}
                </span>
                {rec.applied && (
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full">
                    <TrendingUp size={10} />
                    <span>Applied</span>
                  </div>
                )}
              </div>
            </div>

            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 tracking-tight">{rec.title}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-8 leading-relaxed flex-1">
              {rec.description}
            </p>

            <div className="space-y-3 relative z-10">
              <button 
                onClick={() => setSelectedItem(rec)}
                className="w-full py-3.5 text-sm font-bold text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-2xl transition-all"
              >
                Analyze Details
              </button>
              <button 
                onClick={() => applyRecommendation(rec.id)}
                disabled={rec.applied}
                className={cn(
                  "w-full py-4 rounded-2xl text-sm font-bold transition-all shadow-lg",
                  rec.applied 
                    ? "bg-emerald-500 text-white shadow-emerald-500/20" 
                    : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20 group-hover:scale-[1.02]"
                )}
              >
                {rec.applied ? 'Optimization Applied' : rec.actionLabel}
              </button>
            </div>

            {/* Background Decoration */}
            <div className="absolute -right-12 -bottom-12 opacity-[0.02] pointer-events-none group-hover:scale-110 transition-transform duration-700">
              <SparklesIcon size={200} />
            </div>
          </motion.div>
        ))}
      </div>

      {/* AI Strategy Section */}
      <section className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[2.5rem] p-10 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h2 className="text-3xl font-bold mb-4">Proactive Portfolio Strategy</h2>
          <p className="text-indigo-100 text-lg mb-8 leading-relaxed">
            Our AI continuously monitors local market trends, seasonal demand, and competitor pricing in India to ensure your properties are always positioned for maximum profitability.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
              <h4 className="font-bold mb-1">Market Awareness</h4>
              <p className="text-xs text-indigo-200">Real-time tracking of events and holidays in major Indian cities.</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10">
              <h4 className="font-bold mb-1">Yield Optimization</h4>
              <p className="text-xs text-indigo-200">Dynamic pricing adjustments based on real-time occupancy data.</p>
            </div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <TrendingUp size={400} className="translate-x-20" />
        </div>
      </section>
    </div>
  );
};

export default SmartRecommendations;
