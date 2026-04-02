import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, Send, MessageSquare, TrendingUp, AlertCircle, PieChart } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { askAIAboutPortfolio } from '../../services/aiService';
import { cn } from '../../lib/utils';

const AIAssistant: React.FC = () => {
  const { aiAssistantOpen: isOpen, setAiAssistantOpen: setIsOpen, properties } = useAppContext();
  const [query, setQuery] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'ai', content: string }[]>([]);
  const [isAsking, setIsAsking] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isAsking]);

  const handleAskAI = async (text?: string) => {
    const finalQuery = text || query;
    if (!finalQuery.trim()) return;

    setChatHistory(prev => [...prev, { role: 'user', content: finalQuery }]);
    setQuery('');
    setIsAsking(true);

    const response = await askAIAboutPortfolio(finalQuery, properties);
    setChatHistory(prev => [...prev, { role: 'ai', content: response || 'I apologize, I could not analyze that at the moment.' }]);
    setIsAsking(false);
  };

  const quickPrompts = [
    { text: "How to increase revenue?", icon: TrendingUp },
    { text: "Which property is underperforming?", icon: AlertCircle },
    { text: "Occupancy trends for next month", icon: PieChart }
  ];

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-2xl flex items-center justify-center z-[80] hover:bg-indigo-700 transition-colors"
      >
        <Sparkles size={24} />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white dark:border-gray-950 animate-pulse" />
      </motion.button>

      {/* Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[90]"
            />
            <motion.div
              initial={{ opacity: 0, y: 100, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 100, scale: 0.9 }}
              className="fixed bottom-24 right-6 w-[calc(100vw-3rem)] sm:w-[400px] h-[600px] max-h-[calc(100vh-10rem)] bg-white dark:bg-gray-900 rounded-3xl shadow-2xl z-[100] flex flex-col overflow-hidden border border-gray-200 dark:border-gray-800"
            >
              <div className="p-4 bg-indigo-600 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                    <Sparkles size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold">PropTrack AI</h3>
                    <p className="text-[10px] opacity-80 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                      Always learning • Online
                    </p>
                  </div>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-gray-50/50 dark:bg-gray-950/50">
                {chatHistory.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center space-y-6 px-4">
                    <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/40 rounded-3xl flex items-center justify-center text-indigo-600">
                      <MessageSquare size={32} />
                    </div>
                    <div className="space-y-2">
                      <h4 className="text-lg font-bold">Hello! I'm your AI Portfolio Guide.</h4>
                      <p className="text-sm text-gray-500">
                        I can analyze your properties, predict revenue trends, and suggest optimizations.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 gap-2 w-full">
                      {quickPrompts.map((prompt, i) => (
                        <button 
                          key={i}
                          onClick={() => handleAskAI(prompt.text)}
                          className="flex items-center gap-3 text-left p-3 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-all group"
                        >
                          <div className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-400 group-hover:text-indigo-600 transition-colors">
                            <prompt.icon size={16} />
                          </div>
                          <span className="text-xs font-medium text-gray-700 dark:text-gray-300">{prompt.text}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  chatHistory.map((msg, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      className={cn(
                        "max-w-[85%] p-4 rounded-2xl text-sm leading-relaxed shadow-sm",
                        msg.role === 'user' 
                          ? "bg-indigo-600 text-white ml-auto rounded-tr-none" 
                          : "bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 mr-auto rounded-tl-none border border-gray-200 dark:border-gray-700"
                      )}
                    >
                      {msg.content}
                    </motion.div>
                  ))
                )}
                {isAsking && (
                  <div className="bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 mr-auto rounded-2xl rounded-tl-none p-4 max-w-[85%] border border-gray-200 dark:border-gray-700 shadow-sm">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" />
                      <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                      <span className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <div className="p-4 bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
                <div className="relative flex items-center gap-2">
                  <input 
                    type="text" 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAskAI()}
                    placeholder="Ask anything about your portfolio..."
                    className="flex-1 bg-gray-100 dark:bg-gray-800 border-none rounded-2xl pl-4 pr-12 py-3.5 text-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                  />
                  <button 
                    onClick={() => handleAskAI()}
                    disabled={isAsking || !query.trim()}
                    className="absolute right-1.5 p-2.5 bg-indigo-600 text-white rounded-xl disabled:opacity-30 shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-colors"
                  >
                    <Send size={18} />
                  </button>
                </div>
                <p className="text-[10px] text-center text-gray-400 mt-3">
                  AI can make mistakes. Verify important financial decisions.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIAssistant;
