import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts';
import { MOCK_VILLAGE_STATS } from '../constants';
import { Users, Home, TrendingUp, AlertCircle } from 'lucide-react';

const COLORS = ['#f97316', '#3b82f6', '#10b981', '#ef4444'];

const Dashboard: React.FC = () => {
  const populationData = [
    { name: 'Male', value: 1260 },
    { name: 'Female', value: 1190 },
  ];

  const budgetData = [
    { name: 'Roads', allocated: 20, spent: 15 },
    { name: 'Water', allocated: 15, spent: 12 },
    { name: 'School', allocated: 10, spent: 8 },
    { name: 'Health', allocated: 12, spent: 4 },
  ];

  return (
    <div className="space-y-6">
      {/* Top Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
            <Users size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Total Population</p>
            <h3 className="text-2xl font-bold text-slate-800">{MOCK_VILLAGE_STATS.population}</h3>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-green-100 text-green-600 rounded-full">
            <Home size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Households</p>
            <h3 className="text-2xl font-bold text-slate-800">{MOCK_VILLAGE_STATS.households}</h3>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-orange-100 text-orange-600 rounded-full">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Budget Utilized</p>
            <h3 className="text-2xl font-bold text-slate-800">{MOCK_VILLAGE_STATS.budgetUtilized}%</h3>
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl shadow-sm border border-slate-100 flex items-center space-x-4">
          <div className="p-3 bg-red-100 text-red-600 rounded-full">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Pending Grievances</p>
            <h3 className="text-2xl font-bold text-slate-800">8</h3>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Population Demographics */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Demographics</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={populationData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {populationData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Budget Utilization */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800 mb-4">Panchayat Budget (Lakhs ₹)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={budgetData}
                margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
              >
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="allocated" fill="#94a3b8" name="Allocated" radius={[4, 4, 0, 0]} />
                <Bar dataKey="spent" fill="#f97316" name="Spent" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Recent Activity / Works */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-semibold text-slate-800">Recent Development Works</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 text-slate-900 font-medium">
              <tr>
                <th className="px-6 py-3">Work Name</th>
                <th className="px-6 py-3">Scheme</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Cost</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50">
                <td className="px-6 py-4">Pond Rejuvenation (Ward 3)</td>
                <td className="px-6 py-4">MGNREGA</td>
                <td className="px-6 py-4"><span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-semibold">Completed</span></td>
                <td className="px-6 py-4">₹2.5 Lakh</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-6 py-4">CC Road Construction</td>
                <td className="px-6 py-4">State Finance</td>
                <td className="px-6 py-4"><span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-semibold">In Progress</span></td>
                <td className="px-6 py-4">₹8.0 Lakh</td>
              </tr>
              <tr className="hover:bg-slate-50">
                <td className="px-6 py-4">Solar Street Lights</td>
                <td className="px-6 py-4">15th Finance</td>
                <td className="px-6 py-4"><span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-semibold">Tendered</span></td>
                <td className="px-6 py-4">₹1.2 Lakh</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
