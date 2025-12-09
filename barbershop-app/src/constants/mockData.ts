import { Service, Barber, Appointment } from '../types';

export const SERVICES: Service[] = [
  {
    id: '1',
    name: 'Corte Clássico',
    description: 'Corte tradicional com tesoura e máquina',
    price: 45,
    duration: 30,
    icon: 'content-cut',
  },
  {
    id: '2',
    name: 'Barba',
    description: 'Aparar e modelar barba com navalha',
    price: 35,
    duration: 20,
    icon: 'face',
  },
  {
    id: '3',
    name: 'Corte + Barba',
    description: 'Combo completo de corte e barba',
    price: 70,
    duration: 50,
    icon: 'checkroom',
  },
  {
    id: '4',
    name: 'Degradê',
    description: 'Corte degradê moderno',
    price: 55,
    duration: 40,
    icon: 'auto-awesome',
  },
  {
    id: '5',
    name: 'Sobrancelha',
    description: 'Design e modelagem de sobrancelhas',
    price: 15,
    duration: 15,
    icon: 'visibility',
  },
  {
    id: '6',
    name: 'Platinado',
    description: 'Descoloração completa',
    price: 120,
    duration: 90,
    icon: 'star',
  },
];

export const BARBERS: Barber[] = [
  {
    id: '1',
    name: 'João Silva',
    photo: '👨🏻',
    specialty: 'Cortes Clássicos',
    rating: 4.9,
    experience: '8 anos',
  },
  {
    id: '2',
    name: 'Pedro Santos',
    photo: '👨🏽',
    specialty: 'Degradês',
    rating: 4.8,
    experience: '6 anos',
  },
  {
    id: '3',
    name: 'Carlos Oliveira',
    photo: '👨🏾',
    specialty: 'Barbas',
    rating: 4.7,
    experience: '5 anos',
  },
  {
    id: '4',
    name: 'Ricardo Lima',
    photo: '👨🏻‍🦰',
    specialty: 'Cortes Modernos',
    rating: 4.9,
    experience: '7 anos',
  },
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  {
    id: '1',
    service: SERVICES[2],
    barber: BARBERS[0],
    date: new Date(2025, 11, 15, 10, 0),
    time: '10:00',
    status: 'scheduled',
    totalPrice: 70,
  },
  {
    id: '2',
    service: SERVICES[0],
    barber: BARBERS[1],
    date: new Date(2025, 11, 20, 14, 30),
    time: '14:30',
    status: 'scheduled',
    totalPrice: 45,
  },
];

export const TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00',
];
