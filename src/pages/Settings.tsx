import React from 'react';
import { motion } from 'motion/react';
import { 
  Settings as SettingsIcon, 
  User, 
  Bell, 
  Shield, 
  Globe, 
  Moon,
  ChevronRight
} from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import { cn } from '../lib/utils';

const Settings: React.FC = () => {
  const { darkMode, setDarkMode, userRole } = useAppContext();

  const sections = [
    {
      title: 'Account Settings',
      icon: User,
      items: [
        { label: 'Profile Information', description: 'Update your name, email, and avatar', action: 'Edit' },
        { label: 'User Role', description: `Current role: ${userRole}`, action: 'Change' }
      ]
    },
    {
      title: 'Preferences',
      icon: Globe,
      items: [
        { label: 'Language', description: 'English (US)', action: 'Change' },
        { label: 'Timezone', description: 'IST (UTC +5:30)', action: 'Update' }
      ]
    },
    {
      title: 'Notifications',
      icon: Bell,
      items: [
        { label: 'Email Alerts', description: 'New booking requests and revenue reports', toggle: true, enabled: true },
        { label: 'Push Notifications', description: 'Real-time property alerts', toggle: true, enabled: false }
      ]
    },
    {
      title: 'Security',
      icon: Shield,
      items: [
        { label: 'Two-Factor Authentication', description: 'Add an extra layer of security', action: 'Enable' },
        { label: 'Password', description: 'Last changed 3 months ago', action: 'Update' }
      ]
    }
  ];

  return (
    <div className="space-y-10 pb-12">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-2 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4"
          >
            <SettingsIcon size={12} />
            <span>System Configuration</span>
          </motion.div>
          <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-gray-100 mb-4">Settings</h1>
          <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed">
            Manage your account preferences, notification settings, and security configurations.
          </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {sections.map((section, idx) => (
            <motion.div 
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white dark:bg-gray-900 rounded-[2rem] border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden"
            >
              <div className="px-8 py-6 border-b border-gray-100 dark:border-gray-800 flex items-center gap-3">
                <div className="p-2 bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 rounded-lg">
                  <section.icon size={20} />
                </div>
                <h2 className="text-lg font-bold">{section.title}</h2>
              </div>
              <div className="divide-y divide-gray-100 dark:divide-gray-800">
                {section.items.map((item) => (
                  <div key={item.label} className="px-8 py-6 flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                    <div>
                      <p className="font-bold text-gray-900 dark:text-gray-100">{item.label}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{item.description}</p>
                    </div>
                    {item.toggle ? (
                      <button className={cn(
                        "w-12 h-6 rounded-full transition-colors relative",
                        item.enabled ? "bg-indigo-600" : "bg-gray-200 dark:bg-gray-700"
                      )}>
                        <div className={cn(
                          "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform",
                          item.enabled ? "left-7" : "left-1"
                        )} />
                      </button>
                    ) : (
                      <button className="flex items-center gap-1 text-sm font-bold text-indigo-600 hover:text-indigo-700">
                        {item.action}
                        <ChevronRight size={16} />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[2.5rem] p-8 text-white shadow-xl"
          >
            <h3 className="text-xl font-bold mb-4">Appearance</h3>
            <p className="text-indigo-100 text-sm mb-6">Customize how PropTrack looks on your device.</p>
            <div className="flex items-center justify-between p-4 bg-white/10 rounded-2xl border border-white/10">
              <div className="flex items-center gap-3">
                <Moon size={20} />
                <span className="font-bold">Dark Mode</span>
              </div>
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className={cn(
                  "w-12 h-6 rounded-full transition-colors relative",
                  darkMode ? "bg-white text-indigo-900" : "bg-white/20"
                )}
              >
                <div className={cn(
                  "absolute top-1 w-4 h-4 rounded-full transition-transform",
                  darkMode ? "left-7 bg-indigo-900" : "left-1 bg-white"
                )} />
              </button>
            </div>
          </motion.div>

          <div className="bg-white dark:bg-gray-900 rounded-[2rem] border border-gray-200 dark:border-gray-800 p-8 shadow-sm">
            <h3 className="text-lg font-bold mb-4">Subscription</h3>
            <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-100 dark:border-emerald-900/20 rounded-2xl mb-6">
              <p className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1">Current Plan</p>
              <p className="text-lg font-bold text-emerald-700 dark:text-emerald-400">Enterprise Pro</p>
            </div>
            <button className="w-full py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-bold rounded-2xl hover:opacity-90 transition-opacity">
              Manage Billing
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
