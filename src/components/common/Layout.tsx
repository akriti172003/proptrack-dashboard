import React, { ReactNode } from 'react';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import DetailModal from './DetailModal';
import { useAppContext } from '../../context/AppContext';
import { cn } from '../../lib/utils';
import { Toaster } from 'sonner';

interface LayoutProps {
  children: ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { darkMode } = useAppContext();

  return (
    <div className={cn("min-h-screen flex bg-gray-50 text-gray-900 transition-colors duration-300", darkMode && "dark bg-gray-950 text-gray-100")}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          {children}
        </main>
      </div>
      <DetailModal />
      <Toaster position="top-right" richColors closeButton />
    </div>
  );
};

export default Layout;
