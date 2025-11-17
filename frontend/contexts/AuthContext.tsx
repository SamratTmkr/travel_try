import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { login as loginApi, signup as signupApi, logout as logoutApi, getCurrentUser } from '../components/api/loginApi';

export interface User {
  _id: string;
  name: string;
  email: string;
  role: number; // 0 for regular user, 1 for admin
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  completeVerification: (userData: User, token?: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      try {
        // First check if we have a user in localStorage
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          setUser(userData);
          return;
        }
        
        // If no user in localStorage, try to fetch current user from API
        const userData = await getCurrentUser();
        if (userData) {
          localStorage.setItem('user', JSON.stringify(userData));
          setUser(userData);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error('Error loading user:', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, []);

  const login = async (email: string, password: string): Promise<User> => {
    const userData = await loginApi({ email, password });
    if (userData) {
      // Ensure we have the complete user data with role
      if (userData.role === undefined) {
        console.warn('User role not found in login response, defaulting to regular user');
        userData.role = 0;
      }
      // Store the user data in localStorage
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);
    }
    return userData;
  };

  const signup = async (name: string, email: string, password: string) => {
    const userData = await signupApi({ name, email, password });
    setUser(userData);
  };

  const completeVerification = (userData: User, token?: string) => {
    try {
      if (token) {
        localStorage.setItem('token', token);
      }
      if (userData) {
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
      }
    } catch (err) {
      console.error('Error completing verification:', err);
    }
  };

  const logout = async () => {
    try {
      await logoutApi();
    } catch (error) {
      console.error('Error during logout:', error);
    } finally {
      // Always clear the user from state and localStorage
      localStorage.removeItem('user');
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, completeVerification }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
