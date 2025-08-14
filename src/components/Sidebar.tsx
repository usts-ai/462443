import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiHome, FiUsers, FiFileText, FiCreditCard, FiSettings, FiBarChart2, FiMenu } from 'react-icons/fi';

interface SidebarProps {
  isMobile: boolean;
  toggleMobile: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobile, toggleMobile }) => {
  const [activeItem, setActiveItem] = useState<string>('dashboard');

  const menuItems = [
    { id: 'dashboard', icon: <FiHome size={20} />, label: 'Tableau de bord' },
    { id: 'clients', icon: <FiUsers size={20} />, label: 'Clients' },
    { id: 'quotes', icon: <FiFileText size={20} />, label: 'Devis' },
    { id: 'invoices', icon: <FiFileText size={20} />, label: 'Factures' },
    { id: 'payments', icon: <FiCreditCard size={20} />, label: 'Paiements' },
    { id: 'analytics', icon: <FiBarChart2 size={20} />, label: 'Analytiques' },
    { id: 'settings', icon: <FiSettings size={20} />, label: 'Paramètres' },
  ];

  const handleClick = (id: string) => {
    setActiveItem(id);
  };

  return (
    <>
      {isMobile && (
        <div className="fixed top-0 left-0 w-full bg-[#007BFF] text-white z-20 p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">GestPro</h1>
          <button onClick={toggleMobile} className="text-white">
            <FiMenu size={24} />
          </button>
        </div>
      )}
      
      <motion.div 
        className={`${isMobile ? 'fixed inset-y-0 left-0 z-10 pt-16' : 'h-screen'} bg-gradient-to-b from-[#007BFF] to-[#7B1FA2] text-white w-64 shadow-xl`}
        initial={isMobile ? { x: -300 } : false}
        animate={isMobile ? { x: 0 } : {}}
        transition={{ duration: 0.3 }}
      >
        <div className={`p-6 ${!isMobile ? 'pt-6' : 'pt-2'}`}>
          {!isMobile && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <h1 className="text-2xl font-bold">GestPro</h1>
              <p className="text-xs opacity-70">Gestion Connectée</p>
            </motion.div>
          )}

          <nav>
            <ul className="space-y-3">
              {menuItems.map((item) => (
                <motion.li 
                  key={item.id}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <button 
                    onClick={() => handleClick(item.id)}
                    className={`w-full flex items-center p-3 rounded-lg ${activeItem === item.id ? 'bg-white bg-opacity-20' : 'hover:bg-white hover:bg-opacity-10'} transition duration-200`}
                  >
                    <span className="mr-3">{item.icon}</span>
                    <span className="font-medium">{item.label}</span>
                    {activeItem === item.id && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="ml-auto w-1 h-5 bg-white rounded-full"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>
                </motion.li>
              ))}
            </ul>
          </nav>
        </div>

        <motion.div 
          className="mt-auto p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 0.4 }}
        >
          <div className="text-sm">
            <p>© 2025 GestPro</p>
            <p className="text-xs opacity-70">v1.0.0</p>
          </div>
        </motion.div>
      </motion.div>
    </>
  );
};

export default Sidebar;
