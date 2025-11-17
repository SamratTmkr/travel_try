import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  getFlights, 
  getFlightById, 
  createFlight, 
  updateFlight, 
  deleteFlight,
  getFlightStats
} from '../services/admin/flightService';
import { Flight, FlightFormData } from '../types/flight';
import { toast } from 'react-toastify';

export const useFlights = (params = {}) => {
  return useQuery({
    queryKey: ['flights', params],
    queryFn: () => getFlights(params),
    keepPreviousData: true,
  });
};

export const useFlight = (id: string) => {
  return useQuery({
    queryKey: ['flight', id],
    queryFn: () => getFlightById(id),
    enabled: !!id,
  });
};

export const useCreateFlight = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: FlightFormData) => createFlight(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['flights'] });
      toast.success('Flight created successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to create flight');
    },
  });
};

export const useUpdateFlight = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<FlightFormData> }) => 
      updateFlight(id, data),
    onSuccess: (data, { id }) => {
      queryClient.invalidateQueries({ queryKey: ['flights'] });
      queryClient.invalidateQueries({ queryKey: ['flight', id] });
      toast.success('Flight updated successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to update flight');
    },
  });
};

export const useDeleteFlight = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (id: string) => deleteFlight(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['flights'] });
      toast.success('Flight deleted successfully');
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.message || 'Failed to delete flight');
    },
  });
};

export const useFlightStats = () => {
  return useQuery({
    queryKey: ['flightStats'],
    queryFn: getFlightStats,
  });
};
