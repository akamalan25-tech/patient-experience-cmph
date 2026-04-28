'use client';

import { useRouter } from 'next/navigation';
import { CheckCircle2, Home } from 'lucide-react';
import { Logo } from '@/components/Logo';

export default function ThankYouPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-primary flex flex-col items-center justify-center p-6 relative overflow-hidden">
      
      {/* Doodle Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[url('/bg-doodle.png')] bg-cover bg-center opacity-40 mix-blend-soft-light scale-110"></div>
        <div className="absolute inset-0 backdrop-blur-[3px] bg-primary/20"></div>
      </div>

      {/* Logo Top Left */}
      <div className="absolute top-6 left-6 z-10 hidden sm:block">
        <Logo className="scale-90 origin-top-left" />
      </div>

      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-100 p-10 text-center space-y-6 z-10 relative">
        
        <div className="mx-auto w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mb-2">
          <CheckCircle2 className="w-10 h-10 text-primary" />
        </div>
        
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">
          Thank You!
        </h1>
        
        <p className="text-slate-500">
          Your feedback has been submitted successfully. We appreciate you taking the time to help us improve the Patient Experience at CMPH.
        </p>
        
        <div className="pt-6">
          <button
            onClick={() => router.push('/')}
            className="w-full flex items-center justify-center gap-2 py-3 bg-slate-100 text-slate-700 rounded-xl font-medium hover:bg-slate-200 transition-colors"
          >
            <Home className="w-4 h-4" />
            Return to Home
          </button>
        </div>
      </div>
    </div>
  );
}
