// Dados mockados para o painel administrativo

export interface Service {
  id: string;
  name: string;
  duration: number; // em minutos
  price: number;
  barbers: string[];
}

export interface Barber {
  id: string;
  name: string;
  phone: string;
  email: string;
  photo: string;
  totalCuts: number;
  totalRevenue: number;
}

export interface Appointment {
  id: string;
  clientName: string;
  clientPhone: string;
  service: string;
  barber: string;
  date: string;
  time: string;
  status: 'confirmed' | 'completed' | 'cancelled';
}

export const mockServices: Service[] = [
  {
    id: '1',
    name: 'Corte de Cabelo',
    duration: 45,
    price: 50,
    barbers: ['1', '2']
  },
  {
    id: '2',
    name: 'Barba',
    duration: 30,
    price: 40,
    barbers: ['1', '2']
  },
  {
    id: '3',
    name: 'Tratamento de Cabelo',
    duration: 40,
    price: 35,
    barbers: ['1']
  },
  {
    id: '4',
    name: 'Combo Completo',
    duration: 75,
    price: 80,
    barbers: ['1', '2']
  }
];

export const mockBarbers: Barber[] = [
  {
    id: '1',
    name: 'Vinicius Wolf',
    phone: '(63) 99198-8437',
    email: 'vinicius@wolfbarbearia.com',
    photo: '/src/assets/barber-1.jpg',
    totalCuts: 245,
    totalRevenue: 12250
  },
  {
    id: '2',
    name: 'Junior Barber',
    phone: '(63) 99876-5432',
    email: 'junior@wolfbarbearia.com',
    photo: '/src/assets/barber-2.jpg',
    totalCuts: 198,
    totalRevenue: 9900
  }
];

export const mockAppointments: Appointment[] = [
  {
    id: '1',
    clientName: 'Eduardo Rodrigues',
    clientPhone: '(63) 99123-4567',
    service: 'Corte de Cabelo',
    barber: 'Vinicius Wolf',
    date: '2025-02-15',
    time: '09:00',
    status: 'confirmed'
  },
  {
    id: '2',
    clientName: 'Gustavo Sousa',
    clientPhone: '(63) 99234-5678',
    service: 'Barba',
    barber: 'Junior Barber',
    date: '2025-02-15',
    time: '10:00',
    status: 'confirmed'
  },
  {
    id: '3',
    clientName: 'Carlos Silva',
    clientPhone: '(63) 99345-6789',
    service: 'Combo Completo',
    barber: 'Vinicius Wolf',
    date: '2025-02-15',
    time: '14:00',
    status: 'completed'
  },
  {
    id: '4',
    clientName: 'Rafael Santos',
    clientPhone: '(63) 99456-7890',
    service: 'Corte de Cabelo',
    barber: 'Junior Barber',
    date: '2025-02-14',
    time: '16:00',
    status: 'cancelled'
  }
];

export const monthlyRevenue = [
  { month: 'Set/24', revenue: 8500 },
  { month: 'Out/24', revenue: 9200 },
  { month: 'Nov/24', revenue: 10100 },
  { month: 'Dez/24', revenue: 11500 },
  { month: 'Jan/25', revenue: 10800 },
  { month: 'Fev/25', revenue: 12400 }
];

export const serviceDistribution = [
  { service: 'Corte de Cabelo', count: 145, percentage: 45 },
  { service: 'Barba', count: 98, percentage: 30 },
  { service: 'Combo Completo', count: 52, percentage: 16 },
  { service: 'Tratamento', count: 28, percentage: 9 }
];

export const dashboardMetrics = {
  todayRevenue: 850,
  monthRevenue: 12400,
  todayCuts: 8,
  monthCuts: 124,
  averageTicket: 68.5,
  activeClients: 342
};
