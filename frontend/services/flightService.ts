import axios from 'axios';

const API_URL = 'http://localhost:5001/api/flights';

interface FlightSearchParams {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate?: string;
  passengers: number;
  cabinClass: string;
  tripType: 'one-way' | 'round-trip' | 'multi-city';
}

export interface FlightLeg {
  id: string;
  airline: string;
  airlineLogo: string;
  flightNumber: string;
  departure: {
    airport: string;
    time: string;
    city: string;
  };
  arrival: {
    airport: string;
    time: string;
    city: string;
  };
  duration: string;
  stops: number;
  price: number;
  departureDate: string;
  returnDate?: string;
}

export const searchFlights = async (params: FlightSearchParams): Promise<FlightLeg[]> => {
  try {
    // Call backend flights endpoint with relevant query params
    const response = await axios.get(API_URL, {
      params: {
        from: params.origin,
        to: params.destination,
        departureDate: params.departureDate,
        returnDate: params.returnDate,
        passengers: params.passengers,
        class: params.cabinClass
      }
    });

    // Backend returns { flights, totalPages, currentPage, totalFlights }
    const flights = response.data?.flights || [];

    // Map backend flight documents to frontend FlightLeg shape
    const mapped: FlightLeg[] = flights.map((f: any) => {
      const cabinKey = params.cabinClass === 'firstClass' ? 'firstClass' : (params.cabinClass === 'business' ? 'business' : 'economy');
      const fare = f.fares?.[cabinKey] ?? 0;

      // Format duration from minutes to "Xh Ym"
      const durationMinutes = typeof f.duration === 'number' ? f.duration : parseInt(f.duration || '0', 10);
      const hours = Math.floor(durationMinutes / 60);
      const minutes = durationMinutes % 60;
      const durationStr = `${hours}h ${minutes}m`;

      return {
        id: f._id,
        airline: f.airline,
        airlineLogo: `https://picsum.photos/seed/${encodeURIComponent(f.airline || 'airline')}/64/64`,
        flightNumber: f.flightNumber,
        departure: {
          airport: f.departure?.airport || '',
          time: new Date(f.departure?.datetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          city: f.departure?.city || ''
        },
        arrival: {
          airport: f.arrival?.airport || '',
          time: new Date(f.arrival?.datetime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          city: f.arrival?.city || ''
        },
        duration: durationStr,
        stops: Array.isArray(f.stops) ? f.stops.length : 0,
        price: fare,
        departureDate: f.departure?.datetime ? new Date(f.departure.datetime).toISOString().split('T')[0] : '',
        returnDate: f.arrival?.datetime ? new Date(f.arrival.datetime).toISOString().split('T')[0] : undefined
      } as FlightLeg;
    });

    return mapped;
  } catch (error) {
    console.error('Error searching flights:', error);
    // Fallback: return mock data filtered by origin/destination
    try {
      return mockFlights.filter(flight => {
        return (
          flight.departure.city.toLowerCase().includes(params.origin.toLowerCase()) &&
          flight.arrival.city.toLowerCase().includes(params.destination.toLowerCase())
        );
      });
    } catch (err) {
      throw error;
    }
  }
};

// Get a single flight by ID
export const getFlightById = async (id: string): Promise<FlightLeg> => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching flight:', error);
    // For development, return a mock flight if the API call fails
    const mockFlight = mockFlights.find(flight => flight.id === id);
    if (mockFlight) return mockFlight;
    throw new Error('Flight not found');
  }
};

// Mock data for development
const mockFlights: FlightLeg[] = [
  {
    id: '1',
    airline: 'Emirates',
    airlineLogo: 'https://companieslogo.com/img/orig/EK.D.DU-b3378d38.png?t=1635325992',
    flightNumber: 'EK 123',
    departure: {
      airport: 'KTM',
      time: '12:00 PM',
      city: 'Kathmandu'
    },
    arrival: {
      airport: 'JFK',
      time: '02:28 PM',
      city: 'New York'
    },
    duration: '2h 28m',
    stops: 0,
    price: 104,
    departureDate: '2025-03-07',
    returnDate: '2025-03-14'
  },
  // Add more mock flights as needed
];

// Book a flight via backend
export const bookFlight = async (booking: {
  flightId: string;
  userId?: string;
  passengers: number;
  cabinClass?: 'economy' | 'business' | 'firstClass';
  totalPrice: number;
}) => {
  try {
    const res = await axios.post('http://localhost:5001/api/bookings/flight', booking, { withCredentials: true });
    return res.data;
  } catch (err) {
    console.error('Error booking flight', err);
    throw err;
  }
};
