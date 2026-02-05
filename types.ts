
export type Gender = 'Male' | 'Female' | 'Other';
export type FeeStatus = 'Paid' | 'Unpaid';

export interface CoachingSettings {
  name: string;
  address: string;
  mobile: string;
  logoUrl: string | null;
  googleSheetUrl: string; // For backend sync
  adminPassword: string;
}

export interface StudentAdmission {
  id: string;
  admissionNo: string;
  name: string;
  fatherName: string;
  motherName: string;
  dob: string;
  gender: Gender;
  mobile: string;
  course: string;
  feeStatus: FeeStatus;
  photoUrl: string | null;
  paymentSlipUrl: string | null;
  submissionDate: string;
}

export const COURSES = [
  'ADCA', 'DCA', 'DTP', 'ADIT', 'MIS', 'Tally', 
  'Typing', 'Photoshop', 'HTML', 'CSS', 'Other'
] as const;

export const DEFAULT_SETTINGS: CoachingSettings = {
  name: 'ROY INFOTECH COMPUTER EDUCATION',
  address: 'Kachchi Dargah, Banakghat Patna',
  mobile: '9060180354',
  logoUrl: null,
  googleSheetUrl: '',
  adminPassword: 'admin123'
};
