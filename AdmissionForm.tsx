
import React, { useState, useEffect } from 'react';
import { StudentAdmission, COURSES, CoachingSettings } from '../types';
import { Logo } from '../constants';

interface AdmissionFormProps {
  settings: CoachingSettings;
  onSubmit: (data: StudentAdmission) => void;
  initialData?: StudentAdmission | null;
  onCancel?: () => void;
}

const AdmissionForm: React.FC<AdmissionFormProps> = ({ settings, onSubmit, initialData, onCancel }) => {
  const [formData, setFormData] = useState<Partial<StudentAdmission>>({
    admissionNo: '',
    name: '',
    fatherName: '',
    motherName: '',
    dob: '',
    gender: 'Male',
    mobile: '',
    course: COURSES[0],
    feeStatus: 'Unpaid',
    photoUrl: null,
    paymentSlipUrl: null,
  });

  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    } else {
      const timestamp = Date.now().toString().slice(-6);
      const random = Math.floor(Math.random() * 100).toString().padStart(2, '0');
      setFormData(prev => ({ 
        ...prev, 
        admissionNo: `RIC-${timestamp}${random}`,
        id: crypto.randomUUID()
      }));
    }
  }, [initialData]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: 'photoUrl' | 'paymentSlipUrl') => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, [field]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const validate = () => {
    const errs: string[] = [];
    if (!formData.name) errs.push("Student Name is required");
    if (!formData.mobile || formData.mobile.length < 10) errs.push("Valid Mobile Number is required");
    if (!formData.photoUrl) errs.push("Please upload a Student Photo");
    if (!formData.paymentSlipUrl) errs.push("Please upload Payment Slip");
    setErrors(errs);
    return errs.length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit({
        ...formData,
        submissionDate: formData.submissionDate || new Date().toLocaleString(),
      } as StudentAdmission);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 bg-white shadow-2xl rounded-xl border border-gray-100 animate-in fade-in duration-500">
      <header className="flex flex-col items-center text-center mb-8 border-b pb-6">
        {settings.logoUrl ? (
          <img src={settings.logoUrl} className="h-20 w-auto mb-2 object-contain" alt="Logo" />
        ) : (
          <Logo className="h-20 w-20 text-blue-700 mb-2" />
        )}
        <h1 className="text-3xl font-black text-blue-900 tracking-tight uppercase">{settings.name}</h1>
        <p className="text-gray-600 font-medium">{settings.address}</p>
        <p className="text-gray-500 text-sm">Mob: {settings.mobile}</p>
        <div className="mt-4 px-6 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-black uppercase tracking-widest">
          {initialData ? 'Edit Admission' : 'Student Enrollment'}
        </div>
      </header>

      <form onSubmit={handleSubmit} className="space-y-6">
        {errors.length > 0 && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4">
            <ul className="list-disc list-inside text-sm text-red-600 font-medium">
              {errors.map((err, i) => <li key={i}>{err}</li>)}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-400 uppercase">Admission ID</label>
            <input type="text" value={formData.admissionNo} readOnly className="w-full bg-gray-50 border border-gray-200 text-gray-500 px-4 py-3 rounded-lg font-mono text-sm" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase">Full Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full border border-gray-300 px-4 py-3 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase">Father's Name</label>
            <input type="text" name="fatherName" value={formData.fatherName} onChange={handleInputChange} className="w-full border border-gray-300 px-4 py-3 rounded-lg outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase">Mother's Name</label>
            <input type="text" name="motherName" value={formData.motherName} onChange={handleInputChange} className="w-full border border-gray-300 px-4 py-3 rounded-lg outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase">Birth Date</label>
            <input type="date" name="dob" value={formData.dob} onChange={handleInputChange} className="w-full border border-gray-300 px-4 py-3 rounded-lg outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase">Course Selection</label>
            <select name="course" value={formData.course} onChange={handleInputChange} className="w-full border border-gray-300 px-4 py-3 rounded-lg bg-white">
              {COURSES.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase">Contact Number</label>
            <input type="tel" name="mobile" value={formData.mobile} onChange={handleInputChange} className="w-full border border-gray-300 px-4 py-3 rounded-lg outline-none" />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-bold text-gray-500 uppercase">Payment Status</label>
            <div className="flex gap-4 p-2 bg-gray-50 rounded-lg border border-gray-200">
              <label className="flex items-center gap-2 cursor-pointer flex-1 justify-center py-1 rounded bg-white border border-gray-100 shadow-sm">
                <input type="radio" name="feeStatus" value="Paid" checked={formData.feeStatus === 'Paid'} onChange={handleInputChange} className="accent-green-600" />
                <span className="text-xs font-bold text-green-700">PAID</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer flex-1 justify-center py-1 rounded bg-white border border-gray-100 shadow-sm">
                <input type="radio" name="feeStatus" value="Unpaid" checked={formData.feeStatus === 'Unpaid'} onChange={handleInputChange} className="accent-red-600" />
                <span className="text-xs font-bold text-red-700">UNPAID</span>
              </label>
            </div>
          </div>
        </div>

        <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="flex flex-col items-center">
                <p className="text-[10px] font-black text-blue-800 mb-2 uppercase tracking-widest">Office UPI Payment</p>
                <div className="bg-white p-2 rounded-xl shadow-inner border border-blue-100">
                  <img src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=${settings.mobile}@ybl&pn=${settings.name}&cu=INR`} alt="QR" className="w-28 h-28" />
                </div>
                <p className="text-[10px] text-blue-600 mt-2 font-mono">{settings.mobile}@ybl</p>
             </div>
             <div className="space-y-4">
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-gray-500 uppercase">Upload Photo</label>
                  <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'photoUrl')} className="text-[10px] block w-full text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-[10px] file:font-black file:bg-blue-600 file:text-white hover:file:bg-blue-700" />
                  {formData.photoUrl && <img src={formData.photoUrl} className="w-16 h-20 object-cover rounded shadow-md border-2 border-white" />}
                </div>
                <div className="space-y-2">
                  <label className="block text-[10px] font-black text-gray-500 uppercase">Payment Slip Proof</label>
                  <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'paymentSlipUrl')} className="text-[10px] block w-full text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-[10px] file:font-black file:bg-green-600 file:text-white hover:file:bg-green-700" />
                  {formData.paymentSlipUrl && <div className="text-[10px] font-bold text-green-600 flex items-center gap-1">✅ Uploaded Successfully</div>}
                </div>
             </div>
          </div>
        </div>

        <div className="flex gap-4">
          {initialData && (
            <button type="button" onClick={onCancel} className="flex-1 py-4 bg-gray-100 text-gray-600 font-bold rounded-xl hover:bg-gray-200 transition-colors">BACK TO ADMIN</button>
          )}
          <button type="submit" className="flex-[2] py-4 bg-blue-900 text-white font-black text-lg rounded-xl shadow-xl shadow-blue-200 hover:bg-black transition-all transform active:scale-95 uppercase tracking-wider">
            {initialData ? 'Update & Save' : 'Generate Admission Record'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default AdmissionForm;
