import axios from 'axios';

const API_URL = 'http://localhost:5001/api';

// Set up axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true // Important for sending cookies
});

// Add request interceptor to include auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export interface UserProfile {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
  coverPhoto?: string;
  phone?: string;
  address?: string;
  role: number;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FlightBooking {
  _id: string;
  userId: string;
  flightId: string;
  bookingDate: string;
  passengers: number;
  totalPrice: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  flightDetails: {
    airline: string;
    flightNumber: string;
    departure: {
      airport: string;
      city: string;
      country: string;
      datetime: string;
    };
    arrival: {
      airport: string;
      city: string;
      country: string;
      datetime: string;
    };
    duration: number;
    price: number;
  };
  seatNumber: string;
  gate: string;
}

export interface HotelBooking {
  _id: string;
  userId: string;
  hotelId: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  totalPrice: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  hotelDetails: {
    name: string;
    imageUrl: string;
    address: string;
    city: string;
    country: string;
    price: number;
  };
  roomType: string;
  bookingDate: string;
}

export interface AuthResponse {
  _id: string;
  username: string;
  email: string;
  role: number;
  isVerified: boolean;
  token?: string;
}

export const getUserProfile = async (): Promise<UserProfile> => {
  try {
    const response = await api.get('/auth/me');
    return {
      _id: response.data._id,
      name: response.data.username,
      email: response.data.email,
      role: response.data.role,
      isVerified: response.data.isVerified,
      // Add any additional fields that might be needed
    };
  } catch (error) {
    console.error('Error fetching user profile:', error);
    throw error;
  }
};

export const updateUserProfile = async (data: Partial<UserProfile>): Promise<UserProfile> => {
  try {
    const response = await api.put('/auth/me', data);
    return response.data;
  } catch (error) {
    console.error('Error updating profile:', error);
    throw error;
  }
};

export const getUserFlightBookings = async (): Promise<FlightBooking[]> => {
  try {
    const response = await api.get('/bookings/flights');
    return response.data;
  } catch (error) {
    console.error('Error fetching flight bookings:', error);
    return [];
  }
};

export const getUserHotelBookings = async (): Promise<HotelBooking[]> => {
  try {
    const response = await api.get('/bookings/hotels');
    return response.data;
  } catch (error) {
    console.error('Error fetching hotel bookings:', error);
    return [];
  }
};

export const uploadProfileImage = async (file: File): Promise<{ url: string }> => {
  const formData = new FormData();
  formData.append('avatar', file);
  
  try {
    const response = await api.post('/users/upload-avatar', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return { url: response.data.url };
  } catch (error) {
    console.error('Error uploading profile image:', error);
    throw error;
  }
};

export const uploadCoverPhoto = async (file: File): Promise<{ url: string }> => {
  const formData = new FormData();
  formData.append('coverPhoto', file);
  
  try {
    const response = await api.post('/users/upload-cover', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return { url: response.data.url };
  } catch (error) {
    console.error('Error uploading cover photo:', error);
    throw error;
  }
};
