'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { ArrowLeft, Check, X } from 'lucide-react';
import { formsData, UnitForm } from '@/data/forms';
import { Logo } from '@/components/Logo';

export default function FeedbackPage() {
  const params = useParams();
  const router = useRouter();
  const unitId = params.unit_id as string;

  const [loading, setLoading] = useState(false);
  const [unitForm, setUnitForm] = useState<UnitForm | null>(null);

  // Form State
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [npsScore, setNpsScore] = useState<number | null>(null);
  
  // Open Text
  const [didWell, setDidWell] = useState('');
  const [couldImprove, setCouldImprove] = useState('');
  const [otherComments, setOtherComments] = useState('');

  // Demographics
  const [dateOfVisit, setDateOfVisit] = useState('');
  const [ageGroup, setAgeGroup] = useState('');
  const [patientType, setPatientType] = useState('');
  const [firstVisit, setFirstVisit] = useState<string>('');
  
  // Contact
  const [patientName, setPatientName] = useState('');
  const [patientMobile, setPatientMobile] = useState('');

  useEffect(() => {
    if (formsData[unitId]) {
      setUnitForm(formsData[unitId]);
    }
  }, [unitId]);

  const handleAnswer = (questionId: string, value: any) => {
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (unitForm) {
        // 1. Look up the database UUID for this unit
        const { data: dbUnit } = await supabase
          .from('units')
          .select('id')
          .eq('name', unitForm.name)
          .single();

        if (dbUnit?.id) {
          // 2. Insert the response
          const payload = {
            unit_id: dbUnit.id,
            patient_name: patientName || null,
            patient_mobile: patientMobile || null,
            nps_score: npsScore,
            domain_scores: {
              answers,
              openText: { didWell, couldImprove, otherComments },
              demographics: { dateOfVisit, ageGroup, patientType, firstVisit }
            },
            capture_channel: 'Browser'
          };
          
          const { data: insertedResponse, error } = await supabase
            .from('responses')
            .insert(payload)
            .select()
            .single();

          if (insertedResponse && !error) {
            // 3. Automated Alert Generation
            const openTextCombined = (couldImprove + ' ' + otherComments).toLowerCase();
            const needsCriticalAlert = /slipped|fell|hurt|bleeding|ignore|rude|unprofessional|unsafe|pain|dirty/i.test(openTextCombined) && openTextCombined.length > 5;
            const needsWarningAlert = npsScore !== null && npsScore <= 6;

            if (needsCriticalAlert) {
              await supabase.from('alerts').insert({
                response_id: insertedResponse.id,
                severity: 'critical',
                message: 'Potential safety or conduct issue detected in feedback open text.'
              });
            } else if (needsWarningAlert) {
              await supabase.from('alerts').insert({
                response_id: insertedResponse.id,
                severity: 'warning',
                message: `Detractor response received (NPS ${npsScore}). Review required.`
              });
            }
          }
        }
      }
      
      router.push('/thank-you');
    } catch (error) {
      console.error('Error submitting feedback:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!unitForm) {
    return <div className="min-h-screen bg-primary flex items-center justify-center text-white">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-primary p-6 relative flex justify-center overflow-hidden">
      
      {/* Doodle Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none fixed">
        <div className="absolute inset-0 bg-[url('/bg-doodle.png')] bg-cover bg-center opacity-40 mix-blend-soft-light scale-110"></div>
        <div className="absolute inset-0 backdrop-blur-[3px] bg-primary/20"></div>
      </div>

      {/* Logo Top Left */}
      <div className="absolute top-6 left-6 z-10 hidden sm:block">
        <Logo className="scale-90 origin-top-left" />
      </div>

      <div className="w-full max-w-3xl pt-20 pb-10 z-10 relative">
        
        <button 
          onClick={() => router.push('/')}
          className="flex items-center text-sm font-medium text-teal-100 hover:text-white mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1" />
          Back
        </button>

        <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
          <div className="mb-8 border-b border-slate-100 pb-6">
            <h1 className="text-2xl font-bold text-slate-900 mb-2">
              {unitForm.name}
            </h1>
            <p className="text-slate-500 font-medium">
              {unitForm.description}
            </p>
            <p className="text-sm text-slate-400 mt-2 leading-relaxed">
              Your feedback helps us improve the care and experience we provide. This form is voluntary and anonymous unless you choose to share your details. It is aligned with the Beryl Institute Patient Experience Framework.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            
            {/* Dynamic Domains */}
            <div className="space-y-10">
              {unitForm.domains.map(domain => (
                <div key={domain.id} className="space-y-6">
                  <h3 className="font-bold text-lg text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-100">{domain.title}</h3>
                  <div className="space-y-6 px-2">
                    {domain.questions.map(q => (
                      <div key={q.id} className="space-y-3">
                        <label className="block text-sm font-medium text-slate-700">{q.text}</label>
                        
                        {q.type === 'rating' && (
                          <div className="flex flex-wrap gap-2">
                            {[
                              { score: 1, label: 'Poor', emoji: '😠' },
                              { score: 2, label: 'Fair', emoji: '☹️' },
                              { score: 3, label: 'Good', emoji: '😐' },
                              { score: 4, label: 'V.Good', emoji: '🙂' },
                              { score: 5, label: 'Excellent', emoji: '😄' }
                            ].map(({ score, label, emoji }) => (
                              <button
                                type="button"
                                key={score}
                                onClick={() => handleAnswer(q.id, score)}
                                className={`flex-1 min-w-[60px] py-2 flex flex-col items-center justify-center gap-1 rounded-md transition-all ${
                                  answers[q.id] === score
                                    ? 'bg-primary text-white shadow-md scale-105 border-primary'
                                    : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                                }`}
                              >
                                <span className="text-2xl">{emoji}</span>
                                <span className={`text-[10px] font-medium uppercase tracking-wider ${answers[q.id] === score ? 'text-teal-100' : 'text-slate-400'}`}>
                                  {label}
                                </span>
                              </button>
                            ))}
                          </div>
                        )}

                        {q.type === 'yesno' && (
                          <div className="flex gap-4">
                            <button
                              type="button"
                              onClick={() => handleAnswer(q.id, 'yes')}
                              className={`flex items-center justify-center gap-2 flex-1 py-3 text-sm font-medium rounded-md transition-all ${
                                answers[q.id] === 'yes'
                                  ? 'bg-teal-100 text-teal-800 border-2 border-primary'
                                  : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              <Check className="w-4 h-4" /> Yes
                            </button>
                            <button
                              type="button"
                              onClick={() => handleAnswer(q.id, 'no')}
                              className={`flex items-center justify-center gap-2 flex-1 py-3 text-sm font-medium rounded-md transition-all ${
                                answers[q.id] === 'no'
                                  ? 'bg-rose-100 text-rose-800 border-2 border-rose-500'
                                  : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                              }`}
                            >
                              <X className="w-4 h-4" /> No
                            </button>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Overall NPS */}
            <div className="space-y-6 pt-8 border-t border-slate-200">
              <h3 className="font-bold text-lg text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-100">6. Overall Experience</h3>
              
              <div className="space-y-4 px-2">
                <label className="block text-sm font-semibold text-slate-700">
                  How likely are you to recommend our service to family or friends?
                </label>
                <div className="flex flex-wrap gap-1 sm:gap-2 justify-between">
                  {[
                    { score: 0, emoji: '😠' }, { score: 1, emoji: '😠' }, { score: 2, emoji: '☹️' },
                    { score: 3, emoji: '☹️' }, { score: 4, emoji: '😐' }, { score: 5, emoji: '😐' },
                    { score: 6, emoji: '🙂' }, { score: 7, emoji: '🙂' }, { score: 8, emoji: '😄' },
                    { score: 9, emoji: '😄' }, { score: 10, emoji: '🤩' }
                  ].map(({ score, emoji }) => (
                    <button
                      type="button"
                      key={score}
                      onClick={() => setNpsScore(score)}
                      className={`w-8 h-10 sm:w-10 sm:h-12 flex flex-col items-center justify-center rounded-lg font-medium text-sm transition-all ${
                        npsScore === score 
                          ? 'bg-primary text-white shadow-md scale-110' 
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                      }`}
                    >
                      <span className="text-sm sm:text-base leading-none mb-1">{emoji}</span>
                      <span className="text-xs leading-none">{score}</span>
                    </button>
                  ))}
                </div>
                <div className="flex justify-between text-xs text-slate-500 px-1 mt-1">
                  <span>0 = Not likely</span>
                  <span>10 = Extremely likely</span>
                </div>
              </div>
            </div>

            {/* Open Text */}
            <div className="space-y-4 px-2">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">What did we do well?</label>
                <textarea 
                  rows={3}
                  value={didWell}
                  onChange={e => setDidWell(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-slate-900 placeholder:text-slate-400 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">What could we improve?</label>
                <textarea 
                  rows={3}
                  value={couldImprove}
                  onChange={e => setCouldImprove(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-slate-900 placeholder:text-slate-400 bg-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Any other comments or suggestions:</label>
                <textarea 
                  rows={3}
                  value={otherComments}
                  onChange={e => setOtherComments(e.target.value)}
                  className="w-full px-4 py-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-slate-900 placeholder:text-slate-400 bg-white"
                />
              </div>
            </div>

            {/* Demographics (Optional) */}
            <div className="space-y-6 pt-8 border-t border-slate-200">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-100">
                <h3 className="font-bold text-lg text-slate-800">About Your Visit <span className="text-sm font-normal text-slate-500">(Optional)</span></h3>
                <p className="text-sm text-slate-500 mt-1">This information helps us understand and improve experiences for all patients.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-2">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Date of visit</label>
                  <input 
                    type="date" 
                    value={dateOfVisit}
                    onChange={e => setDateOfVisit(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none text-slate-900 placeholder:text-slate-400 bg-white"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Age group</label>
                  <div className="flex flex-wrap gap-2">
                    {['Under 18', '18–44', '45–64', '65+'].map(age => (
                      <button
                        key={age}
                        type="button"
                        onClick={() => setAgeGroup(age)}
                        className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${ageGroup === age ? 'bg-primary text-white border-primary' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                      >
                        {age}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Patient type</label>
                  <div className="flex flex-wrap gap-2">
                    {['Self', 'Family member', 'Carer'].map(pt => (
                      <button
                        key={pt}
                        type="button"
                        onClick={() => setPatientType(pt)}
                        className={`px-3 py-1.5 text-sm rounded-full border transition-colors ${patientType === pt ? 'bg-primary text-white border-primary' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                      >
                        {pt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">First visit to this unit?</label>
                  <div className="flex gap-2">
                    {['Yes', 'No'].map(fv => (
                      <button
                        key={fv}
                        type="button"
                        onClick={() => setFirstVisit(fv)}
                        className={`px-4 py-1.5 text-sm rounded-full border transition-colors ${firstVisit === fv ? 'bg-primary text-white border-primary' : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'}`}
                      >
                        {fv}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="space-y-4 pt-8 border-t border-slate-200 px-2">
              <h3 className="font-semibold text-slate-800">Contact Details <span className="text-sm font-normal text-slate-400">(Optional)</span></h3>
              <p className="text-sm text-slate-500 mb-4">Provide your details if you'd like us to follow up with you regarding your feedback.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Name</label>
                  <input 
                    type="text" 
                    value={patientName}
                    onChange={e => setPatientName(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-slate-900 placeholder:text-slate-400 bg-white"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Mobile Number</label>
                  <input 
                    type="tel" 
                    value={patientMobile}
                    onChange={e => setPatientMobile(e.target.value)}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all text-slate-900 placeholder:text-slate-400 bg-white"
                    placeholder="08X XXX XXXX"
                  />
                </div>
              </div>
            </div>

            <div className="pt-4 pb-4">
              <button
                type="submit"
                disabled={loading || npsScore === null}
                className="w-full py-4 bg-primary text-white rounded-xl font-bold shadow-md hover:bg-teal-700 focus:ring-4 focus:ring-teal-100 disabled:opacity-50 disabled:cursor-not-allowed transition-all text-lg"
              >
                {loading ? 'Submitting...' : 'Submit Feedback'}
              </button>
            </div>
            
          </form>

        </div>
      </div>
    </div>
  );
}
