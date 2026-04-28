'use client';

import { ShieldAlert, Trash2, UserX, FileText, ToggleLeft, ToggleRight } from 'lucide-react';
import { useState } from 'react';

export default function GDPRPage() {
  const [retentionMonths, setRetentionMonths] = useState(24);
  const [autoAnonymize, setAutoAnonymize] = useState(true);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">GDPR & Compliance Controls</h1>
        <p className="text-slate-500">Manage data retention, anonymization, and subject access requests (SAR).</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Data Retention Policy */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
              <FileText className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-slate-800">Data Retention Policy</h2>
          </div>
          <p className="text-sm text-slate-600 mb-6">
            Configure how long identifiable patient feedback is kept before being automatically deleted.
          </p>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm font-semibold text-slate-700 block mb-2">Retention Period (Months)</label>
              <select 
                value={retentionMonths} 
                onChange={(e) => setRetentionMonths(Number(e.target.value))}
                className="w-full border border-slate-300 rounded-lg p-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              >
                <option value={12}>12 Months</option>
                <option value={24}>24 Months (Standard)</option>
                <option value={36}>36 Months</option>
                <option value={60}>60 Months</option>
              </select>
            </div>
            <div className="pt-2">
              <button className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-teal-700 transition-colors w-full">
                Update Retention Policy
              </button>
            </div>
          </div>
        </div>

        {/* Anonymization Settings */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-slate-100 rounded-lg text-slate-600">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-slate-800">Auto-Anonymization</h2>
          </div>
          <p className="text-sm text-slate-600 mb-6">
            Automatically strip Personally Identifiable Information (PII) from feedback once the retention period ends, keeping the NPS score and sentiment for historical reporting.
          </p>
          
          <div className="flex items-center justify-between p-4 bg-slate-50 border border-slate-200 rounded-lg mb-4">
            <div>
              <p className="font-semibold text-slate-800 text-sm">Enable Auto-Anonymization</p>
              <p className="text-xs text-slate-500 mt-1">Converts "John Doe" to "Anonymous" instead of deleting.</p>
            </div>
            <button 
              onClick={() => setAutoAnonymize(!autoAnonymize)}
              className={`${autoAnonymize ? 'text-primary' : 'text-slate-400'} transition-colors`}
            >
              {autoAnonymize ? <ToggleRight className="w-10 h-10" /> : <ToggleLeft className="w-10 h-10" />}
            </button>
          </div>
        </div>

      </div>

      {/* Manual Subject Access Requests */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h3 className="font-bold text-slate-800 mb-2 border-b border-slate-100 pb-4">Subject Access Requests (SAR)</h3>
        <p className="text-sm text-slate-600 mb-6">
          Execute manual "Right to be Forgotten" requests if a patient contacts the hospital asking to remove their feedback data.
        </p>

        <div className="flex items-end gap-4 bg-slate-50 p-4 rounded-lg border border-slate-200">
          <div className="flex-1">
            <label className="text-sm font-semibold text-slate-700 block mb-1">Search by Patient Phone Number</label>
            <input 
              type="text" 
              placeholder="+353 8X XXX XXXX" 
              className="w-full border border-slate-300 rounded-lg p-2 text-sm outline-none focus:border-primary"
            />
          </div>
          <button className="px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition-colors">
            Find Records
          </button>
          <button className="px-4 py-2 bg-rose-600 text-white text-sm font-medium rounded-lg hover:bg-rose-700 transition-colors flex items-center gap-2">
            <Trash2 className="w-4 h-4" />
            Delete All Patient Data
          </button>
        </div>
        
        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-amber-900">Warning: Deletion is Permanent</p>
            <p className="text-xs text-amber-800 mt-1">
              Executing a manual deletion via SAR completely purges the record from Supabase. It cannot be recovered and will remove the score from your historical NPS calculations.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
