import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Info, Calendar, User, MapPin, DollarSign, Building, Mail, Shield, Clock, Sparkles as SparklesIcon, TrendingUp } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { formatCurrency, cn } from '../../lib/utils';

const DetailModal: React.FC = () => {
  const { selectedItem, setSelectedItem, applyRecommendation } = useAppContext();

  if (!selectedItem) return null;

  const renderContent = () => {
    // Check if it's a Recommendation
    if ('impact' in selectedItem && 'actionLabel' in selectedItem) {
      const rec = selectedItem;
      return (
        <div className="space-y-6">
          <div className="flex flex-col items-center text-center">
            <div className={cn(
              "w-20 h-20 rounded-3xl flex items-center justify-center mb-4 shadow-xl",
              rec.type === 'positive' ? "bg-emerald-100 text-emerald-600 shadow-emerald-500/20" :
              rec.type === 'negative' ? "bg-red-100 text-red-600 shadow-red-500/20" : 
              "bg-amber-100 text-amber-600 shadow-amber-500/20"
            )}>
              <SparklesIcon size={40} />
            </div>
            <h3 className="text-2xl font-bold">{rec.title}</h3>
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm mt-1">
              <TrendingUp size={14} />
              <span className="uppercase tracking-wider">Estimated Impact: {rec.impact}</span>
            </div>
          </div>
          
          <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-2xl">
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {rec.description}
            </p>
          </div>

          <div className="space-y-3">
            <button 
              onClick={() => {
                applyRecommendation(rec.id);
                setSelectedItem(null);
              }}
              disabled={rec.applied}
              className={cn(
                "w-full py-4 rounded-2xl text-sm font-bold transition-all shadow-lg",
                rec.applied 
                  ? "bg-emerald-500 text-white shadow-emerald-500/20" 
                  : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20"
              )}
            >
              {rec.applied ? 'Applied Successfully' : rec.actionLabel}
            </button>
          </div>
        </div>
      );
    }

    // Check if it's a Profile
    if (selectedItem.type === 'profile') {
      const p = selectedItem;
      return (
        <div className="space-y-6">
          <div className="flex flex-col items-center text-center">
            <div className="w-24 h-24 bg-indigo-600 rounded-3xl flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-indigo-500/20 mb-4">
              AR
            </div>
            <h3 className="text-2xl font-bold">{p.name}</h3>
            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm mt-1">
              <Shield size={14} />
              <span className="uppercase tracking-wider">{p.role}</span>
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center gap-4">
              <div className="w-10 h-10 bg-white dark:bg-gray-900 rounded-xl flex items-center justify-center text-gray-400">
                <Mail size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Email Address</p>
                <p className="font-medium">{p.email}</p>
              </div>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-2xl flex items-center gap-4">
              <div className="w-10 h-10 bg-white dark:bg-gray-900 rounded-xl flex items-center justify-center text-gray-400">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-xs text-gray-400 font-bold uppercase">Member Since</p>
                <p className="font-medium">{p.joined}</p>
              </div>
            </div>
          </div>

          <div className="p-6 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl">
            <p className="text-sm text-indigo-900 dark:text-indigo-200 leading-relaxed italic">
              "{p.bio}"
            </p>
          </div>
        </div>
      );
    }

    // Check if it's a Property
    if ('status' in selectedItem && 'occupancyRate' in selectedItem) {
      const p = selectedItem;
      return (
        <div className="space-y-6">
          <div className="h-48 rounded-2xl overflow-hidden">
            <img src={p.image} alt={p.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-1">{p.name}</h3>
            <div className="flex items-center gap-1 text-gray-500 text-sm">
              <MapPin size={14} />
              <span>{p.location}</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <p className="text-xs text-gray-400 uppercase font-bold mb-1">Revenue</p>
              <p className="text-lg font-bold">{formatCurrency(p.revenue)}</p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <p className="text-xs text-gray-400 uppercase font-bold mb-1">Occupancy</p>
              <p className="text-lg font-bold">{p.occupancyRate}%</p>
            </div>
          </div>
          <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">{p.description}</p>
        </div>
      );
    }

    // Check if it's a Booking
    if ('guestName' in selectedItem && 'checkIn' in selectedItem) {
      const b = selectedItem;
      return (
        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/40 rounded-full flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <User size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold">{b.guestName}</h3>
              <p className="text-gray-500">Booking ID: {b.id}</p>
            </div>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <div className="flex items-center gap-3">
                <Building size={20} className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold">Property</p>
                  <p className="font-bold">{b.propertyName}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <div className="flex items-center gap-3">
                <Calendar size={20} className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold">Stay Dates</p>
                  <p className="font-bold">{b.checkIn} to {b.checkOut}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <div className="flex items-center gap-3">
                <DollarSign size={20} className="text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400 uppercase font-bold">Total Amount</p>
                  <p className="font-bold">{formatCurrency(b.amount)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Default for Notifications or Insights
    return (
      <div className="space-y-4">
        <div className="w-16 h-16 bg-amber-100 dark:bg-amber-900/20 rounded-2xl flex items-center justify-center text-amber-600 dark:text-amber-400 mx-auto">
          <Info size={32} />
        </div>
        <div className="text-center">
          <h3 className="text-xl font-bold mb-2">{selectedItem.title}</h3>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
            {selectedItem.message || selectedItem.description}
          </p>
        </div>
      </div>
    );
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedItem(null)}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-8 overflow-hidden"
        >
          <button 
            onClick={() => setSelectedItem(null)}
            className="absolute top-4 right-4 p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
          >
            <X size={20} />
          </button>
          
          <div className="mt-2">
            {renderContent()}
          </div>

          <button 
            onClick={() => setSelectedItem(null)}
            className="w-full mt-8 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-bold rounded-xl hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            Close
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

export default DetailModal;
