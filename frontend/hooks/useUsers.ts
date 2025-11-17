import { useQuery } from '@tanstack/react-query';
import axios from 'axios';

interface User {
  _id: string;
  name: string;
  email: string;
  role: number;
  createdAt: string;
  updatedAt: string;
}

interface UseUsersOptions {
  limit?: number;
  page?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export const useUsers = (options: UseUsersOptions = {}) => {
  const { limit = 10, page = 1, search = '', sortBy = 'createdAt', sortOrder = 'desc' } = options;

  return useQuery({
    queryKey: ['users', { limit, page, search, sortBy, sortOrder }],
    queryFn: async () => {
      const { data } = await axios.get('/api/admin/users', {
        params: {
          limit,
          page,
          search,
          sortBy,
          sortOrder,
        },
      });
      return data as { users: User[]; total: number; pages: number };
    },
    keepPreviousData: true,
  });
};

export const useUser = (userId: string) => {
  return useQuery({
    queryKey: ['user', userId],
    queryFn: async () => {
      const { data } = await axios.get(`/api/admin/users/${userId}`);
      return data as User;
    },
    enabled: !!userId,
  });
};
