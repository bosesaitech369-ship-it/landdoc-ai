export type UserRole = 'individual' | 'advocate' | 'registrar' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  avatar?: string;
  kycStatus: 'pending' | 'verified' | 'rejected';
  aadhaarNumber?: string;
  panNumber?: string;
}

export interface LandDocument {
  id: string;
  title: string;
  type: DocumentType;
  status: DocumentStatus;
  createdAt: string;
  updatedAt: string;
  parties: Party[];
  landDetails: LandDetails;
  stampDuty?: number;
  registrationDate?: string;
}

export type DocumentType =
  | 'sale_deed'
  | 'gift_deed'
  | 'lease_agreement'
  | 'mortgage_deed'
  | 'partition_deed'
  | 'power_of_attorney'
  | 'will'
  | 'release_deed';

export type DocumentStatus =
  | 'draft'
  | 'ai_review'
  | 'pending_review'
  | 'approved'
  | 'stamp_duty_paid'
  | 'scheduled'
  | 'registered'
  | 'rejected';

export interface Party {
  id: string;
  name: string;
  role: 'buyer' | 'seller' | 'witness' | 'guarantor';
  aadhaar: string;
  pan: string;
  address: string;
  phone: string;
  email: string;
  photo?: string;
}

export interface LandDetails {
  surveyNumber: string;
  plotNumber: string;
  area: number;
  areaUnit: 'sqft' | 'sqm' | 'acres' | 'hectares';
  address: string;
  district: string;
  state: string;
  pincode: string;
  landType: 'residential' | 'commercial' | 'agricultural' | 'industrial';
  marketValue: number;
  encumbrances: string;
  coordinates?: { lat: number; lng: number };
}

export interface Advocate {
  id: string;
  name: string;
  barCouncilId: string;
  specialization: string;
  experience: number;
  rating: number;
  location: string;
  phone: string;
  email: string;
  avatar?: string;
  fee: number;
  available: boolean;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  createdAt: string;
  documentId?: string;
}

export interface RegistrationSlot {
  id: string;
  date: string;
  time: string;
  office: string;
  available: boolean;
}
