import { useState } from 'react';
import { useQuery, useMutation, useQueryClient, QueryClient } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { PlusIcon, PencilIcon, TrashIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import { format } from 'date-fns';
import { toast } from 'react-toastify';

import { Flight, FlightFormData } from '../../types/flight';
import { useFlights, useDeleteFlight, useCreateFlight, useUpdateFlight } from '../../hooks/useFlights';
import FlightForm from '../../components/admin/FlightForm';
import HotelForm from '../../components/admin/HotelForm';

// Simple modal component since the common one is missing
const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }) => {
  if (!isOpen) return null;
  
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity" aria-hidden="true">
          <div className="absolute inset-0 bg-gray-500 opacity-75"></div>
        </div>
        <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
        <div className="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full sm:p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg leading-6 font-medium text-gray-900">{title}</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-500"
            >
              <span className="sr-only">Close</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="mt-2">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
};

// Simple button component
const Button = ({ 
  children, 
  onClick, 
  className = '', 
  disabled = false 
}: { 
  children: React.ReactNode; 
  onClick: () => void; 
  className?: string;
  disabled?: boolean;
}) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
  >
    {children}
  </button>
);

const FlightsPage = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isHotelModalOpen, setIsHotelModalOpen] = useState(false);
  const [editingFlight, setEditingFlight] = useState<Flight | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<{
    status: string;
    sortBy: string;
    sortOrder: 'asc' | 'desc';
    page: number;
  }>({
    status: '',
    sortBy: 'departure',
    sortOrder: 'asc',
    page: 1,
  });

  const queryClient = useQueryClient();
  const { data, isLoading, error } = useFlights({
    search: searchTerm,
    status: filters.status,
    sortBy: filters.sortBy,
    sortOrder: filters.sortOrder,
    page: filters.page,
  });

  const deleteMutation = useDeleteFlight();
  const createMutation = useCreateFlight();
  const updateMutation = useUpdateFlight();
  
  const flights = (data as any)?.flights || [];
  const totalPages = (data as any)?.totalPages || 1;
  const currentPage = (data as any)?.currentPage || 1;
  const totalFlights = (data as any)?.totalFlights || 0;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // The search will be handled by the query params in the useFlights hook
  };

  const handleCreateFlight = async (flightData: FlightFormData) => {
    try {
      await createMutation.mutateAsync(flightData);
      toast.success('Flight created successfully');
      setIsCreateModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ['flights'] });
    } catch (error) {
      toast.error('Failed to create flight');
    }
  };

  const handleCreateHotel = async (hotelData: any) => {
    try {
      const res = await fetch('http://localhost:5001/api/hotels', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(hotelData),
      });
      if (!res.ok) throw new Error('Failed to create hotel');
      const created = await res.json();
      toast.success('Hotel created successfully');
      setIsHotelModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ['hotels'] });
    } catch (err) {
      console.error(err);
      toast.error('Failed to create hotel');
    }
  };

  const handleUpdateFlight = async (flightData: FlightFormData) => {
    if (!editingFlight) return;
    
    try {
      await updateMutation.mutateAsync({ id: editingFlight._id, data: flightData });
      toast.success('Flight updated successfully');
      setEditingFlight(null);
      queryClient.invalidateQueries({ queryKey: ['flights'] });
    } catch (error) {
      toast.error('Failed to update flight');
    }
  };

  const handleSubmit = (data: FlightFormData) => {
    if (editingFlight) {
      handleUpdateFlight(data);
    } else {
      handleCreateFlight(data);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this flight?')) {
      try {
        await deleteMutation.mutateAsync(id);
        toast.success('Flight deleted successfully');
      } catch (error) {
        toast.error('Failed to delete flight');
      }
    }
  };

  if (isLoading) {
    return <div>Loading flights...</div>;
  }

  if (error) {
    return <div>Error loading flights</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Flight Management</h1>
        <div className="flex gap-3">
          <Button
            onClick={() => setIsCreateModalOpen(true)}
            className="mt-4 md:mt-0"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Add Flight
          </Button>
          <Button
            onClick={() => setIsHotelModalOpen(true)}
            className="mt-4 md:mt-0 bg-green-600 hover:bg-green-700"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Add Hotel
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white shadow rounded-lg p-6 mb-8">
        <form onSubmit={handleSearch} className="mb-6">
          <div className="flex">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search flights..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              />
            </div>
          </div>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              id="status"
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="">All Status</option>
              <option value="scheduled">Scheduled</option>
              <option value="delayed">Delayed</option>
              <option value="departed">Departed</option>
              <option value="arrived">Arrived</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div>
            <label htmlFor="sortBy" className="block text-sm font-medium text-gray-700 mb-1">
              Sort By
            </label>
            <select
              id="sortBy"
              value={filters.sortBy}
              onChange={(e) => setFilters({ ...filters, sortBy: e.target.value })}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="departure">Departure Time</option>
              <option value="arrival">Arrival Time</option>
              <option value="airline">Airline</option>
              <option value="flightNumber">Flight Number</option>
            </select>
          </div>
          <div>
            <label htmlFor="sortOrder" className="block text-sm font-medium text-gray-700 mb-1">
              Sort Order
            </label>
            <select
              id="sortOrder"
              value={filters.sortOrder}
              onChange={(e) => setFilters({ ...filters, sortOrder: e.target.value })}
              className="block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-blue-500 focus:border-blue-500 sm:text-sm rounded-md"
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Flights List */}
      <div className="bg-white shadow overflow-hidden sm:rounded-lg">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Flight
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Route
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Departure
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Arrival
                </th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {flights.map((flight: Flight) => (
                <tr key={flight._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{flight.airline}</div>
                    <div className="text-sm text-gray-500">{flight.flightNumber}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {flight.departure.airport} → {flight.arrival.airport}
                    </div>
                    <div className="text-sm text-gray-500">
                      {flight.departure.city} → {flight.arrival.city}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {format(new Date(flight.departure.datetime), 'MMM d, yyyy')}
                    </div>
                    <div className="text-sm text-gray-500">
                      {format(new Date(flight.departure.datetime), 'h:mm a')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {format(new Date(flight.arrival.datetime), 'MMM d, yyyy')}
                    </div>
                    <div className="text-sm text-gray-500">
                      {format(new Date(flight.arrival.datetime), 'h:mm a')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        flight.status === 'scheduled'
                          ? 'bg-green-100 text-green-800'
                          : flight.status === 'cancelled'
                          ? 'bg-red-100 text-red-800'
                          : flight.status === 'delayed'
                          ? 'bg-yellow-100 text-yellow-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {flight.status.charAt(0).toUpperCase() + flight.status.slice(1)}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button
                      onClick={() => setEditingFlight(flight)}
                      className="text-blue-600 hover:text-blue-900 mr-4"
                    >
                      <PencilIcon className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(flight._id)}
                      className="text-red-600 hover:text-red-900"
                      disabled={deleteMutation.isPending}
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-4 flex justify-between items-center">
          <div className="text-sm text-gray-700">
            Showing <span className="font-medium">{(currentPage - 1) * 10 + 1}</span> to{' '}
            <span className="font-medium">{Math.min(currentPage * 10, totalFlights)}</span> of{' '}
            <span className="font-medium">{totalFlights}</span> results
          </div>
          <div className="flex space-x-2">
            <button
              disabled={currentPage === 1}
              className="px-4 py-2 border rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => setFilters(prev => ({ ...prev, page: prev.page - 1 }))}
            >
              Previous
            </button>
            <button
              disabled={currentPage >= totalPages}
              className="px-4 py-2 border rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={() => setFilters(prev => ({ ...prev, page: prev.page + 1 }))}
            >
              Next
            </button>
          </div>
        </div>
      )}

      {/* Create Flight Modal */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Add New Flight"
      >
        <FlightForm
          onSubmit={async (data) => {
            await handleCreateFlight(data as FlightFormData);
          }}
          onCancel={() => setIsCreateModalOpen(false)}
        />
      </Modal>

      <Modal
        isOpen={isHotelModalOpen}
        onClose={() => setIsHotelModalOpen(false)}
        title="Add New Hotel"
      >
        <HotelForm
          onSubmit={async (data) => {
            await handleCreateHotel(data);
          }}
          onCancel={() => setIsHotelModalOpen(false)}
        />
      </Modal>

      {/* Edit Flight Modal */}
      {editingFlight && (
        <Modal
          isOpen={!!editingFlight}
          onClose={() => setEditingFlight(null)}
          title={`Edit Flight ${editingFlight.flightNumber}`}
        >
          <FlightForm
            initialData={editingFlight || undefined}
            onSubmit={handleSubmit}
            onCancel={() => {
              setEditingFlight(null);
              setIsCreateModalOpen(false);
            }}
            isLoading={false}
          />
        </Modal>
      )}
    </div>
  );
};

export default FlightsPage;
