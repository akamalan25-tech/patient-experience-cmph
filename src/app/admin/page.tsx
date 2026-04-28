'use client';

export default function AdminSettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">General Settings</h1>
        <p className="text-slate-500">Configure global application settings and hospital details.</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 max-w-2xl">
        <form className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Hospital Name</label>
            <input 
              type="text" 
              defaultValue="CMPH"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Support Email</label>
            <input 
              type="email" 
              defaultValue="support@cmph.ie"
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Feedback Threshold (NPS)</label>
            <p className="text-xs text-slate-500 mb-2">Generate a warning alert if a unit's rolling 7-day average drops below this score.</p>
            <input 
              type="number" 
              defaultValue={8.0}
              step={0.1}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-primary outline-none"
            />
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button type="button" className="px-6 py-2 bg-primary text-white font-medium rounded-lg hover:bg-teal-700">
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
