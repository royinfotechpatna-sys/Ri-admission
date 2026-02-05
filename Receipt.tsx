
import React from 'react';
import { StudentAdmission, CoachingSettings } from '../types';
import { Logo } from '../constants';

interface ReceiptProps {
  data: StudentAdmission;
  settings: CoachingSettings;
  onNew: () => void;
}

const Receipt: React.FC<ReceiptProps> = ({ data, settings, onNew }) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-3xl mx-auto my-8 animate-in zoom-in duration-300">
      <div className="bg-white p-8 md:p-12 shadow-2xl border border-gray-200 rounded-3xl receipt-container print:shadow-none print:border-none print:p-0">
        <div className="flex justify-between items-start border-b-4 border-blue-900 pb-8 mb-8">
          <div className="flex gap-6 items-center">
            {settings.logoUrl ? (
              <img src={settings.logoUrl} className="h-20 w-auto object-contain" alt="Logo" />
            ) : (
              <Logo className="h-20 w-20 text-blue-900" />
            )}
            <div>
              <h1 className="text-2xl md:text-4xl font-black text-blue-900 leading-none uppercase tracking-tighter">{settings.name}</h1>
              <p className="text-sm text-gray-600 mt-2 font-bold italic">{settings.address}</p>
              <div className="mt-3 flex items-center gap-2">
                <span className="bg-blue-900 text-white text-[10px] px-2 py-0.5 rounded font-black">MOBILE</span>
                <span className="text-sm font-black text-gray-900">{settings.mobile}</span>
              </div>
            </div>
          </div>
          {data.photoUrl && (
            <div className="p-1 border-2 border-gray-200 rounded">
              <img src={data.photoUrl} alt="Student" className="w-24 h-28 object-cover rounded shadow-sm" />
            </div>
          )}
        </div>

        <div className="text-center mb-10">
          <span className="bg-black text-white px-10 py-2 rounded-full text-sm font-black uppercase tracking-[0.3em]">
            Admission Receipt
          </span>
        </div>

        <div className="grid grid-cols-2 gap-x-12 gap-y-6 text-sm mb-16 px-4">
          <div className="border-b-2 border-gray-50 pb-2">
            <span className="text-[10px] text-gray-400 block uppercase font-black tracking-widest mb-1">Admission ID</span>
            <span className="font-mono font-black text-blue-800 text-lg">{data.admissionNo}</span>
          </div>
          <div className="border-b-2 border-gray-50 pb-2">
            <span className="text-[10px] text-gray-400 block uppercase font-black tracking-widest mb-1">Dated</span>
            <span className="font-black text-gray-800">{data.submissionDate}</span>
          </div>
          
          <div className="border-b-2 border-gray-50 pb-2 col-span-2">
            <span className="text-[10px] text-gray-400 block uppercase font-black tracking-widest mb-1">Student Name</span>
            <span className="font-black text-2xl uppercase text-gray-900">{data.name}</span>
          </div>

          <div className="border-b-2 border-gray-50 pb-2">
            <span className="text-[10px] text-gray-400 block uppercase font-black tracking-widest mb-1">Guardian Name</span>
            <span className="font-bold text-gray-700">{data.fatherName}</span>
          </div>
          <div className="border-b-2 border-gray-50 pb-2">
            <span className="text-[10px] text-gray-400 block uppercase font-black tracking-widest mb-1">Mother Name</span>
            <span className="font-bold text-gray-700">{data.motherName}</span>
          </div>

          <div className="border-b-2 border-gray-50 pb-2">
            <span className="text-[10px] text-gray-400 block uppercase font-black tracking-widest mb-1">Course Details</span>
            <span className="font-black text-blue-900 text-xl">{data.course}</span>
          </div>
          <div className="border-b-2 border-gray-50 pb-2">
            <span className="text-[10px] text-gray-400 block uppercase font-black tracking-widest mb-1">Fee Status</span>
            <span className={`font-black text-lg uppercase ${data.feeStatus === 'Paid' ? 'text-green-600' : 'text-red-600'}`}>
              {data.feeStatus}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-24 mt-20 px-8">
          <div className="text-center">
            <div className="border-t-2 border-gray-900 pt-3 text-[10px] font-black uppercase tracking-widest text-gray-900">
              Student Signature
            </div>
          </div>
          <div className="text-center">
             <div className="h-10"></div>
            <div className="border-t-2 border-gray-900 pt-3 text-[10px] font-black uppercase tracking-widest text-gray-900">
              Coaching Seal & Sign
            </div>
          </div>
        </div>

        <div className="mt-16 pt-6 border-t border-gray-100 text-[10px] text-center text-gray-400 font-medium tracking-tight">
          Disclaimer: This is an electronic record. Valid only with official seal. Contact {settings.mobile} for verification.
        </div>
      </div>

      <div className="mt-8 flex flex-col md:flex-row gap-4 no-print px-4">
        <button onClick={handlePrint} className="flex-1 bg-blue-900 hover:bg-black text-white font-black py-4 rounded-2xl shadow-xl flex items-center justify-center gap-3 transition-all uppercase tracking-widest">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" /></svg>
          Print Now
        </button>
        <button onClick={onNew} className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-4 rounded-2xl flex items-center justify-center gap-2 uppercase tracking-widest">
          Done
        </button>
      </div>
    </div>
  );
};

export default Receipt;
