'use client';

import { Settings, Users, Database, LayoutTemplate, ShieldAlert, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function AdminLayout({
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

  if (loading) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center text-primary font-medium">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-primary flex flex-col relative overflow-hidden">
      {/* Doodle Background for entire portal */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[url('/bg-doodle.png')] bg-cover bg-center opacity-40 mix-blend-soft-light scale-110"></div>
        <div className="absolute inset-0 backdrop-blur-[3px] bg-primary/20"></div>
      </div>

      {/* Mobile Top Bar */}
      <div className="md:hidden absolute top-0 left-0 right-0 h-16 bg-white/95 backdrop-blur-md border-b border-white/20 z-20 flex items-center justify-between px-4 shadow-sm">
        <div className="flex items-center gap-2">
          <Link href="/staff" className="text-slate-400 hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Settings className="w-4 h-4 text-primary" />
            Admin
          </h2>
        </div>
        <button 
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Top Navbar (Desktop Only) */}
      <header className="hidden md:flex h-16 bg-white/95 backdrop-blur-md border-b border-white/20 items-center px-6 justify-between z-10 shadow-sm">
        <div className="flex items-center gap-4">
          <Link href="/staff" className="text-slate-400 hover:text-primary transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <h1 className="font-bold text-slate-800 flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary" />
            Admin Portal
          </h1>
        </div>
        <div className="text-sm font-medium text-slate-500">
          Role: <span className="text-primary">Global Admin</span>
        </div>
      </header>

      <div className="flex flex-1 z-10 overflow-hidden w-full relative">
        {/* Admin Sidebar */}
        <aside className={`
          absolute md:relative top-16 md:top-0 left-0 h-[calc(100vh-4rem)] md:h-auto w-64 
          bg-white/95 backdrop-blur-md border-r border-white/20 p-4 shadow-xl overflow-y-auto
          transition-transform duration-300 ease-in-out z-30
          ${mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}>
          <nav className="space-y-1">
            <Link href="/admin" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-teal-50 transition-colors">
              <Settings className="w-5 h-5 text-slate-400" />
              General Settings
            </Link>
            <Link href="/admin/users" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-teal-50 transition-colors">
              <Users className="w-5 h-5 text-slate-400" />
              User Management
            </Link>
            <Link href="/admin/form-builder" onClick={() => setMobileMenuOpen(false)} className="flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-700 font-medium bg-teal-50 text-teal-800 transition-colors border border-teal-100">
              <div className="flex items-center gap-3">
                <LayoutTemplate className="w-5 h-5 text-teal-600" />
                Form Builder
              </div>
            </Link>
            <Link href="/admin/integrations" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-teal-50 transition-colors">
              <Database className="w-5 h-5 text-slate-400" />
              Integrations (Power BI)
            </Link>
            <Link href="/admin/gdpr" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-700 font-medium hover:bg-teal-50 transition-colors">
              <ShieldAlert className="w-5 h-5 text-slate-400" />
              GDPR Controls
            </Link>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto p-4 md:p-8 pt-20 md:pt-8 w-full">
          {children}
        </main>
      </div>
    </div>
  );
}
