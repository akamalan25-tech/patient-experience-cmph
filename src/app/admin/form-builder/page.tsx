'use client';

import { useState } from 'react';
import { Plus, GripVertical, Trash2, Edit2, Save } from 'lucide-react';

export default function FormBuilderPage() {
  const [selectedUnit, setSelectedUnit] = useState('miu');
  
  const [questions, setQuestions] = useState([
    { id: 'q1', text: 'Communication with Nurses & Doctors', domain: 'Communication', type: 'rating' },
    { id: 'q2', text: 'Compassion & Empathy', domain: 'Empathy', type: 'rating' },
    { id: 'q3', text: 'Cleanliness & Environment', domain: 'Environment', type: 'rating' },
  ]);

  const [newQuestion, setNewQuestion] = useState('');
  const [newDomain, setNewDomain] = useState('Communication');

  const addQuestion = () => {
    if (newQuestion.trim()) {
      setQuestions([
        ...questions, 
        { id: `q${Date.now()}`, text: newQuestion, domain: newDomain, type: 'rating' }
      ]);
      setNewQuestion('');
    }
  };

  const removeQuestion = (id: string) => {
    setQuestions(questions.filter(q => q.id !== id));
  };

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Form Builder</h1>
        <p className="text-slate-500">Configure questions tailored per hospital unit.</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-4">
            <label className="font-semibold text-slate-700">Target Unit:</label>
            <select 
              value={selectedUnit}
              onChange={(e) => setSelectedUnit(e.target.value)}
              className="border border-slate-300 rounded-lg px-3 py-2 text-sm text-slate-900 focus:ring-primary outline-none"
            >
              <option value="miu">Minor Injuries Unit (MIU)</option>
              <option value="opd">Outpatients Department (OPD)</option>
              <option value="endoscopy">Endoscopy Unit</option>
              <option value="daycare">Day Care / Surgical Unit</option>
              <option value="sdu">Step Down Unit (SDU)</option>
              <option value="all">All Units (Global Template)</option>
            </select>
          </div>
          <div className="flex gap-2">
            <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full flex items-center">
              Draft
            </span>
          </div>
        </div>

        {/* Existing Questions List */}
        <div className="space-y-3 mb-8">
          <h3 className="text-sm font-semibold text-slate-500 uppercase">Active Questions</h3>
          {questions.map((q, index) => (
            <div key={q.id} className="flex items-center gap-3 p-4 bg-slate-50 border border-slate-200 rounded-lg hover:border-slate-300 transition-colors group">
              <GripVertical className="w-5 h-5 text-slate-400 cursor-grab active:cursor-grabbing" />
              <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-sm font-bold text-slate-600">
                {index + 1}
              </div>
              <div className="flex-1">
                <p className="font-medium text-slate-800">{q.text}</p>
                <p className="text-xs text-slate-500">Domain: {q.domain} • Type: 1-5 Star Rating</p>
              </div>
              <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-2 text-slate-400 hover:text-blue-600 bg-white rounded-md border border-slate-200">
                  <Edit2 className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => removeQuestion(q.id)}
                  className="p-2 text-slate-400 hover:text-rose-600 bg-white rounded-md border border-slate-200"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Add New Question */}
        <div className="border-t border-slate-100 pt-6">
          <h3 className="text-sm font-semibold text-slate-500 uppercase mb-4">Add Question</h3>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <label className="block text-xs font-medium text-slate-600 mb-1">Question Text</label>
              <input 
                type="text" 
                value={newQuestion}
                onChange={e => setNewQuestion(e.target.value)}
                placeholder="e.g. How clearly did staff explain your medications?"
                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
            <div className="w-48">
              <label className="block text-xs font-medium text-slate-600 mb-1">Beryl Domain</label>
              <select 
                value={newDomain}
                onChange={e => setNewDomain(e.target.value)}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg text-slate-900 focus:ring-2 focus:ring-primary outline-none"
              >
                <option>Communication</option>
                <option>Empathy</option>
                <option>Environment</option>
                <option>Wait Times</option>
                <option>Discharge Info</option>
              </select>
            </div>
            <button 
              onClick={addQuestion}
              className="px-4 py-2 bg-slate-900 text-white font-medium rounded-lg hover:bg-slate-800 flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-4 border-t border-slate-200 pt-6">
        <button className="px-6 py-2 border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50">
          Cancel
        </button>
        <button className="px-6 py-2 bg-primary text-white font-medium rounded-lg hover:bg-teal-700 flex items-center gap-2">
          <Save className="w-4 h-4" />
          Publish Form to {selectedUnit === 'all' ? 'All Units' : 'Selected Unit'}
        </button>
      </div>
    </div>
  );
}
