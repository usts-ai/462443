import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiBell, FiMail, FiSearch, FiUser } from 'react-icons/fi';

const Header: React.FC = () => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const notifications = [
    { id: 1, content: 'Nouveau client enregistré', time: 'Il y a 5 minutes' },
    { id: 2, content: 'Facture #F-2025-089 payée', time: 'Il y a 20 minutes' },
    { id: 3, content: 'Devis #D-2025-126 créé', time: 'Il y a 1 heure' },
  ];

  const messages = [
    { id: 1, sender: 'Sophie Martin', content: 'Merci pour le devis', time: 'Il y a 10 minutes' },
    { id: 2, sender: 'Thomas Dubois', content: 'Question sur la facture', time: 'Il y a 1 heure' },
    { id: 3, sender: 'Julie Legrand', content: 'Confirmation de rendez-vous', time: 'Il y a 2 heures' },
  ];

  return (
    <motion.div 
      className="bg-white shadow-sm py-2 px-6 flex items-center justify-between z-10"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex-1 max-w-lg">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input 
            type="text" 
            placeholder="Rechercher..." 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#007BFF] focus:border-transparent transition duration-300"
          />
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-full hover:bg-gray-100 transition duration-300 relative"
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowMessages(false);
              setShowProfile(false);
            }}
          >
            <FiBell size={22} className="text-gray-600" />
            <span className="absolute top-0 right-0 h-4 w-4 bg-red-500 rounded-full flex items-center justify-center text-white text-xs">
              3
            </span>
          </motion.button>
          
          {showNotifications && (
            <motion.div 
              className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg z-50 border border-gray-200"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="p-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-800">Notifications</h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.map(notification => (
                  <div key={notification.id} className="p-4 hover:bg-gray-50 transition duration-300 cursor-pointer border-b border-gray-100">
                    <p className="text-sm text-gray-800">{notification.content}</p>
                    <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                  </div>
                ))}
              </div>
              <div className="p-3 text-center border-t border-gray-100">
                <button className="text-sm text-[#007BFF] hover:text-[#0056b3] font-medium transition duration-300">
                  Voir toutes les notifications
                </button>
              </div>
            </motion.div>
          )}
        </div>

        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="p-2 rounded-full hover:bg-gray-100 transition duration-300 relative"
            onClick={() => {
              setShowMessages(!showMessages);
              setShowNotifications(false);
              setShowProfile(false);
            }}
          >
            <FiMail size={22} className="text-gray-600" />
            <span className="absolute top-0 right-0 h-4 w-4 bg-[#007BFF] rounded-full flex items-center justify-center text-white text-xs">
              3
            </span>
          </motion.button>
          
          {showMessages && (
            <motion.div 
              className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg z-50 border border-gray-200"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="p-4 border-b border-gray-100">
                <h3 className="font-semibold text-gray-800">Messages</h3>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {messages.map(message => (
                  <div key={message.id} className="p-4 hover:bg-gray-50 transition duration-300 cursor-pointer border-b border-gray-100">
                    <p className="text-sm font-medium text-gray-800">{message.sender}</p>
                    <p className="text-xs text-gray-600 mt-1">{message.content}</p>
                    <p className="text-xs text-gray-500 mt-1">{message.time}</p>
                  </div>
                ))}
              </div>
              <div className="p-3 text-center border-t border-gray-100">
                <button className="text-sm text-[#007BFF] hover:text-[#0056b3] font-medium transition duration-300">
                  Voir tous les messages
                </button>
              </div>
            </motion.div>
          )}
        </div>

        <div className="relative">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition duration-300"
            onClick={() => {
              setShowProfile(!showProfile);
              setShowNotifications(false);
              setShowMessages(false);
            }}
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] flex items-center justify-center text-white">
              <FiUser />
            </div>
            <span className="text-sm font-medium text-gray-800 hidden sm:inline">Alexandre Dupont</span>
          </motion.button>
          
          {showProfile && (
            <motion.div 
              className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg z-50 border border-gray-200"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="p-4 border-b border-gray-100">
                <p className="font-medium text-gray-800">Alexandre Dupont</p>
                <p className="text-xs text-gray-500">admin@gestpro.fr</p>
              </div>
              <div className="py-2">
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition duration-300">Mon profil</button>
                <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition duration-300">Paramètres</button>
                <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50 transition duration-300">Déconnexion</button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default Header;
