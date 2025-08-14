import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUp, FiArrowDown, FiUsers, FiFileText, FiCreditCard, FiBarChart2 } from 'react-icons/fi';

interface StatsCardProps {
  title: string;
  value: string;
  change: number;
  icon: React.ReactNode;
  delay: number;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, change, icon, delay }) => {
  const isPositive = change >= 0;

  return (
    <motion.div
      className="bg-white rounded-xl shadow-md p-6 flex flex-col hover:shadow-lg transition-shadow duration-300"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-gray-500 text-sm font-medium">{title}</h3>
          <p className="text-2xl font-bold text-gray-800 mt-1">{value}</p>
        </div>
        <div className={`p-3 rounded-lg ${isPositive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-500'}`}>
          {icon}
        </div>
      </div>
      
      <div className="flex items-center mt-2">
        <span className={`inline-flex items-center ${isPositive ? 'text-green-600' : 'text-red-500'} text-sm font-medium`}>
          {isPositive ? <FiArrowUp className="mr-1" /> : <FiArrowDown className="mr-1" />}
          {Math.abs(change)}%
        </span>
        <span className="text-gray-500 text-sm ml-2">depuis le mois dernier</span>
      </div>
    </motion.div>
  );
};

const StatsWidget: React.FC = () => {
  const stats = [
    {
      id: 1,
      title: "Nouveaux clients",
      value: "47",
      change: 12.5,
      icon: <FiUsers size={20} />,
      delay: 0.1
    },
    {
      id: 2,
      title: "Devis en cours",
      value: "28",
      change: 5.3,
      icon: <FiFileText size={20} />,
      delay: 0.2
    },
    {
      id: 3,
      title: "Factures impayées",
      value: "9",
      change: -3.2,
      icon: <FiCreditCard size={20} />,
      delay: 0.3
    },
    {
      id: 4,
      title: "Revenu mensuel",
      value: "42 580 €",
      change: 8.7,
      icon: <FiBarChart2 size={20} />,
      delay: 0.4
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <StatsCard
          key={stat.id}
          title={stat.title}
          value={stat.value}
          change={stat.change}
          icon={stat.icon}
          delay={stat.delay}
        />
      ))}
    </div>
  );
};

export default StatsWidget;
