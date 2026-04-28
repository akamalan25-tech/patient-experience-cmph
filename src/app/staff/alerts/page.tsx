'use client';

import { useState, useEffect } from 'react';
import { AlertTriangle, ShieldAlert, CheckCircle2, Search, ChevronDown, ChevronUp, MessageSquare, Clock } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Alert = {
  id: string;
  severity: 'critical' | 'warning' | 'info';
  message: string;
  status: string;
  created_at: string;
  responses: {
    id: string;
    patient_name: string | null;
    domain_scores: any;
    units: { name: string } | null;
  } | null;
};

export default function StaffAlerts() {
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'all' | 'critical' | 'warning' | 'info'>('all');
  const [expandedAlert, setExpandedAlert] = useState<string | null>(null);
  const [noteText, setNoteText] = useState('');

  useEffect(() => {
    fetchAlerts();
  }, []);

  async function fetchAlerts() {
    setLoading(true);
    const { data } = await supabase
      .from('alerts')
      .select(`
        id, severity, message, status, created_at,
        responses ( id, patient_name, domain_scores, units ( name ) )
      `)
      .order('created_at', { ascending: false });
    
    if (data) {
      // @ts-ignore - Supabase types can be tricky with nested joins
      setAlerts(data as Alert[]);
    }
    setLoading(false);
  }

  const handleResolve = async (id: string) => {
    await supabase.from('alerts').update({ status: 'resolved' }).eq('id', id);
    // Optimistic update
    setAlerts(alerts.map(a => a.id === id ? { ...a, status: 'resolved' } : a));
    setExpandedAlert(null);
  };

  const handleAddNote = async (id: string) => {
    if (!noteText.trim()) return;
    // In a full implementation, this would save to an 'alert_notes' table
    // For now, we resolve the alert with the note added locally
    await handleResolve(id);
    setNoteText('');
  };

  const criticalCount = alerts.filter(a => a.severity === 'critical' && a.status === 'open').length;
  const warningCount = alerts.filter(a => a.severity === 'warning' && a.status === 'open').length;
  const infoCount = alerts.filter(a => a.severity === 'info' && a.status === 'open').length;

  const filteredAlerts = alerts.filter(a => {
    if (activeFilter !== 'all' && a.severity !== activeFilter) return false;
    return a.status === 'open'; // Default to open, or add toggle later
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Governance Alerts</h1>
        <p className="text-slate-500">Automated alerts based on feedback thresholds and NLP.</p>
      </div>

      {/* Severity Tiers Overview - Clickable */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button 
          onClick={() => setActiveFilter(activeFilter === 'critical' ? 'all' : 'critical')}
          className={`text-left border rounded-xl p-4 flex items-start gap-4 transition-all ${
            activeFilter === 'critical' ? 'bg-rose-100 border-rose-300 ring-2 ring-rose-500' : 'bg-rose-50 border-rose-100 hover:bg-rose-100/50'
          }`}
        >
          <div className="p-2 bg-rose-100 rounded-lg text-rose-600 mt-1">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-rose-900">Critical Alerts</h3>
            <p className="text-sm text-rose-700 mt-1">Patient safety flags, negative keywords.</p>
            <p className="text-2xl font-bold text-rose-900 mt-2">{criticalCount}</p>
          </div>
        </button>

        <button 
          onClick={() => setActiveFilter(activeFilter === 'warning' ? 'all' : 'warning')}
          className={`text-left border rounded-xl p-4 flex items-start gap-4 transition-all ${
            activeFilter === 'warning' ? 'bg-amber-100 border-amber-300 ring-2 ring-amber-500' : 'bg-amber-50 border-amber-100 hover:bg-amber-100/50'
          }`}
        >
          <div className="p-2 bg-amber-100 rounded-lg text-amber-600 mt-1">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-amber-900">Warnings</h3>
            <p className="text-sm text-amber-700 mt-1">NPS threshold drops, detractors.</p>
            <p className="text-2xl font-bold text-amber-900 mt-2">{warningCount}</p>
          </div>
        </button>

        <button 
          onClick={() => setActiveFilter(activeFilter === 'info' ? 'all' : 'info')}
          className={`text-left border rounded-xl p-4 flex items-start gap-4 transition-all ${
            activeFilter === 'info' ? 'bg-blue-100 border-blue-300 ring-2 ring-blue-500' : 'bg-blue-50 border-blue-100 hover:bg-blue-100/50'
          }`}
        >
          <div className="p-2 bg-blue-100 rounded-lg text-blue-600 mt-1">
            <Search className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-blue-900">Insights</h3>
            <p className="text-sm text-blue-700 mt-1">Repeated themes, volume spikes.</p>
            <p className="text-2xl font-bold text-blue-900 mt-2">{infoCount}</p>
          </div>
        </button>
      </div>

      {/* Alerts Feed */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
          <h2 className="font-semibold text-slate-800">
            {activeFilter === 'all' ? 'All Action Required' : `${activeFilter.charAt(0).toUpperCase() + activeFilter.slice(1)} Alerts`}
          </h2>
          {loading && <span className="text-sm text-slate-500 animate-pulse">Refreshing...</span>}
        </div>
        
        <div className="divide-y divide-slate-100">
          {!loading && filteredAlerts.length === 0 ? (
            <div className="p-8 text-center text-slate-500 flex flex-col items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-400 mb-3" />
              <p>No open {activeFilter !== 'all' ? activeFilter : ''} alerts at this time.</p>
            </div>
          ) : (
            filteredAlerts.map(alert => {
              const isExpanded = expandedAlert === alert.id;
              const unitName = alert.responses?.units?.name || 'Unknown Unit';
              const patientName = alert.responses?.patient_name || 'Anonymous Patient';
              const openText = alert.responses?.domain_scores?.openText || {};
              const didWell = openText.didWell;
              const couldImprove = openText.couldImprove;
              const otherComments = openText.otherComments;

              return (
                <div key={alert.id} className="transition-colors hover:bg-slate-50/50">
                  {/* Alert Header (Clickable) */}
                  <div 
                    className="p-6 flex items-start gap-4 cursor-pointer"
                    onClick={() => setExpandedAlert(isExpanded ? null : alert.id)}
                  >
                    {alert.severity === 'critical' ? (
                      <ShieldAlert className="w-6 h-6 text-rose-500 mt-1 flex-shrink-0" />
                    ) : alert.severity === 'warning' ? (
                      <AlertTriangle className="w-6 h-6 text-amber-500 mt-1 flex-shrink-0" />
                    ) : (
                      <Search className="w-6 h-6 text-blue-500 mt-1 flex-shrink-0" />
                    )}
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-semibold text-slate-900">{unitName}</h3>
                        <span className="text-xs text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {new Date(alert.created_at).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-slate-600 text-sm">{alert.message}</p>
                      
                      {!isExpanded && (
                        <p className="text-primary text-xs font-medium mt-2 flex items-center gap-1">
                          View Details <ChevronDown className="w-3 h-3" />
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Expanded Detail Panel */}
                  {isExpanded && (
                    <div className="px-6 pb-6 pt-2 ml-14 border-t border-slate-100 bg-slate-50/50">
                      <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Feedback Details from {patientName}</h4>
                      
                      <div className="space-y-3 mb-6">
                        {didWell && (
                          <div className="bg-white p-3 rounded border border-slate-200">
                            <p className="text-xs font-semibold text-emerald-600 mb-1">Did Well</p>
                            <p className="text-sm text-slate-700">"{didWell}"</p>
                          </div>
                        )}
                        {couldImprove && (
                          <div className="bg-white p-3 rounded border border-rose-100">
                            <p className="text-xs font-semibold text-rose-600 mb-1">Could Improve</p>
                            <p className="text-sm text-slate-700">"{couldImprove}"</p>
                          </div>
                        )}
                        {otherComments && (
                          <div className="bg-white p-3 rounded border border-slate-200">
                            <p className="text-xs font-semibold text-slate-600 mb-1">Other Comments</p>
                            <p className="text-sm text-slate-700">"{otherComments}"</p>
                          </div>
                        )}
                        {!didWell && !couldImprove && !otherComments && (
                          <p className="text-sm text-slate-500 italic">No text feedback provided.</p>
                        )}
                      </div>

                      {/* Action Area */}
                      <div className="bg-white p-4 rounded-lg border border-slate-200 space-y-3">
                        <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                          <MessageSquare className="w-4 h-4 text-slate-400" />
                          Action Notes
                        </label>
                        <textarea 
                          className="w-full text-sm border border-slate-200 rounded-md p-2 outline-none focus:ring-2 focus:ring-primary focus:border-transparent min-h-[80px]"
                          placeholder="Document follow-up actions taken..."
                          value={noteText}
                          onChange={(e) => setNoteText(e.target.value)}
                        />
                        <div className="flex justify-end gap-2 pt-2">
                          <button 
                            className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                            onClick={() => setExpandedAlert(null)}
                          >
                            Close
                          </button>
                          <button 
                            className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-teal-700 rounded-lg shadow flex items-center gap-2 transition-colors"
                            onClick={() => handleAddNote(alert.id)}
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            Resolve Alert
                          </button>
                        </div>
                      </div>

                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

    </div>
  );
}
