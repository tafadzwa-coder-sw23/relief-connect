export enum UrgencyLevel {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export enum RequestStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  RESOLVED = 'RESOLVED'
}

export enum RequestType {
  MEDICAL = 'MEDICAL',
  FOOD_WATER = 'FOOD_WATER',
  SHELTER = 'SHELTER',
  RESCUE = 'RESCUE',
  OTHER = 'OTHER'
}

export interface ReliefRequest {
  id: string;
  requesterName: string;
  location: string;
  description: string;
  type: RequestType;
  urgency: UrgencyLevel;
  status: RequestStatus;
  timestamp: number;
  assignedVolunteerId?: string;
  aiAnalysis?: string; // Short AI generated summary or tag
}

export interface Resource {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  location: string;
  category: 'MEDICAL' | 'FOOD' | 'EQUIPMENT' | 'PERSONNEL';
}

export interface Volunteer {
  id: string;
  name: string;
  skills: string[];
  status: 'AVAILABLE' | 'BUSY';
  location: string;
  bio?: string;
  contact?: string;
}

export enum UserRole {
  AFFECTED = 'AFFECTED',
  VOLUNTEER = 'VOLUNTEER',
  COORDINATOR = 'COORDINATOR'
}