import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMoreVertical, FiPhone, FiMail, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

interface TableRowData {
  id: number;
  name: string;
  email: string;
  phone: string;
  status: 'client' | 'prospect';
  date: string;
  value: string;
}

const RecentTable: React.FC = () => {
  const [activeDropdown, setActiveDropdown] = useState<number | null>(null);
  
  const recentData: TableRowData[] = [
    { id: 1, name: 'Sophie Martin', email: 'sophie.martin@example.com', phone: '06 12 34 56 78', status: 'client', date: '14/08/2025', value: '1 850 €' },
    { id: 2, name: 'Thomas Dubois', email: 'thomas.dubois@example.com', phone: '07 23 45 67 89', status: 'prospect', date: '13/08/2025', value: '2 500 €' },
    { id: 3, name: 'Julie Legrand', email: 'julie.legrand@example.com', phone: '06 34 56 78 90', status: 'client', date: '12/08/2025', value: '3 200 €' },
    { id: 4, name: 'Lucas Bernard', email: 'lucas.bernard@example.com', phone: '07 45 67 89 01', status: 'prospect', date: '11/08/2025', value: '1 750 €' },
    { id: 5, name: 'Emma Petit', email: 'emma.petit@example.com', phone: '06 56 78 90 12', status: 'client', date: '10/08/2025', value: '4 100 €' },
  ];

  const toggleDropdown = (id: number) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      className="bg-white rounded-xl shadow-md overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.4 }}
    >
      <div className="p-6 border-b border-gray-100">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-800">Prospects & Clients Récents</h2>
            <p className="text-gray-500 text-sm mt-1">Liste des derniers contacts enregistrés</p>
          </div>
          <button className="px-4 py-2 bg-[#007BFF] hover:bg-[#0056b3] text-white rounded-lg text-sm font-medium transition duration-300 shadow-sm hover:shadow">
            Voir tous
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <motion.table 
          className="w-full"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <thead className="bg-gray-50">
            <tr>
              <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">Client/Prospect</th>
              <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">Contact</th>
              <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
              <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
              <th className="text-left py-4 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">Valeur</th>
              <th className="text-right py-4 px-6 text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {recentData.map((row) => (
              <motion.tr 
                key={row.id}
                variants={item}
                className="hover:bg-gray-50 transition-colors"
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-[#007BFF] bg-opacity-10 text-[#007BFF] flex items-center justify-center font-medium">
                      {row.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{row.name}</div>
                      <div className="text-xs text-gray-500">{row.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex space-x-2">
                    <button className="p-1 rounded-full hover:bg-gray-100 text-gray-600">
                      <FiPhone size={16} />
                    </button>
                    <button className="p-1 rounded-full hover:bg-gray-100 text-gray-600">
                      <FiMail size={16} />
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {row.status === 'client' ? (
                    <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                      <FiCheckCircle className="mr-1" /> Client
                    </span>
                  ) : (
                    <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                      <FiAlertCircle className="mr-1" /> Prospect
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{row.date}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.value}</td>
                <td className="px-6 py-4 whitespace-nowrap text-right">
                  <div className="relative">
                    <button 
                      onClick={() => toggleDropdown(row.id)}
                      className="p-2 rounded-full hover:bg-gray-100 text-gray-600"
                    >
                      <FiMoreVertical />
                    </button>
                    
                    {activeDropdown === row.id && (
                      <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute right-0 z-10 mt-2 w-48 bg-white rounded-md shadow-lg border border-gray-100"
                      >
                        <div className="py-1">
                          <button className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            Voir les détails
                          </button>
                          <button className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            Créer un devis
                          </button>
                          <button className="w-full text-left block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                            Créer une facture
                          </button>
                          <button className="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-gray-50">
                            Supprimer
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </motion.table>
      </div>
    </motion.div>
  );
};

export default RecentTable;
