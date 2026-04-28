'use client';

import { LayoutDashboard, Inbox, AlertTriangle, BarChart3, Settings, LogOut } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push('/login');
      } else {
        setLoading(false);
      }
    };
    checkUser();
  }, [router]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  if (loading) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center text-primary font-medium">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-primary flex relative overflow-hidden">
      {/* Doodle Background for entire portal */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[url('/bg-doodle.png')] bg-cover bg-center opacity-40 mix-blend-soft-light scale-110"></div>
        <div className="absolute inset-0 backdrop-blur-[3px] bg-primary/20"></div>
      </div>

      {/* Mobile Top Bar */}
      <div className="md:hidden absolute top-0 left-0 right-0 h-16 bg-white/95 backdrop-blur-md border-b border-white/20 z-20 flex items-center justify-between px-4 shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-sm">
            <BarChart3 className="w-4 h-4 text-white" />
          </div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">Staff Portal</h2>
        </div>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Navigation */}
      <aside className={`
        absolute md:relative top-16 md:top-0 left-0 h-[calc(100vh-4rem)] md:h-screen w-64 
        bg-white/95 backdrop-blur-md border-r border-white/20 flex flex-col z-30 shadow-xl
        transition-transform duration-300 ease-in-out
        ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 hidden md:block">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-sm mb-2">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight">Staff Portal</h2>
          <p className="text-xs text-slate-500 font-medium">Patient Experience CMPH</p>
        </div>

        <nav className="flex-1 px-4 space-y-1 mt-4 md:mt-0">
          <Link href="/staff" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-teal-50 transition-colors">
            <LayoutDashboard className="w-5 h-5 text-slate-400" />
            Dashboard
          </Link>
          <Link href="/staff/inbox" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-teal-50 transition-colors">
            <div className="flex items-center gap-3">
              <Inbox className="w-5 h-5 text-slate-400" />
              Inbox
            </div>
          </Link>
          <Link href="/staff/alerts" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-teal-50 transition-colors">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-5 h-5 text-slate-400" />
              Alerts
            </div>
          </Link>
          <Link href="/staff/analytics" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-teal-50 transition-colors">
            <BarChart3 className="w-5 h-5 text-slate-400" />
            Analytics
          </Link>
        </nav>

        <div className="p-4 border-t border-slate-200/50 space-y-1">
          <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-teal-50 transition-colors">
            <Settings className="w-5 h-5 text-slate-400" />
            Admin Settings
          </Link>
          <button onClick={handleLogout} className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-rose-600 font-medium hover:bg-rose-50 transition-colors">
            <LogOut className="w-5 h-5 text-rose-500" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto z-10 w-full pt-16 md:pt-0">
        <div className="p-4 md:p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
