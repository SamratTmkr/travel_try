export interface Location {
  _id?: string;
  airport: string;
  city: string;
  country: string;
  terminal?: string;
  gate?: string;
  datetime: string; // ISO date string
}

export interface Fare {
  economy: number;
  business: number;
  firstClass: number;
}

export interface AvailableSeats {
  economy: number;
  business: number;
  firstClass: number;
}

export interface Flight {
  _id: string;
  flightNumber: string;
  airline: string;
  aircraft: string;
  departure: Location;
  arrival: Location;
  duration: number; // in minutes
  durationFormatted?: string; // formatted as "Xh Ym"
  fares: Fare;
  availableSeats: AvailableSeats;
  status: 'scheduled' | 'delayed' | 'departed' | 'arrived' | 'cancelled';
  stops?: Location[];
  createdBy?: {
    _id: string;
    name: string;
    email: string;
  };
  createdAt?: string;
  updatedAt?: string;
}

export interface FlightSearchParams {
  from?: string;
  to?: string;
  departureDate?: string;
  returnDate?: string;
  passengers?: number;
  class?: 'economy' | 'business' | 'firstClass';
  page?: number;
  limit?: number;
}

export interface FlightsResponse {
  flights: Flight[];
  totalPages: number;
  currentPage: number;
  totalFlights: number;
}

export interface FlightFormData {
  flightNumber: string;
  airline: string;
  aircraft: string;
  departure: Omit<Location, '_id'>;
  arrival: Omit<Location, '_id'>;
  duration: number;
  fares: Fare;
  availableSeats: AvailableSeats;
  status?: Flight['status'];
  stops?: Omit<Location, '_id'>[];
}
