'use client';

import { useState, useEffect } from 'react';
import { Filter, Search, ArrowUpRight, MessageSquare, Clock } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Response = {
  id: string;
  unit_id: string;
  nps_score: number;
  status: string;
  created_at: string;
  patient_name: string | null;
  domain_scores: any;
  units: { name: string } | null;
};

type Unit = { id: string; name: string };

export default function StaffInbox() {
  const [filterUnit, setFilterUnit] = useState('all');
  const [filterNps, setFilterNps] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  const [responses, setResponses] = useState<Response[]>([]);
  const [units, setUnits] = useState<Unit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      // Fetch Units
      const { data: unitsData } = await supabase.from('units').select('id, name');
      if (unitsData) setUnits(unitsData);

      // Fetch Responses
      const { data: responsesData, error } = await supabase
        .from('responses')
        .select('id, unit_id, nps_score, status, created_at, patient_name, domain_scores, units(name)')
        .order('created_at', { ascending: false });

      if (responsesData) {
        setResponses(responsesData as unknown as Response[]);
      }
      setLoading(false);
    }
    fetchData();
  }, []);

  const getFilteredResponses = () => {
    return responses.filter(r => {
      // Unit filter
      if (filterUnit !== 'all' && r.unit_id !== filterUnit) return false;
      
      // NPS Filter
      if (filterNps === 'promoters' && (r.nps_score < 9 || r.nps_score === null)) return false;
      if (filterNps === 'passives' && (r.nps_score < 7 || r.nps_score > 8 || r.nps_score === null)) return false;
      if (filterNps === 'detractors' && (r.nps_score > 6 || r.nps_score === null)) return false;

      // Search filter
      if (searchQuery) {
        const text = ((r.domain_scores?.openText?.didWell || '') + ' ' + (r.domain_scores?.openText?.couldImprove || '')).toLowerCase();
        if (!text.includes(searchQuery.toLowerCase())) return false;
      }

      return true;
    });
  };

  const filteredResponses = getFilteredResponses();
  const openActionItems = filteredResponses.filter(r => r.status === 'open').length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Feedback Inbox</h1>
          <p className="text-slate-500">Review and action live patient feedback.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 font-medium rounded-lg shadow-sm hover:bg-slate-50 flex items-center gap-2">
            <ArrowUpRight className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-4 items-center">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input 
              type="text" 
              placeholder="Search feedback..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-primary outline-none w-64"
            />
          </div>
          
          <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
            <Filter className="w-4 h-4 text-slate-400" />
            <select 
              value={filterUnit}
              onChange={(e) => setFilterUnit(e.target.value)}
              className="py-2 pr-8 pl-3 border-transparent bg-slate-50 rounded-md text-sm font-medium text-slate-700 focus:ring-0 cursor-pointer"
            >
              <option value="all">All Units</option>
              {units.map(u => (
                <option key={u.id} value={u.id}>{u.name}</option>
              ))}
            </select>

            <select 
              value={filterNps}
              onChange={(e) => setFilterNps(e.target.value)}
              className="py-2 pr-8 pl-3 border-transparent bg-slate-50 rounded-md text-sm font-medium text-slate-700 focus:ring-0 cursor-pointer"
            >
              <option value="all">All NPS Scores</option>
              <option value="promoters">Promoters (9-10)</option>
              <option value="passives">Passives (7-8)</option>
              <option value="detractors">Detractors (0-6)</option>
            </select>
          </div>
        </div>

        <div className="flex gap-2">
          {openActionItems > 0 && (
            <span className="px-3 py-1 bg-teal-50 text-teal-700 text-xs font-bold rounded-full border border-teal-100 flex items-center">
              {openActionItems} Open Items
            </span>
          )}
        </div>
      </div>

      {/* Inbox List */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider w-1/4">Details</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider w-1/2">Feedback</th>
              <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase tracking-wider w-1/4">Status & Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {loading ? (
               <tr>
                 <td colSpan={3} className="p-12 text-center text-slate-500 animate-pulse">Loading responses...</td>
               </tr>
            ) : filteredResponses.length === 0 ? (
               <tr>
                 <td colSpan={3} className="p-12 text-center text-slate-500">No matching feedback found.</td>
               </tr>
            ) : filteredResponses.map((fb) => (
              <tr key={fb.id} className="hover:bg-slate-50 transition-colors group">
                <td className="px-6 py-4 align-top">
                  <div className="space-y-1">
                    {fb.nps_score !== null && (
                      <span className={`inline-block px-2 py-1 rounded text-xs font-bold ${
                        fb.nps_score >= 9 ? 'bg-emerald-100 text-emerald-800' :
                        fb.nps_score >= 7 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        NPS: {fb.nps_score}
                      </span>
                    )}
                    <p className="text-sm font-medium text-slate-900 mt-2">{fb.units?.name || 'Unknown Unit'}</p>
                    <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                      <Clock className="w-3 h-3" />
                      {new Date(fb.created_at).toLocaleDateString()}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{fb.patient_name || 'Anonymous'}</p>
                  </div>
                </td>
                <td className="px-6 py-4 align-top">
                  <div className="space-y-3">
                    {fb.domain_scores?.openText?.didWell && (
                      <div>
                        <span className="text-xs font-semibold text-slate-400 uppercase">Did Well</span>
                        <p className="text-sm text-slate-700 leading-relaxed">"{fb.domain_scores.openText.didWell}"</p>
                      </div>
                    )}
                    {fb.domain_scores?.openText?.couldImprove && (
                      <div>
                        <span className="text-xs font-semibold text-slate-400 uppercase">Could Improve</span>
                        <p className="text-sm text-slate-700 leading-relaxed">"{fb.domain_scores.openText.couldImprove}"</p>
                      </div>
                    )}
                    {!fb.domain_scores?.openText?.didWell && !fb.domain_scores?.openText?.couldImprove && (
                      <p className="text-sm text-slate-400 italic">No open text provided.</p>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 align-top">
                  <div className="flex flex-col items-start gap-3">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      fb.status === 'open' ? 'bg-amber-50 text-amber-600 border border-amber-100' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {fb.status === 'open' ? 'Review Needed' : 'Archived'}
                    </span>
                    
                    {fb.status === 'open' && (
                      <button className="text-sm font-medium text-primary hover:text-teal-700 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <MessageSquare className="w-4 h-4" />
                        Add Note
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
