'use client';

import { Activity, Users, AlertCircle, ThumbsUp } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function StaffDashboard() {
  const [metrics, setMetrics] = useState({
    nps: 0,
    total: 0,
    recommendRate: 0,
    openAlerts: 0
  });
  const [recentFeedback, setRecentFeedback] = useState<any[]>([]);
  const [activeAlerts, setActiveAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchDashboardData() {
      try {
        // Fetch responses
        const { data: responses, error: responseError } = await supabase
          .from('responses')
          .select('id, nps_score, created_at, unit_id, units(name)')
          .order('created_at', { ascending: false });

        if (responses && !responseError) {
          const total = responses.length;
          
          let npsSum = 0;
          let recommendCount = 0;
          
          responses.forEach(r => {
            if (r.nps_score !== null) {
              npsSum += r.nps_score;
              if (r.nps_score >= 7) recommendCount++; // Promoters + Passives
            }
          });

          const avgNps = total > 0 ? Math.round(npsSum / total) : 0;
          const recRate = total > 0 ? Math.round((recommendCount / total) * 100) : 0;

          // Fetch alerts
          const { data: alerts } = await supabase
            .from('alerts')
            .select('*')
            .eq('status', 'open')
            .order('created_at', { ascending: false });

          setMetrics({
            nps: avgNps,
            total: total,
            recommendRate: recRate,
            openAlerts: alerts?.length || 0
          });

          setRecentFeedback(responses.slice(0, 5));
          setActiveAlerts(alerts?.slice(0, 5) || []);
        }
      } catch (err) {
        console.error("Failed to load dashboard data", err);
      } finally {
        setLoading(false);
      }
    }

    fetchDashboardData();
  }, []);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <p className="text-slate-500">Real-time patient experience metrics across all units.</p>
      </div>

      {/* Headline Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white/95 backdrop-blur-md p-6 rounded-xl border border-white/20 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-500 uppercase">Overall NPS</h3>
            <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center">
              <Activity className="w-4 h-4 text-primary" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900">{loading ? '-' : metrics.nps}</p>
          <p className="text-sm text-slate-400 font-medium mt-2">Average score</p>
        </div>

        <div className="bg-white/95 backdrop-blur-md p-6 rounded-xl border border-white/20 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-500 uppercase">Total Responses</h3>
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
              <Users className="w-4 h-4 text-blue-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900">{loading ? '-' : metrics.total}</p>
          <p className="text-sm text-slate-400 font-medium mt-2">All time</p>
        </div>

        <Link href="/staff/alerts" className="bg-white/95 backdrop-blur-md p-6 rounded-xl border border-white/20 shadow-sm hover:border-rose-300 hover:shadow-md transition-all group cursor-pointer block">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-500 uppercase group-hover:text-rose-600 transition-colors">Open Alerts</h3>
            <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center group-hover:bg-rose-100 transition-colors">
              <AlertCircle className="w-4 h-4 text-rose-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900">{loading ? '-' : metrics.openAlerts}</p>
          <p className="text-sm text-slate-400 font-medium mt-2 group-hover:text-rose-500 transition-colors">
            {metrics.openAlerts > 0 ? 'Require immediate action' : 'No active alerts'}
          </p>
        </Link>

        <div className="bg-white/95 backdrop-blur-md p-6 rounded-xl border border-white/20 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-500 uppercase">Recommend Rate</h3>
            <div className="w-8 h-8 rounded-full bg-emerald-50 flex items-center justify-center">
              <ThumbsUp className="w-4 h-4 text-emerald-600" />
            </div>
          </div>
          <p className="text-3xl font-bold text-slate-900">{loading ? '-' : `${metrics.recommendRate}%`}</p>
          <p className="text-sm text-slate-400 font-medium mt-2">Promoters + Passives</p>
        </div>
      </div>

      {/* Feed and Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Recent Feedback Feed */}
        <div className="lg:col-span-2 bg-white/95 backdrop-blur-md rounded-xl border border-white/20 shadow-sm">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900">Recent Feedback</h2>
            <Link href="/staff/inbox" className="text-sm font-medium text-primary hover:text-teal-700">
              View Inbox &rarr;
            </Link>
          </div>
          {loading ? (
            <div className="p-12 text-center text-slate-500 text-sm animate-pulse">Loading feedback...</div>
          ) : recentFeedback.length > 0 ? (
            <div className="divide-y divide-slate-100">
              {recentFeedback.map((item) => (
                <div key={item.id} className="p-6 hover:bg-slate-50/50 transition-colors">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                        item.nps_score >= 9 ? 'bg-emerald-100 text-emerald-800' : 
                        item.nps_score >= 7 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        NPS {item.nps_score}
                      </span>
                      <span className="text-sm font-semibold text-slate-700">
                        {item.units?.name || 'Unknown Unit'}
                      </span>
                      <span className="text-xs text-slate-400">
                        {new Date(item.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 text-sm">
              No recent feedback to display.
            </div>
          )}
        </div>

        {/* Alerts Mini-Feed */}
        <div className="bg-white/95 backdrop-blur-md rounded-xl border border-white/20 shadow-sm flex flex-col">
          <Link href="/staff/alerts" className="p-6 border-b border-slate-100 group cursor-pointer block hover:bg-slate-50/50 transition-colors rounded-t-xl">
            <h2 className="text-lg font-bold text-slate-900 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-rose-500 group-hover:scale-110 transition-transform" />
                Active Alerts
              </span>
              <span className="text-sm font-medium text-primary hover:text-teal-700">View All &rarr;</span>
            </h2>
          </Link>
          {loading ? (
            <div className="p-12 text-center text-slate-500 text-sm animate-pulse flex-1">Loading alerts...</div>
          ) : activeAlerts.length > 0 ? (
            <div className="p-6 space-y-4 flex-1">
              {activeAlerts.map(alert => (
                <Link href={`/staff/alerts?id=${alert.id}`} key={alert.id} className={`p-4 rounded-lg border block hover:shadow-md transition-shadow ${
                  alert.severity === 'critical' ? 'bg-rose-50 border-rose-100 hover:border-rose-300' :
                  alert.severity === 'warning' ? 'bg-amber-50 border-amber-100 hover:border-amber-300' :
                  'bg-blue-50 border-blue-100 hover:border-blue-300'
                }`}>
                  <div className="flex justify-between items-start mb-1">
                    <span className={`text-xs font-bold uppercase ${
                      alert.severity === 'critical' ? 'text-rose-600' :
                      alert.severity === 'warning' ? 'text-amber-600' :
                      'text-blue-600'
                    }`}>
                      {alert.severity}
                    </span>
                    <span className={`text-xs ${
                      alert.severity === 'critical' ? 'text-rose-400' :
                      alert.severity === 'warning' ? 'text-amber-500' :
                      'text-blue-400'
                    }`}>
                      {new Date(alert.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-slate-800">{alert.message}</p>
                </Link>
              ))}
            </div>
          ) : (
            <div className="p-12 text-center text-slate-500 text-sm flex-1">
              No active alerts.
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
