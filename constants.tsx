
import { Plan, Establishment } from './types';

export const PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'Essential',
    price: 0, // Empresa paga
    benefits: ['Até 20% de desconto', 'Rede Standard', 'Barbearias de Bairro'],
    color: 'bg-slate-500',
    limitPerMonth: 99
  },
  {
    id: 'pro',
    name: 'Premium',
    price: 0, // Empresa paga
    benefits: ['Até 40% de desconto', 'Rede Executiva', 'Salões Premium', 'Consultoria IA'],
    color: 'bg-violet-600',
    limitPerMonth: 99
  },
  {
    id: 'platinum',
    name: 'Black',
    price: 0, // Empresa paga
    benefits: ['Até 60% de desconto', 'Rede VIP Exclusive', 'Spas e Visagistas', 'Prioridade na Agenda'],
    color: 'bg-emerald-500',
    limitPerMonth: 99
  }
];

export const MOCK_ESTABLISHMENTS: Establishment[] = [
  {
    id: '1',
    name: 'The Vintage Barber Co.',
    type: 'Barbershop',
    rating: 4.9,
    reviews: 1250,
    address: 'Av. Paulista, 1000 - São Paulo',
    distance: '0.8 km',
    imageUrl: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&q=80&w=800',
    services: ['Corte', 'Barba'],
    availableSlots: [{time: '10:00', isPeak: false}, {time: '18:00', isPeak: true}],
    marketPrice: 90.00,
    memberPrice: 55.00, // Desconto agressivo CarePass
    coords: [-23.5614, -46.6559]
  },
  {
    id: '2',
    name: 'Elysian Beauty Studio',
    type: 'Salon',
    rating: 4.8,
    reviews: 890,
    address: 'Rua Oscar Freire, 450 - São Paulo',
    distance: '1.2 km',
    imageUrl: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=800',
    services: ['Coloração', 'Hidratação'],
    availableSlots: [{time: '11:00', isPeak: false}],
    marketPrice: 280.00,
    memberPrice: 175.00,
    coords: [-23.5658, -46.6661]
  },
  {
    id: '3',
    name: 'Modern Gent Barbers',
    type: 'Barbershop',
    rating: 4.7,
    reviews: 540,
    address: 'Berrini, 120 - São Paulo',
    distance: '2.5 km',
    imageUrl: 'https://images.unsplash.com/photo-1599351431247-f132dd3895d6?auto=format&fit=crop&q=80&w=800',
    services: ['Skin Fade', 'Barba'],
    availableSlots: [{time: '12:00', isPeak: true}],
    marketPrice: 85.00,
    memberPrice: 49.00,
    coords: [-23.6012, -46.6923]
  },
  {
    id: '4',
    name: 'Zen Master Studio',
    type: 'Spa',
    rating: 5.0,
    reviews: 210,
    address: 'Itaim Bibi, 55 - São Paulo',
    distance: '1.9 km',
    imageUrl: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&q=80&w=800',
    services: ['Massagem', 'Limpeza'],
    availableSlots: [{time: '09:00', isPeak: false}],
    marketPrice: 350.00,
    memberPrice: 199.00,
    coords: [-23.5844, -46.6775]
  }
];
