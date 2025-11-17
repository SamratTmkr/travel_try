import axios from 'axios';
import { Flight, FlightFormData } from '../../types/flight';

// Use environment variable for API URL with fallback to localhost
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';
const FLIGHTS_ENDPOINT = `${API_URL}/api/flights`;

// Get all flights with pagination and filters
export const getFlights = async (params: {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}) => {
  try {
    const { data } = await axios.get(FLIGHTS_ENDPOINT, { 
      params,
      withCredentials: true 
    });
    return data;
  } catch (error) {
    console.error('Error fetching flights:', error);
    throw error;
  }
};

// Get single flight by ID
export const getFlightById = async (id: string): Promise<Flight> => {
  try {
    const { data } = await axios.get(`${FLIGHTS_ENDPOINT}/${id}`, { 
      withCredentials: true 
    });
    return data;
  } catch (error) {
    console.error(`Error fetching flight with ID ${id}:`, error);
    throw error;
  }
};

// Create a new flight
export const createFlight = async (flightData: FlightFormData): Promise<Flight> => {
  try {
    const { data } = await axios.post(FLIGHTS_ENDPOINT, flightData, { 
      withCredentials: true 
    });
    return data;
  } catch (error) {
    console.error('Error creating flight:', error);
    throw error;
  }
};

// Update a flight
export const updateFlight = async (id: string, flightData: Partial<FlightFormData>): Promise<Flight> => {
  try {
    const { data } = await axios.put(`${FLIGHTS_ENDPOINT}/${id}`, flightData, { 
      withCredentials: true 
    });
    return data;
  } catch (error) {
    console.error(`Error updating flight with ID ${id}:`, error);
    throw error;
  }
};

// Delete a flight
export const deleteFlight = async (id: string): Promise<void> => {
  try {
    await axios.delete(`${FLIGHTS_ENDPOINT}/${id}`, { 
      withCredentials: true 
    });
  } catch (error) {
    console.error(`Error deleting flight with ID ${id}:`, error);
    throw error;
  }
};

// Get flight statistics
export const getFlightStats = async () => {
  const { data } = await axios.get(`${API_URL}/stats`, { 
    withCredentials: true 
  });
  return data;
};
