import React from 'react';
import { motion } from 'framer-motion';
import { FiLinkedin, FiTwitter, FiFacebook, FiInstagram, FiHelpCircle } from 'react-icons/fi';

const Footer: React.FC = () => {
  const footerLinks = [
    { id: 1, text: 'Centre d\'aide', icon: <FiHelpCircle size={16} /> },
    { id: 2, text: 'Conditions d\'utilisation', icon: null },
    { id: 3, text: 'Politique de confidentialité', icon: null },
    { id: 4, text: 'Nous contacter', icon: null },
  ];

  const socialLinks = [
    { id: 1, icon: <FiLinkedin size={18} />, label: 'LinkedIn' },
    { id: 2, icon: <FiTwitter size={18} />, label: 'Twitter' },
    { id: 3, icon: <FiFacebook size={18} />, label: 'Facebook' },
    { id: 4, icon: <FiInstagram size={18} />, label: 'Instagram' },
  ];

  return (
    <motion.footer 
      className="bg-white mt-auto border-t border-gray-100 py-5 px-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <div className="flex flex-col md:flex-row justify-between items-center">
        <div className="mb-4 md:mb-0">
          <p className="text-gray-500 text-sm">© 2025 GestPro. Tous droits réservés.</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-4 md:mb-0">
          {footerLinks.map((link) => (
            <motion.button
              key={link.id}
              className="text-gray-600 hover:text-[#007BFF] text-sm flex items-center transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {link.icon && <span className="mr-1">{link.icon}</span>}
              {link.text}
            </motion.button>
          ))}
        </div>
        
        <div className="flex space-x-3">
          {socialLinks.map((link) => (
            <motion.button
              key={link.id}
              className="w-8 h-8 rounded-full bg-gray-100 text-gray-600 hover:bg-[#007BFF] hover:text-white flex items-center justify-center transition-colors"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label={link.label}
            >
              {link.icon}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
