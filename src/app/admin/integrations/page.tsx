'use client';

import { Database, Link as LinkIcon, RefreshCw, Key, CheckCircle2 } from 'lucide-react';

export default function IntegrationsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Data Integrations</h1>
        <p className="text-slate-500">Connect the Patient Experience Portal to hospital reporting systems.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Power BI Card */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-[#F2C811]/10 flex items-center justify-center border border-[#F2C811]/20">
                <Database className="w-6 h-6 text-[#D9B000]" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">Microsoft Power BI</h2>
                <p className="text-sm text-slate-500">Direct SQL Connector</p>
              </div>
            </div>
            <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3" /> Connected
            </span>
          </div>
          <p className="text-sm text-slate-600 mb-6 flex-1">
            Stream live NPS scores and domain metrics directly into your hospital's central Power BI dashboards via Supabase direct connection.
          </p>
          <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
            <span className="text-xs text-slate-400 font-mono">Last synced: 2 mins ago</span>
            <button className="text-sm font-medium text-slate-700 hover:text-slate-900 flex items-center gap-2">
              <RefreshCw className="w-4 h-4" /> Sync Now
            </button>
          </div>
        </div>

        {/* EHR Connection Card */}
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center border border-blue-100">
                <LinkIcon className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h2 className="font-bold text-slate-900">EHR System (Epic/Cerner)</h2>
                <p className="text-sm text-slate-500">HL7 / FHIR API</p>
              </div>
            </div>
            <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full">
              Disconnected
            </span>
          </div>
          <p className="text-sm text-slate-600 mb-6 flex-1">
            Link patient feedback responses directly to patient records in your Electronic Health Record system to view experience metrics alongside clinical outcomes.
          </p>
          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-teal-700 transition-colors">
              Configure Connection
            </button>
          </div>
        </div>

      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <h3 className="font-bold text-slate-800 mb-4 flex items-center gap-2">
          <Key className="w-5 h-5 text-slate-400" />
          API Access Tokens
        </h3>
        <p className="text-sm text-slate-600 mb-6">
          Generate secure tokens for custom integrations with hospital data warehouses.
        </p>
        
        <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 flex justify-between items-center">
          <div>
            <p className="font-medium text-slate-800 text-sm">Read-Only Analytics Token</p>
            <p className="text-xs text-slate-500 mt-1">Created Oct 12, 2025 • Never expires</p>
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-md hover:bg-slate-50">
              Revoke
            </button>
            <button className="px-3 py-1.5 bg-white border border-slate-200 text-slate-700 text-sm font-medium rounded-md hover:bg-slate-50">
              Copy
            </button>
          </div>
        </div>
        
        <button className="mt-4 text-sm font-medium text-primary hover:text-teal-700">
          + Generate New Token
        </button>
      </div>

    </div>
  );
}
