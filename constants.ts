import { ReliefRequest, RequestStatus, RequestType, Resource, UrgencyLevel, Volunteer } from './types';

export const INITIAL_REQUESTS: ReliefRequest[] = [
  {
    id: 'req-1',
    requesterName: 'Alice Johnson',
    location: 'District 4, 123 Maple St',
    description: 'Flooding in basement, elderly resident needs evacuation. Power is out.',
    type: RequestType.RESCUE,
    urgency: UrgencyLevel.CRITICAL,
    status: RequestStatus.OPEN,
    timestamp: Date.now() - 1000 * 60 * 60 * 2, // 2 hours ago
    aiAnalysis: 'Requires immediate boat rescue. High risk due to elderly resident.'
  },
  {
    id: 'req-2',
    requesterName: 'Community Center B',
    location: 'Downtown Shelter',
    description: 'Running low on potable water and blankets for 50 people.',
    type: RequestType.FOOD_WATER,
    urgency: UrgencyLevel.HIGH,
    status: RequestStatus.IN_PROGRESS,
    timestamp: Date.now() - 1000 * 60 * 60 * 5,
    assignedVolunteerId: 'vol-1'
  },
  {
    id: 'req-3',
    requesterName: 'John Doe',
    location: 'Northside Apartments',
    description: 'Minor injury, cut on leg, need first aid kit.',
    type: RequestType.MEDICAL,
    urgency: UrgencyLevel.MEDIUM,
    status: RequestStatus.OPEN,
    timestamp: Date.now() - 1000 * 60 * 30,
  },
  {
    id: 'req-4',
    requesterName: 'Sarah Smith',
    location: 'West End',
    description: 'Tree fell on driveway, cannot leave house with car. Safe inside.',
    type: RequestType.OTHER,
    urgency: UrgencyLevel.LOW,
    status: RequestStatus.OPEN,
    timestamp: Date.now() - 1000 * 60 * 60 * 12,
  },
  {
    id: 'req-5',
    requesterName: 'General Hospital',
    location: 'Central District',
    description: 'Urgent need for O- blood type donors.',
    type: RequestType.MEDICAL,
    urgency: UrgencyLevel.CRITICAL,
    status: RequestStatus.OPEN,
    timestamp: Date.now() - 1000 * 60 * 15,
  }
];

export const INITIAL_RESOURCES: Resource[] = [
  { id: 'res-1', name: 'Bottled Water', quantity: 500, unit: 'cases', location: 'Warehouse A', category: 'FOOD' },
  { id: 'res-2', name: 'First Aid Kits', quantity: 150, unit: 'kits', location: 'Warehouse B', category: 'MEDICAL' },
  { id: 'res-3', name: 'Generators', quantity: 10, unit: 'units', location: 'Central Hub', category: 'EQUIPMENT' },
  { id: 'res-4', name: 'Blankets', quantity: 1000, unit: 'pcs', location: 'Warehouse A', category: 'EQUIPMENT' },
  { id: 'res-5', name: 'MREs (Meals)', quantity: 2000, unit: 'packs', location: 'Warehouse A', category: 'FOOD' },
];

export const INITIAL_VOLUNTEERS: Volunteer[] = [
  { 
    id: 'vol-1', 
    name: 'Mike Ross', 
    skills: ['First Aid', 'Driving', 'Swimming'], 
    status: 'BUSY', 
    location: 'Downtown',
    bio: 'Certified EMT with 5 years of field experience. Specialist in water rescue and rapid response logistics. Equipped with 4WD vehicle.',
    contact: '+1 (555) 012-3456'
  },
  { 
    id: 'vol-2', 
    name: 'Rachel Zane', 
    skills: ['Coordination', 'Medical', 'Logistics'], 
    status: 'AVAILABLE', 
    location: 'Central Hub',
    bio: 'Senior logistics coordinator with a background in nursing. Expert in supply chain management for medical resources.',
    contact: '+1 (555) 012-7890'
  },
  { 
    id: 'vol-3', 
    name: 'Harvey Specter', 
    skills: ['Leadership', 'Negotiation', 'Driving'], 
    status: 'AVAILABLE', 
    location: 'District 4',
    bio: 'Former military officer specializing in team leadership and crisis negotiation. Can operate heavy machinery.',
    contact: '+1 (555) 012-4567'
  },
];