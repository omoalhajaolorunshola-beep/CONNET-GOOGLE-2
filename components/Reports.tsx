import React from 'react';
import { PieChart, BarChart, Download } from 'lucide-react';

const Reports: React.FC = () => {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">Reports</h1>
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-semibold">RSVP vs. Actual</h2>
          <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
            <PieChart className="w-16 h-16 text-gray-400" />
          </div>
        </div>
        <div className="bg-white p-4 rounded-lg shadow">
          <h2 className="text-lg font-semibold">Family Attendance</h2>
          <div className="w-full h-64 bg-gray-200 rounded-lg flex items-center justify-center">
            <BarChart className="w-16 h-16 text-gray-400" />
          </div>
        </div>
      </div>
      <div className="mt-8 flex space-x-4">
        <button className="flex items-center px-4 py-2 bg-blue-500 text-white rounded-lg">
          <Download className="w-5 h-5 mr-2" />
          Export RSVP List
        </button>
        <button className="flex items-center px-4 py-2 bg-green-500 text-white rounded-lg">
          <Download className="w-5 h-5 mr-2" />
          Export Attendance List
        </button>
      </div>
    </div>
  );
};

export default Reports;
