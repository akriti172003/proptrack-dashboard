import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Property, Booking, Notification, UserRole, Recommendation, ImpactMetric } from '../types';
import { MOCK_PROPERTIES, MOCK_BOOKINGS, MOCK_RECOMMENDATIONS, MOCK_IMPACT_METRICS } from '../utils/mockData';
import { toast } from 'sonner';
import { generatePropertyInsights } from '../services/aiService';

interface AppContextType {
  properties: Property[];
  bookings: Booking[];
  notifications: Notification[];
  recommendations: Recommendation[];
  impactMetrics: ImpactMetric[];
  userRole: UserRole;
  darkMode: boolean;
  sidebarOpen: boolean;
  setSidebarOpen: (val: boolean) => void;
  aiAssistantOpen: boolean;
  setAiAssistantOpen: (val: boolean) => void;
  globalSearchTerm: string;
  setGlobalSearchTerm: (term: string) => void;
  selectedItem: any | null;
  setSelectedItem: (item: any | null) => void;
  setDarkMode: (val: boolean) => void;
  setUserRole: (role: UserRole) => void;
  addProperty: (property: Omit<Property, 'id' | 'occupancyRate' | 'revenue'>) => void;
  updateProperty: (id: string, updates: Partial<Property>) => void;
  createBooking: (booking: Omit<Booking, 'id' | 'status'>) => void;
  approveBooking: (id: string) => void;
  rejectBooking: (id: string) => void;
  markNotificationRead: (id: string) => void;
  applyRecommendation: (id: string) => void;
  refreshAIInsights: () => Promise<void>;
  isGeneratingAI: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<Property[]>(MOCK_PROPERTIES);
  const [bookings, setBookings] = useState<Booking[]>(MOCK_BOOKINGS);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>(MOCK_RECOMMENDATIONS);
  const [impactMetrics, setImpactMetrics] = useState<ImpactMetric[]>(MOCK_IMPACT_METRICS);
  const [userRole, setUserRole] = useState<UserRole>('admin');
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [aiAssistantOpen, setAiAssistantOpen] = useState(false);
  const [globalSearchTerm, setGlobalSearchTerm] = useState('');
  const [selectedItem, setSelectedItem] = useState<any | null>(null);
  const [isGeneratingAI, setIsGeneratingAI] = useState(false);

  const refreshAIInsights = async () => {
    setIsGeneratingAI(true);
    const newInsights = await generatePropertyInsights(properties, bookings);
    if (newInsights) {
      setRecommendations(newInsights.map((i: any) => ({
        ...i,
        actionLabel: i.action || 'Apply Recommendation',
        impact: 'Est. +15% Revenue',
        applied: false
      })));
      toast.success('Smart Recommendations updated!');
    } else {
      toast.error('Failed to generate recommendations');
    }
    setIsGeneratingAI(false);
  };

  // Real-time simulation
  useEffect(() => {
    const interval = setInterval(() => {
      const randomProp = properties[Math.floor(Math.random() * properties.length)];
      const newNotification: Notification = {
        id: Math.random().toString(36).substr(2, 9),
        title: 'New Booking Request',
        message: `A new booking request has been received for ${randomProp.name} in ${randomProp.location.split(',')[0]}`,
        time: new Date().toLocaleTimeString(),
        read: false,
        type: 'booking',
      };
      setNotifications(prev => [newNotification, ...prev]);
      toast.info(newNotification.title, {
        description: newNotification.message,
        action: {
          label: 'View',
          onClick: () => setSelectedItem(newNotification)
        }
      });
    }, 60000); // Every 60 seconds

    return () => clearInterval(interval);
  }, [properties]);

  const addProperty = (prop: Omit<Property, 'id' | 'occupancyRate' | 'revenue'>) => {
    const newProperty: Property = {
      ...prop,
      id: (properties.length + 1).toString(),
      occupancyRate: 0,
      revenue: 0,
    };
    setProperties([...properties, newProperty]);
    toast.success('Property added successfully');
  };

  const updateProperty = (id: string, updates: Partial<Property>) => {
    setProperties(properties.map(p => p.id === id ? { ...p, ...updates } : p));
    toast.success('Property updated');
  };

  const approveBooking = (id: string) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: 'approved' } : b));
    toast.success('Booking approved');
  };

  const rejectBooking = (id: string) => {
    setBookings(bookings.map(b => b.id === id ? { ...b, status: 'rejected' } : b));
    toast.error('Booking rejected');
  };

  const createBooking = (booking: Omit<Booking, 'id' | 'status'>) => {
    const newBooking: Booking = {
      ...booking,
      id: `b${bookings.length + 1}`,
      status: 'approved', // Manually created bookings are approved by default
    };
    setBookings([newBooking, ...bookings]);
    toast.success('Booking created successfully');
  };

  const markNotificationRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const applyRecommendation = (id: string) => {
    setRecommendations(recommendations.map(r => r.id === id ? { ...r, applied: true } : r));
    const rec = recommendations.find(r => r.id === id);
    toast.success(`Applied: ${rec?.actionLabel}`, {
      description: `The recommendation for "${rec?.title}" has been successfully applied to your portfolio.`
    });
  };

  return (
    <AppContext.Provider value={{
      properties,
      bookings,
      notifications,
      recommendations,
      impactMetrics,
      userRole,
      darkMode,
      sidebarOpen,
      setSidebarOpen,
      aiAssistantOpen,
      setAiAssistantOpen,
      globalSearchTerm,
      setGlobalSearchTerm,
      selectedItem,
      setSelectedItem,
      setDarkMode,
      setUserRole,
      addProperty,
      updateProperty,
      createBooking,
      approveBooking,
      rejectBooking,
      markNotificationRead,
      applyRecommendation,
      refreshAIInsights,
      isGeneratingAI
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
