import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import StatsWidget from '../components/StatsWidget';
import Charts from '../components/Charts';
import RecentTable from '../components/RecentTable';
import ActivityFeed from '../components/ActivityFeed';
import Footer from '../components/Footer';
import { FiMenu } from 'react-icons/fi';

const Dashboard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  
  // Simuler un chargement
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Fermer le sidebar mobile au resize de la fenêtre
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMobileSidebarOpen(false);
      }
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50">
        <motion.div 
          className="text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div 
            className="w-16 h-16 border-4 border-[#007BFF] border-t-transparent rounded-full mx-auto mb-4"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
          />
          <h2 className="text-xl font-semibold text-gray-700">Chargement du tableau de bord...</h2>
          <p className="text-gray-500 mt-2">Préparation de vos données</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar pour desktop et tablet */}
      <div className="hidden md:block">
        <Sidebar isMobile={false} toggleMobile={toggleMobileSidebar} />
      </div>

      {/* Sidebar pour mobile avec overlay */}
      {isMobileSidebarOpen && (
        <motion.div 
          className="fixed inset-0 bg-black bg-opacity-50 z-10 md:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={toggleMobileSidebar}
        />
      )}
      
      {/* Sidebar mobile */}
      {isMobileSidebarOpen && (
        <div className="md:hidden">
          <Sidebar isMobile={true} toggleMobile={toggleMobileSidebar} />
        </div>
      )}
      
      {/* Contenu principal */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Mobile Header */}
        <div className="md:hidden bg-white shadow-sm p-4 flex justify-between items-center">
          <h1 className="text-lg font-bold">GestPro</h1>
          <button 
            onClick={toggleMobileSidebar} 
            className="p-2 rounded-md hover:bg-gray-100"
          >
            <FiMenu size={24} />
          </button>
        </div>
        
        {/* Desktop Header */}
        <div className="hidden md:block">
          <Header />
        </div>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-7xl mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-8"
            >
              <h1 className="text-2xl md:text-3xl font-bold text-gray-800">Tableau de bord</h1>
              <p className="text-gray-500 mt-1">Bienvenue, Alexandre. Voici vos données en temps réel.</p>
            </motion.div>

            <div className="space-y-8">
              {/* Stats Cards */}
              <StatsWidget />
              
              {/* Charts */}
              <Charts />
              
              {/* Recent Table */}
              <RecentTable />
              
              {/* Activity Feed & Tasks */}
              <ActivityFeed />
            </div>
          </div>
        </div>
        
        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default Dashboard;
