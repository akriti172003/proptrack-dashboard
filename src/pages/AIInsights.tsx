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
    <div className="space-y-8 pb-12">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-gray-100">Smart Recommendations</h1>
          <p className="text-gray-500 dark:text-gray-400">AI-driven suggestions to improve your portfolio's performance.</p>
        </div>
        <div className="flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/20 px-4 py-2 rounded-xl border border-indigo-100 dark:border-indigo-900/20">
          <SparklesIcon size={18} className="text-indigo-600" />
          <span className="text-sm font-bold text-indigo-600">AI Engine Active</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((rec, i) => (
          <motion.div
            key={rec.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "bg-white dark:bg-gray-900 p-6 rounded-3xl border transition-all relative overflow-hidden flex flex-col",
              rec.applied 
                ? "border-emerald-200 dark:border-emerald-900/40 bg-emerald-50/30 dark:bg-emerald-900/5" 
                : "border-gray-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-700 shadow-sm"
            )}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={cn(
                "p-3 rounded-2xl",
                rec.type === 'positive' ? "bg-emerald-100 text-emerald-600" :
                rec.type === 'negative' ? "bg-red-100 text-red-600" : "bg-amber-100 text-amber-600"
              )}>
                <SparklesIcon size={20} />
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/40 px-2 py-1 rounded-md mb-1">
                  {rec.impact}
                </span>
                {rec.applied && (
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-600 bg-emerald-100 px-2 py-1 rounded-md">
                    Applied
                  </span>
                )}
              </div>
            </div>

            <h3 className="text-lg font-bold text-gray-900 dark:text-gray-100 mb-2">{rec.title}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6 leading-relaxed flex-1">
              {rec.description}
            </p>

            <div className="space-y-3">
              <button 
                onClick={() => setSelectedItem(rec)}
                className="w-full py-3 text-sm font-bold text-gray-500 hover:text-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-2xl transition-colors"
              >
                Analyze Details
              </button>
              <button 
                onClick={() => applyRecommendation(rec.id)}
                disabled={rec.applied}
                className={cn(
                  "w-full py-3 rounded-2xl text-sm font-bold transition-all shadow-lg",
                  rec.applied 
                    ? "bg-emerald-500 text-white shadow-emerald-500/20" 
                    : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20"
                )}
              >
                {rec.applied ? 'Applied Successfully' : rec.actionLabel}
              </button>
            </div>

            {/* Background Decoration */}
            <div className="absolute -right-8 -bottom-8 opacity-[0.03] pointer-events-none">
              <SparklesIcon size={160} />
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
