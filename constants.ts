import { VillageStats, Grievance, GrievanceStatus, Scheme, InfraAsset } from './types';

export const MOCK_VILLAGE_STATS: VillageStats = {
  population: 2450,
  households: 410,
  literacyRate: 68.5,
  sexRatio: 940,
  budgetUtilized: 72,
  activeSchemes: 14,
};

export const MOCK_GRIEVANCES: Grievance[] = [
  {
    id: 'GR-2023-001',
    category: 'Electricity',
    description: 'Transformer burnt out in East Ward, no power for 3 days.',
    location: 'Ward 4, Near Primary School',
    status: GrievanceStatus.ESCALATED,
    dateFiled: '2023-10-25',
    updatedAt: '2023-10-28',
  },
  {
    id: 'GR-2023-002',
    category: 'Water',
    description: 'Handpump leaking heavily, creating mud puddle.',
    location: 'Main Market Square',
    status: GrievanceStatus.IN_PROGRESS,
    dateFiled: '2023-10-27',
    updatedAt: '2023-10-28',
  },
  {
    id: 'GR-2023-003',
    category: 'Roads',
    description: 'Potholes on the approach road causing accidents.',
    location: 'Village Entrance',
    status: GrievanceStatus.PENDING,
    dateFiled: '2023-10-29',
    updatedAt: '2023-10-29',
  },
];

export const MOCK_INFRA: InfraAsset[] = [
  { 
    id: 'INF-1', 
    type: 'School', 
    status: 'Functional', 
    location: 'North Block', 
    lastInspected: '2023-10-01',
    coordinates: { x: 20, y: 30 }
  },
  { 
    id: 'INF-2', 
    type: 'Water Source', 
    status: 'Needs Repair', 
    location: 'West End', 
    lastInspected: '2023-10-15', 
    coordinates: { x: 65, y: 55 }
  },
  { 
    id: 'INF-3', 
    type: 'Health Center', 
    status: 'Functional', 
    location: 'Center', 
    lastInspected: '2023-09-20', 
    coordinates: { x: 45, y: 40 }
  },
  { 
    id: 'INF-4', 
    type: 'Streetlight', 
    status: 'Critical', 
    location: 'Temple Road', 
    lastInspected: '2023-10-28', 
    coordinates: { x: 80, y: 20 }
  },
  { 
    id: 'INF-5', 
    type: 'Road', 
    status: 'Needs Repair', 
    location: 'South Approach', 
    lastInspected: '2023-10-25', 
    coordinates: { x: 30, y: 80 }
  },
];

export const GOV_SCHEMES: Scheme[] = [
  {
    id: 'PM-KISAN',
    name: 'PM Kisan Samman Nidhi',
    description: 'Income support of ₹6,000 per year for farmers.',
    benefits: '₹6000/year',
    eligibilityCriteria: ['Landholding farmer', 'Not a tax payer'],
    category: 'Farmer',
  },
  {
    id: 'PM-AWAS',
    name: 'PM Awas Yojana (Gramin)',
    description: 'Financial assistance for construction of pucca house.',
    benefits: '₹1.20 Lakh subsidy',
    eligibilityCriteria: ['Homeless', 'Living in kutcha house'],
    category: 'Housing',
  },
];

export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'hi', name: 'हिंदी' },
];