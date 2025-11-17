import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/common/Card';
import HotelForm from '../../components/admin/HotelForm';
import { toast } from 'react-toastify';

const fetchHotels = async () => {
  const { data } = await axios.get('http://localhost:5001/api/hotels');
  return data;
};

// Simple modal (small copy of admin modal style)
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
            <button onClick={onClose} className="text-gray-400 hover:text-gray-500">
              <span className="sr-only">Close</span>
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <div className="mt-2">{children}</div>
        </div>
      </div>
    </div>
  );
};

const HotelsPage: React.FC = () => {
  const { data, isLoading, isError } = useQuery({ queryKey: ['hotels'], queryFn: fetchHotels });
  const queryClient = useQueryClient();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const handleCreateHotel = async (hotelData: any) => {
    try {
      const res = await fetch('http://localhost:5001/api/hotels', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(hotelData),
      });
      if (!res.ok) throw new Error('Failed to create hotel');
      await res.json();
      toast.success('Hotel created successfully');
      setIsCreateModalOpen(false);
      queryClient.invalidateQueries({ queryKey: ['hotels'] });
    } catch (err) {
      console.error(err);
      toast.error('Failed to create hotel');
    }
  };

  if (isLoading) return <div className="p-8">Loading hotels...</div>;
  if (isError) return <div className="p-8 text-red-500">Failed to load hotels</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Hotel Management</h1>
        <div>
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          >
            Add Hotel
          </button>
        </div>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Hotels</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(data || []).map((h: any) => (
              <div key={h._id} className="p-4 border border-gray-200 rounded-md bg-white">
                <div className="flex items-center gap-4">
                  <img src={h.imageUrl || `https://picsum.photos/seed/hotel${h._id}/120/80`} alt={h.name} className="w-32 h-20 object-cover rounded" />
                  <div>
                    <h3 className="font-semibold">{h.name}</h3>
                    <p className="text-sm text-gray-500">{h.city}, {h.country}</p>
                    <p className="text-sm text-gray-700 mt-2">${h.price} / night</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
      <Modal isOpen={isCreateModalOpen} onClose={() => setIsCreateModalOpen(false)} title="Add Hotel">
        <HotelForm onSubmit={handleCreateHotel} onCancel={() => setIsCreateModalOpen(false)} />
      </Modal>
    </div>
  );
};

export default HotelsPage;
