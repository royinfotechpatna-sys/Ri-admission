
import React, { useState, useEffect } from 'react';
import { StudentAdmission, CoachingSettings, DEFAULT_SETTINGS } from './types';
import AdmissionForm from './components/AdmissionForm';
import Receipt from './components/Receipt';
import Dashboard from './components/Dashboard';

type ViewMode = 'FORM' | 'RECEIPT' | 'DASHBOARD' | 'LOGIN';

const App: React.FC = () => {
  const [records, setRecords] = useState<StudentAdmission[]>([]);
  const [settings, setSettings] = useState<CoachingSettings>(DEFAULT_SETTINGS);
  const [currentAdmission, setCurrentAdmission] = useState<StudentAdmission | null>(null);
  const [editingAdmission, setEditingAdmission] = useState<StudentAdmission | null>(null);
  const [view, setView] = useState<ViewMode>('FORM');
  const [passwordInput, setPasswordInput] = useState('');
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
  }, []);

  const handleInstallSoftware = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') setDeferredPrompt(null);
    } else {
      alert("PC INSTALLATION GUIDE:\n\n1. Browser ke top bar mein 'Install' icon ya '3 dots' par click karein.\n2. 'Install Roy Infotech ERP' chunein.\n\nAb ye software aapke Desktop par icon ki tarah aa jayega!");
    }
  };

  useEffect(() => {
    const savedSettings = localStorage.getItem('ri_v6_settings');
    if (savedSettings) setSettings(JSON.parse(savedSettings));
    const savedRecords = localStorage.getItem('ri_v6_data');
    if (savedRecords) setRecords(JSON.parse(savedRecords));
  }, []);

  useEffect(() => {
    localStorage.setItem('ri_v6_settings', JSON.stringify(settings));
    localStorage.setItem('ri_v6_data', JSON.stringify(records));
  }, [records, settings]);

  const handleFormSubmit = async (data: StudentAdmission) => {
    if (editingAdmission) {
      setRecords(prev => prev.map(r => r.id === data.id ? data : r));
      setEditingAdmission(null);
    } else {
      setRecords(prev => [data, ...prev]);
      if (settings.googleSheetUrl) {
        fetch(settings.googleSheetUrl, { method: 'POST', mode: 'no-cors', body: JSON.stringify(data) });
      }
    }
    setCurrentAdmission(data);
    setView('RECEIPT');
  };

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 w-full bg-[#0F172A] h-16 flex items-center justify-between px-6 z-50 no-print">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('FORM')}>
          <div className="w-9 h-9 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black">RI</div>
          <span className="text-white font-black uppercase text-xs tracking-tighter">{settings.name}</span>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setView('FORM')} className={`text-[10px] font-bold px-4 py-2 rounded-lg ${view === 'FORM' ? 'bg-white text-black' : 'text-gray-400'}`}>NEW ENROLL</button>
          <button onClick={() => setView('LOGIN')} className={`text-[10px] font-bold px-4 py-2 rounded-lg ${view === 'DASHBOARD' || view === 'LOGIN' ? 'bg-white text-black' : 'text-gray-400'}`}>ADMIN</button>
        </div>
      </nav>

      <div className="pt-24 px-4 max-w-7xl mx-auto pb-20">
        {view === 'FORM' && <AdmissionForm settings={settings} onSubmit={handleFormSubmit} initialData={editingAdmission} />}
        {view === 'RECEIPT' && currentAdmission && <Receipt data={currentAdmission} settings={settings} onNew={() => setView('FORM')} />}
        {view === 'LOGIN' && (
          <div className="max-w-md mx-auto bg-white p-10 rounded-[2rem] shadow-2xl text-center">
            <h2 className="text-2xl font-black mb-6">ADMIN LOGIN</h2>
            <input type="password" value={passwordInput} onChange={e => setPasswordInput(e.target.value)} className="w-full p-4 bg-slate-100 rounded-xl mb-4 text-center text-xl font-bold tracking-widest" placeholder="PASSWORD" />
            <button onClick={() => passwordInput === settings.adminPassword ? setView('DASHBOARD') : alert('Wrong!')} className="w-full bg-blue-600 text-white py-4 rounded-xl font-black">UNLOCK</button>
          </div>
        )}
        {view === 'DASHBOARD' && (
          <Dashboard 
            records={records} 
            settings={settings} 
            onEdit={s => { setEditingAdmission(s); setView('FORM'); }}
            onDelete={id => setRecords(prev => prev.filter(r => r.id !== id))}
            onPrint={s => { setCurrentAdmission(s); setView('RECEIPT'); }}
            onUpdateSettings={setSettings}
            onInstall={handleInstallSoftware}
          />
        )}
      </div>
    </div>
  );
};

export default App;
