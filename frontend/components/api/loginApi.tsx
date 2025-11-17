import axios from 'axios';

const API_URL = process.env.VITE_API_URL || 'http://localhost:5001/api';

interface LoginCredentials {
  email: string;
  password: string;
}

interface SignupData extends LoginCredentials {
  name: string;
}

export const login = async (credentials: LoginCredentials) => {
  const response = await axios.post(`${API_URL}/auth/login`, credentials, {
    withCredentials: true, // For httpOnly cookies
  });
  return response.data;
};

export const signup = async (userData: SignupData) => {
  const response = await axios.post(`${API_URL}/auth/register`, userData, {
    withCredentials: true,
  });
  return response.data;
};

export const logout = async () => {
  const response = await axios.post(`${API_URL}/auth/logout`, {}, {
    withCredentials: true,
  });
  return response.data;
};

export const getCurrentUser = async () => {
  const response = await axios.get(`${API_URL}/auth/me`, {
    withCredentials: true,
  });
  return response.data;
};