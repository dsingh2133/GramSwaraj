export interface VillageStats {
  population: number;
  households: number;
  literacyRate: number;
  sexRatio: number; // Females per 1000 males
  budgetUtilized: number; // Percentage
  activeSchemes: number;
}

export enum GrievanceStatus {
  PENDING = 'Pending',
  IN_PROGRESS = 'In Progress',
  RESOLVED = 'Resolved',
  ESCALATED = 'Escalated',
}

export interface Grievance {
  id: string;
  category: string;
  description: string;
  location: string;
  status: GrievanceStatus;
  dateFiled: string;
  updatedAt: string;
  imageUrl?: string;
}

export interface Scheme {
  id: string;
  name: string;
  description: string;
  benefits: string;
  eligibilityCriteria: string[];
  category: 'Farmer' | 'Women' | 'Health' | 'Education' | 'Pension' | 'Housing';
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export interface InfraAsset {
  id: string;
  type: 'School' | 'Water Source' | 'Streetlight' | 'Road' | 'Health Center';
  status: 'Functional' | 'Needs Repair' | 'Critical';
  location: string;
  lastInspected: string;
  coordinates: { x: number; y: number };
}