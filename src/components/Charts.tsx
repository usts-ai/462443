import React from 'react';
import { motion } from 'framer-motion';
import { 
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

const revenueData = [
  { name: 'Jan', value: 28000 },
  { name: 'Fév', value: 32000 },
  { name: 'Mar', value: 27000 },
  { name: 'Avr', value: 35000 },
  { name: 'Mai', value: 37500 },
  { name: 'Juin', value: 42580 }
];

const clientsData = [
  { name: 'Jan', nouveaux: 30, actifs: 120 },
  { name: 'Fév', nouveaux: 35, actifs: 140 },
  { name: 'Mar', nouveaux: 28, actifs: 150 },
  { name: 'Avr', nouveaux: 42, actifs: 170 },
  { name: 'Mai', nouveaux: 39, actifs: 185 },
  { name: 'Juin', nouveaux: 47, actifs: 210 }
];

const invoiceStatusData = [
  { name: 'Payées', value: 78 },
  { name: 'En attente', value: 15 },
  { name: 'En retard', value: 7 }
];

const COLORS = ['#40E0D0', '#FFBB28', '#FF8042'];

const RevenueChart = () => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-md p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.4 }}
    >
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Revenu Mensuel</h2>
        <p className="text-gray-500 text-sm">Évolution sur les 6 derniers mois</p>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={revenueData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#007BFF" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#007BFF" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" stroke="#888888" />
            <YAxis stroke="#888888" tickFormatter={(value) => `${value / 1000}k €`} />
            <Tooltip 
              formatter={(value) => [`${value} €`, 'Revenu']}
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}
            />
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="#007BFF" 
              fillOpacity={1} 
              fill="url(#colorRevenue)" 
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

const ClientsChart = () => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-md p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.4 }}
    >
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Évolution Clients</h2>
        <p className="text-gray-500 text-sm">Nouveaux clients vs Clients actifs</p>
      </div>
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart 
            data={clientsData}
            margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="name" stroke="#888888" />
            <YAxis stroke="#888888" />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}
            />
            <Legend />
            <Bar dataKey="nouveaux" name="Nouveaux clients" fill="#7B1FA2" radius={[4, 4, 0, 0]} />
            <Bar dataKey="actifs" name="Clients actifs" fill="#40E0D0" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

const InvoiceStatusChart = () => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-md p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.4 }}
    >
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-gray-800">Statut des Factures</h2>
        <p className="text-gray-500 text-sm">Répartition par état</p>
      </div>
      <div className="h-64 flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={invoiceStatusData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              fill="#8884d8"
              paddingAngle={5}
              dataKey="value"
              label={({name, percent}) => `${name} ${percent ? (percent * 100).toFixed(0) : 0}%`}
            >
              {invoiceStatusData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => [`${value}%`, 'Proportion']} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
};

const Charts: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <RevenueChart />
      <ClientsChart />
      <InvoiceStatusChart />
    </div>
  );
};

export default Charts;
