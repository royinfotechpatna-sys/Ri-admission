
import React, { useState } from 'react';
import { StudentAdmission, CoachingSettings } from '../types';

interface DashboardProps {
  records: StudentAdmission[];
  settings: CoachingSettings;
  onEdit: (student: StudentAdmission) => void;
  onDelete: (id: string) => void;
  onPrint: (student: StudentAdmission) => void;
  onUpdateSettings: (s: CoachingSettings) => void;
  onInstall: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ records, settings, onEdit, onDelete, onPrint, onUpdateSettings, onInstall }) => {
  const [tab, setTab] = useState<'records' | 'settings'>('records');
  const [search, setSearch] = useState('');
  const [temp, setTemp] = useState(settings);

  const filtered = records.filter(r => r.name.toLowerCase().includes(search.toLowerCase()) || r.admissionNo.includes(search));

  return (
    <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-slate-100 min-h-[600px] flex flex-col">
      <div className="bg-[#0F172A] p-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h2 className="text-white font-black text-2xl uppercase tracking-tighter">Software Dashboard</h2>
          <div className="flex gap-2 mt-4">
            <button onClick={() => setTab('records')} className={`px-4 py-2 rounded-lg text-[10px] font-bold ${tab === 'records' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-gray-400'}`}>STUDENTS</button>
            <button onClick={() => setTab('settings')} className={`px-4 py-2 rounded-lg text-[10px] font-bold ${tab === 'settings' ? 'bg-blue-600 text-white' : 'bg-slate-800 text-gray-400'}`}>SETTINGS</button>
          </div>
        </div>
        <button onClick={onInstall} className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2 hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-500/20">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
          Install Software on PC
        </button>
      </div>

      <div className="p-8 flex-1">
        {tab === 'records' ? (
          <div className="space-y-6">
            <input type="text" placeholder="Search students..." value={search} onChange={e => setSearch(e.target.value)} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500" />
            <div className="overflow-x-auto rounded-2xl border border-slate-100">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-[10px] font-black uppercase text-slate-400">
                  <tr><th className="p-4">ID</th><th className="p-4">Name</th><th className="p-4">Course</th><th className="p-4 text-right">Actions</th></tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filtered.map(r => (
                    <tr key={r.id} className="hover:bg-slate-50">
                      <td className="p-4 font-mono text-blue-600 font-bold">{r.admissionNo}</td>
                      <td className="p-4 font-black uppercase">{r.name}</td>
                      <td className="p-4"><span className="bg-slate-100 px-3 py-1 rounded text-[10px] font-bold">{r.course}</span></td>
                      <td className="p-4 text-right space-x-2">
                        <button onClick={() => onPrint(r)} className="p-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-600 hover:text-white transition-all">Print</button>
                        <button onClick={() => onEdit(r)} className="p-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-slate-900 hover:text-white transition-all">Edit</button>
                        <button onClick={() => onDelete(r.id)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-600 hover:text-white transition-all">Del</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="max-w-xl mx-auto space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-400">COACHING NAME</label>
              <input value={temp.name} onChange={e => setTab('settings') || setTemp({...temp, name: e.target.value})} className="w-full p-4 bg-slate-50 border rounded-xl font-bold uppercase" />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black text-gray-400">GOOGLE SHEET URL</label>
              <input value={temp.googleSheetUrl} onChange={e => setTemp({...temp, googleSheetUrl: e.target.value})} className="w-full p-4 bg-slate-50 border rounded-xl font-mono text-xs" placeholder="https://script.google.com/..." />
            </div>
            <button onClick={() => onUpdateSettings(temp) || alert('Saved!')} className="w-full bg-[#0F172A] text-white py-4 rounded-xl font-black mt-6">SAVE SYSTEM SETTINGS</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
