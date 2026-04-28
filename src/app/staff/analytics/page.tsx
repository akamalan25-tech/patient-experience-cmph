'use client';

import { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, Legend } from 'recharts';

export default function AnalyticsPage() {
  
  // Dummy data for NPS Trend (6-month)
  const npsData = [
    { month: 'Oct', nps: 0, promoters: 0, passives: 0, detractors: 0 },
    { month: 'Nov', nps: 0, promoters: 0, passives: 0, detractors: 0 },
    { month: 'Dec', nps: 0, promoters: 0, passives: 0, detractors: 0 },
    { month: 'Jan', nps: 0, promoters: 0, passives: 0, detractors: 0 },
    { month: 'Feb', nps: 0, promoters: 0, passives: 0, detractors: 0 },
    { month: 'Mar', nps: 0, promoters: 0, passives: 0, detractors: 0 },
  ];

  // Dummy data for Capture Channels
  const channelData = [
    { name: 'QR Code', value: 0 },
    { name: 'SMS', value: 0 },
    { name: 'Kiosk', value: 0 },
    { name: 'Paper/OCR', value: 0 },
  ];

  // Dummy data for Beryl Domains Heatmap (Unit vs Domain Score)
  const heatmapData = [
    { unit: 'MIU', communication: 0, empathy: 0, environment: 0 },
    { unit: 'OPD', communication: 0, empathy: 0, environment: 0 },
    { unit: 'Endoscopy', communication: 0, empathy: 0, environment: 0 },
    { unit: 'Daycare', communication: 0, empathy: 0, environment: 0 },
    { unit: 'SDU', communication: 0, empathy: 0, environment: 0 },
  ];

  // Helper to determine cell color based on score
  const getScoreColor = (score: number) => {
    if (score === 0) return 'bg-slate-100 text-slate-400';
    if (score >= 90) return 'bg-emerald-500 text-white';
    if (score >= 80) return 'bg-emerald-300 text-teal-900';
    if (score >= 70) return 'bg-amber-300 text-amber-900';
    return 'bg-rose-400 text-white';
  };

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) {
    return (
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Analytics & Reporting</h1>
            <p className="text-slate-500">NPS trends, domain scores, and collection channels.</p>
          </div>
        </div>
        <div className="animate-pulse space-y-6">
          <div className="h-64 bg-slate-200 rounded-xl w-full"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Analytics & Reporting</h1>
          <p className="text-slate-500">NPS trends, domain scores, and collection channels.</p>
        </div>
        <button className="px-4 py-2 bg-primary text-white font-medium rounded-lg shadow-sm hover:bg-teal-700">
          Export PDF Report
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* NPS Trend Chart */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">6-Month NPS Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={npsData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b'}} domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line type="monotone" dataKey="nps" stroke="#008080" strokeWidth={3} dot={{r: 4, fill: '#008080'}} activeDot={{r: 6}} name="Net Promoter Score" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Capture Channels */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-800 mb-6">Response Volume by Channel</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={channelData} layout="vertical" margin={{ left: 20 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} tick={{fill: '#64748b'}} />
                <Tooltip cursor={{fill: '#f1f5f9'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                <Bar dataKey="value" fill="#0ea5e9" radius={[0, 4, 4, 0]} barSize={24} name="% of Total Responses" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Beryl Domain Heatmap */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-slate-800">Beryl Domain Heatmap</h3>
          <p className="text-sm text-slate-500 mt-1">Average scores (0-100) across key patient experience domains by unit.</p>
        </div>
        <div className="p-6 overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead>
              <tr>
                <th className="pb-4 font-semibold text-slate-600">Unit</th>
                <th className="pb-4 font-semibold text-slate-600 text-center">Communication</th>
                <th className="pb-4 font-semibold text-slate-600 text-center">Empathy</th>
                <th className="pb-4 font-semibold text-slate-600 text-center">Environment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {heatmapData.map((row) => (
                <tr key={row.unit}>
                  <td className="py-4 font-medium text-slate-800">{row.unit}</td>
                  <td className="py-2 px-1">
                    <div className={`py-3 text-center rounded-md font-bold ${getScoreColor(row.communication)}`}>
                      {row.communication}%
                    </div>
                  </td>
                  <td className="py-2 px-1">
                    <div className={`py-3 text-center rounded-md font-bold ${getScoreColor(row.empathy)}`}>
                      {row.empathy}%
                    </div>
                  </td>
                  <td className="py-2 px-1">
                    <div className={`py-3 text-center rounded-md font-bold ${getScoreColor(row.environment)}`}>
                      {row.environment}%
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
