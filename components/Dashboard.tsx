import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ReliefRequest, Resource, UrgencyLevel, RequestType } from '../types';
import { generateSituationReport } from '../services/geminiService';
import { AlertTriangle, TrendingUp, Package, Activity, RefreshCw } from 'lucide-react';

interface DashboardProps {
  requests: ReliefRequest[];
  resources: Resource[];
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const Dashboard: React.FC<DashboardProps> = ({ requests, resources }) => {
  const [report, setReport] = useState<string>('');
  const [loadingReport, setLoadingReport] = useState(false);

  // Stats
  const criticalCount = requests.filter(r => r.urgency === UrgencyLevel.CRITICAL).length;
  const activeCount = requests.filter(r => r.status !== 'RESOLVED').length;
  const lowStockResources = resources.filter(r => r.quantity < 50).length;

  // Chart Data Preparation
  const typeData = Object.values(RequestType).map(type => ({
    name: type,
    count: requests.filter(r => r.type === type).length
  }));

  const urgencyData = Object.values(UrgencyLevel).map((level, index) => ({
    name: level,
    value: requests.filter(r => r.urgency === level).length,
    color: level === UrgencyLevel.CRITICAL ? '#ef4444' : level === UrgencyLevel.HIGH ? '#f97316' : '#3b82f6'
  }));

  const handleGenerateReport = async () => {
    setLoadingReport(true);
    const result = await generateSituationReport(requests, resources);
    setReport(result);
    setLoadingReport(false);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold text-gray-800">Operational Dashboard</h2>
        <button 
          onClick={handleGenerateReport}
          disabled={loadingReport}
          className="flex items-center gap-2 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 shadow-md"
        >
          {loadingReport ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Activity className="w-4 h-4" />}
          {loadingReport ? 'Generating...' : 'Generate AI Situation Report'}
        </button>
      </div>

      {/* AI Report Section */}
      {report && (
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 border-l-4 border-indigo-500 p-4 rounded-md shadow-sm">
          <h3 className="text-indigo-800 font-semibold mb-2 flex items-center gap-2">
            <TrendingUp className="w-4 h-4" /> AI Strategic Insight
          </h3>
          <p className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">{report}</p>
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-red-100 rounded-full text-red-600">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Critical Requests</p>
            <p className="text-3xl font-bold text-gray-800">{criticalCount}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-blue-100 rounded-full text-blue-600">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Active Operations</p>
            <p className="text-3xl font-bold text-gray-800">{activeCount}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
          <div className="p-3 bg-yellow-100 rounded-full text-yellow-600">
            <Package className="w-6 h-6" />
          </div>
          <div>
            <p className="text-sm text-gray-500 font-medium">Low Stock Alerts</p>
            <p className="text-3xl font-bold text-gray-800">{lowStockResources}</p>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Requests by Type</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={typeData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" tick={{fontSize: 12}} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Urgency Distribution</h3>
          <div className="h-64">
             <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={urgencyData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {urgencyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color || COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
             {urgencyData.map((item, idx) => (
                 <div key={idx} className="flex items-center gap-1 text-xs text-gray-600">
                     <span className="w-2 h-2 rounded-full" style={{backgroundColor: item.color || COLORS[idx]}}></span>
                     {item.name}
                 </div>
             ))}
          </div>
        </div>
      </div>
      
      {/* Recent Resources Table */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Resource Inventory Overview</h3>
          <div className="overflow-x-auto">
              <table className="w-full text-left">
                  <thead>
                      <tr className="border-b border-gray-200 text-gray-500 text-sm">
                          <th className="pb-3 font-medium">Resource Name</th>
                          <th className="pb-3 font-medium">Category</th>
                          <th className="pb-3 font-medium">Quantity</th>
                          <th className="pb-3 font-medium">Location</th>
                          <th className="pb-3 font-medium">Status</th>
                      </tr>
                  </thead>
                  <tbody className="text-sm">
                      {resources.map(res => (
                          <tr key={res.id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                              <td className="py-3 text-gray-800 font-medium">{res.name}</td>
                              <td className="py-3 text-gray-500">
                                  <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">{res.category}</span>
                              </td>
                              <td className="py-3 text-gray-800">{res.quantity} {res.unit}</td>
                              <td className="py-3 text-gray-500">{res.location}</td>
                              <td className="py-3">
                                  {res.quantity < 50 ? (
                                      <span className="text-red-600 bg-red-50 px-2 py-1 rounded text-xs font-semibold">Restock Needed</span>
                                  ) : (
                                      <span className="text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-semibold">Healthy</span>
                                  )}
                              </td>
                          </tr>
                      ))}
                  </tbody>
              </table>
          </div>
      </div>
    </div>
  );
};

export default Dashboard;