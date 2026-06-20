export type DocumentStatus = 'valid' | 'warning' | 'critical';

export interface DocumentField {
  label: string;
  value: string;
}

export interface Document {
  id: string;
  name: string;
  type: 'Aadhaar' | 'PAN' | 'Passport' | 'Driving Licence' | 'Insurance' | 'Medical Records' | 'Education Certificates';
  maskedNumber: string;
  expiryDate?: string; // YYYY-MM-DD
  ownerId: string; // 'self' | 'parents' | 'spouse' | 'children'
  status: DocumentStatus;
  daysToExpiry?: number;
  scanDate: string;
  fields: DocumentField[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface TaskRequirement {
  id: string;
  documentType: Document['type'];
  description: string;
  isRequired: boolean;
}

export interface TaskGuidanceItem {
  id: string;
  title: string;
  icon: string;
  description: string;
  steps: string[];
  requirements: TaskRequirement[];
}

export interface FamilyMember {
  id: string;
  name: string;
  relation: 'Self' | 'Parents' | 'Spouse' | 'Children';
  avatarInitials: string;
}
