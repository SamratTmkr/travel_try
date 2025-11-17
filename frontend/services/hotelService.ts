export interface Hotel {
  _id: string;
  name: string;
  images: string[];
  address: string;
  city: string;
  country: string;
  rating: number;
  amenities: string[];
  description: string;
  price: number;
  freeCancellation: boolean;
  breakfastIncluded: boolean;
  wifi: boolean;
  parking: boolean;
  pool: boolean;
  distanceFromCenter: number;
  reviewCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface HotelSearchParams {
  destination?: string;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  rooms?: number;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  amenities?: string[];
  sortBy?: 'recommended' | 'price_asc' | 'price_desc' | 'rating' | 'distance';
  limit?: number;
  page?: number;
}

const API_URL = process.env.VITE_API_URL || 'http://localhost:5001/api';

// Helper function to handle API responses
const handleResponse = async (response: Response) => {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || 'Something went wrong');
  }
  return response.json();
};

// Using the API_URL defined above

export const searchHotels = async (params: HotelSearchParams = {}): Promise<{ data: Hotel[]; total: number }> => {
  try {
    // Convert params to query string
    const queryParams = new URLSearchParams();
    
    // Add non-empty parameters to the query
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== '') {
        if (Array.isArray(value)) {
          value.forEach(item => queryParams.append(key, item));
        } else {
          queryParams.append(key, String(value));
        }
      }
    });

    const response = await fetch(`${API_URL}/hotels?${queryParams.toString()}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
    });

    return handleResponse(response);
  } catch (error) {
    console.error('Error searching hotels:', error);
    throw error;
  }
};

export const getHotelById = async (id: string): Promise<Hotel | undefined> => {
  try {
    const response = await fetch(`${API_URL}/hotels/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include' // Include cookies for authentication if needed
    });

    return handleResponse(response);
  } catch (error) {
    console.error('Error fetching hotel by id', error);
    return undefined;
  }
};

export interface BookingRequest {
  hotelId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  rooms: number;
  totalPrice: number;
  paymentMethod: string;
  guestInfo: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    specialRequests?: string;
  };
}

export const bookHotel = async (booking: BookingRequest) => {
  try {
    const response = await fetch(`${API_URL}/bookings`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      credentials: 'include',
      body: JSON.stringify(booking),
    });

    return handleResponse(response);
  } catch (error) {
    console.error('Error booking hotel:', error);
    throw error;
  }
};
