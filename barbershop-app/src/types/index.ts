export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // em minutos
  icon: string;
}

export interface Barber {
  id: string;
  name: string;
  photo: string;
  specialty: string;
  rating: number;
  experience: string;
}

export interface Appointment {
  id: string;
  service: Service;
  barber: Barber;
  date: Date;
  time: string;
  status: 'scheduled' | 'completed' | 'cancelled';
  totalPrice: number;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export type RootStackParamList = {
  MainTabs: undefined;
  Home: undefined;
  Services: undefined;
  Barbers: undefined;
  Profile: undefined;
  BookAppointment: {
    service?: Service;
    barber?: Barber;
  };
};
