import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiClock, FiFile, FiDollarSign, FiUserPlus, FiCalendar } from 'react-icons/fi';

const ActivityFeed: React.FC = () => {
  const activities = [
    {
      id: 1,
      icon: <FiUserPlus />,
      iconBg: 'bg-blue-100 text-blue-600',
      title: 'Nouveau client ajouté',
      description: 'Sophie Martin a été ajoutée à la base clients',
      time: 'Il y a 35 minutes'
    },
    {
      id: 2,
      icon: <FiFile />,
      iconBg: 'bg-purple-100 text-purple-600',
      title: 'Devis créé',
      description: 'Devis #D-2025-126 pour Thomas Dubois',
      time: 'Il y a 1 heure'
    },
    {
      id: 3,
      icon: <FiDollarSign />,
      iconBg: 'bg-green-100 text-green-600',
      title: 'Paiement reçu',
      description: 'Facture #F-2025-089 payée (3200€)',
      time: 'Il y a 3 heures'
    },
    {
      id: 4,
      icon: <FiUserPlus />,
      iconBg: 'bg-blue-100 text-blue-600',
      title: 'Nouveau prospect enregistré',
      description: 'Lucas Bernard via le formulaire de contact',
      time: 'Il y a 5 heures'
    },
  ];

  const tasks = [
    {
      id: 1,
      title: 'Relancer le devis #D-2025-119',
      dueDate: "Aujourd'hui",
      status: 'urgent',
      icon: <FiClock />,
    },
    {
      id: 2,
      title: 'Finaliser facture pour Julie Legrand',
      dueDate: "Aujourd'hui",
      status: 'normal',
      icon: <FiFile />,
    },
    {
      id: 3,
      title: 'Rendez-vous avec Emma Petit',
      dueDate: "Demain, 14:00",
      status: 'normal',
      icon: <FiCalendar />,
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <motion.div 
        className="bg-white rounded-xl shadow-md overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.4 }}
      >
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800">Activité Récente</h2>
          <p className="text-gray-500 text-sm mt-1">Dernières actions réalisées</p>
        </div>

        <motion.div 
          className="p-6 space-y-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {activities.map((activity) => (
            <motion.div 
              key={activity.id} 
              className="flex"
              variants={itemVariants}
            >
              <div className={`flex-shrink-0 w-10 h-10 rounded-full ${activity.iconBg} flex items-center justify-center`}>
                {activity.icon}
              </div>
              <div className="ml-4 flex-1">
                <div className="flex justify-between">
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                  <span className="text-xs text-gray-500">{activity.time}</span>
                </div>
                <p className="text-sm text-gray-600 mt-1">{activity.description}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
          <button className="text-[#007BFF] hover:text-[#0056b3] text-sm font-medium">
            Voir toutes les activités
          </button>
        </div>
      </motion.div>

      <motion.div 
        className="bg-white rounded-xl shadow-md overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.4 }}
      >
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-semibold text-gray-800">Tâches à venir</h2>
          <p className="text-gray-500 text-sm mt-1">Prochaines actions à réaliser</p>
        </div>

        <motion.div 
          className="p-6 space-y-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {tasks.map((task) => (
            <motion.div 
              key={task.id}
              className={`p-4 rounded-lg border ${
                task.status === 'urgent' ? 'border-red-200 bg-red-50' : 'border-gray-200'
              }`}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    task.status === 'urgent' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'
                  }`}>
                    {task.icon}
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-900">{task.title}</p>
                    <p className="text-xs text-gray-500 mt-1">Échéance: {task.dueDate}</p>
                  </div>
                </div>
                <button className="p-2 rounded-full hover:bg-gray-100">
                  <FiCheck className="text-gray-400 hover:text-green-500" />
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
          <button className="text-[#007BFF] hover:text-[#0056b3] text-sm font-medium">
            Voir toutes les tâches
          </button>
          <button className="bg-[#007BFF] hover:bg-[#0056b3] text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors shadow-sm">
            Nouvelle tâche
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default ActivityFeed;
