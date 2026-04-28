'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { Building2, ChevronRight } from 'lucide-react';
import { formsData } from '@/data/forms';
import { Logo } from '@/components/Logo';

type Unit = {
  id: string;
  name: string;
  description?: string;
};

export default function WelcomePage() {
  const router = useRouter();
  const [units, setUnits] = useState<Unit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchUnits() {
      try {
        // Map database names to our formsData slugs
        const UNIT_MAP: Record<string, string> = {
          'Minor Injuries Unit (MIU)': 'miu',
          'Outpatients Department (OPD)': 'opd',
          'Endoscopy Unit': 'endoscopy',
          'Day Care / Surgical Unit': 'daycare',
          'Step Down Unit (SDU)': 'sdu'
        };

        const { data, error } = await supabase.from('units').select('*');
        
        if (data && data.length > 0) {
          // Map DB units back to UI units using the slug
          const dbUnits = data.map(dbUnit => {
            const slug = UNIT_MAP[dbUnit.name];
            const formInfo = formsData[slug];
            return {
              id: slug || dbUnit.id, // Use slug for navigation
              name: dbUnit.name,
              description: formInfo ? formInfo.description : undefined
            };
          }).filter(u => u.id && formsData[u.id]); // Only keep units we have forms for
          
          // Sort them
          setUnits(dbUnits.sort((a, b) => a.name.localeCompare(b.name)));
        } else {
          // Fallback to our hardcoded units
          const hardcodedUnits = Object.values(formsData).map(form => ({
            id: form.id,
            name: form.name,
            description: form.description
          }));
          setUnits(hardcodedUnits);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchUnits();
  }, []);

  return (
    <div className="min-h-screen bg-primary flex flex-col items-center p-6 pt-16 relative overflow-hidden">
      
      {/* Doodle Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-[url('/bg-doodle.png')] bg-cover bg-center opacity-40 mix-blend-soft-light scale-110"></div>
        <div className="absolute inset-0 backdrop-blur-[3px] bg-primary/20"></div>
      </div>

      <div className="w-full max-w-md space-y-8 mt-4 z-10 relative">
        
        {/* Header */}
        <div className="text-center flex flex-col items-center space-y-6">
          <Logo className="scale-125 mb-4" />
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Patient Experience
          </h1>
          <p className="text-teal-100">
            Your feedback helps us provide better care. Please select the unit you visited.
          </p>
        </div>

        {/* Unit Selection */}
        <div className="mt-10">
          <h2 className="text-sm font-semibold text-teal-100 uppercase tracking-wider mb-4 px-1">
            Select a Unit
          </h2>
          
          {loading ? (
            <div className="space-y-3 animate-pulse">
              {[1, 2, 3].map(i => (
                <div key={i} className="h-16 bg-teal-700 rounded-xl"></div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {units.map((unit) => (
                <button
                  key={unit.id}
                  onClick={() => router.push(`/feedback/${unit.id}`)}
                  className="w-full flex items-center justify-between p-4 bg-white rounded-xl shadow-sm border border-slate-100 hover:border-primary hover:shadow-md transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                      <Building2 className="w-5 h-5 text-primary" />
                    </div>
                    <span className="font-medium text-slate-700 group-hover:text-primary transition-colors">
                      {unit.name}
                    </span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-primary transition-colors" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="text-center pt-8 space-y-6">
          <p className="text-xs text-teal-200">
            Secure, confidential, and taking only 2 minutes.
          </p>
          
          {/* External Patient Link */}
          <div className="flex justify-center pb-2">
            <a 
              href="https://cmph.ie/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm font-medium text-white hover:text-teal-200 underline underline-offset-4 transition-colors"
            >
              Visit CMPH Main Website
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
