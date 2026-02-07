
export type ExperienceMode = 'MASCHINE' | 'FEMININE' | null;

export enum UserRole {
  EMPLOYEE = 'EMPLOYEE',
  PARTNER = 'PARTNER',
  HR_ADMIN = 'HR_ADMIN'
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  cpf: string;
  birthDate: string;
  companyName: string;
  registrationId: string;
  activePlanId: string;
}

export interface Plan {
  id: string;
  name: string;
  price: number;
  benefits: string[];
  color: string;
  limitPerMonth: number;
}

export interface Establishment {
  id: string;
  name: string;
  type: 'Barbershop' | 'Salon' | 'Spa';
  rating: number;
  reviews: number;
  address: string;
  distance: string;
  imageUrl: string;
  services: string[];
  availableSlots: {time: string, isPeak: boolean}[];
  marketPrice: number;
  memberPrice: number;
  coords: [number, number];
}

export interface PartnerRegistration {
  name: string;
  owner: string;
  email: string;
  phone: string;
  address: string;
  website?: string;
  instagram?: string;
  type: 'Barbershop' | 'Salon' | 'Spa';
  averagePrice: number;
  description: string;
  photos: string[];
}

export interface DashboardStats {
  totalRevenue: number;
  totalCuts: number;
  activeGoal: number;
  demographics: {
    neighborhoods: { name: string; value: number }[];
    ages: { range: string; value: number }[];
  };
  carePassHours: string[];
}
