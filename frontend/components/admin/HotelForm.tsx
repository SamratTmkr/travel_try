import React from 'react';
import { useForm } from 'react-hook-form';

interface HotelFormData {
  name: string;
  imageUrl?: string;
  address?: string;
  city?: string;
  country?: string;
  rating?: number;
  price?: number;
  freeCancellation?: boolean;
  breakfastIncluded?: boolean;
  wifi?: boolean;
  parking?: boolean;
  pool?: boolean;
}

const HotelForm: React.FC<{ onSubmit: (data: HotelFormData) => Promise<void> | void; onCancel: () => void }> = ({ onSubmit, onCancel }) => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<HotelFormData>({
    defaultValues: {
      name: '',
      imageUrl: '',
      address: '',
      city: '',
      country: '',
      rating: 4,
      price: 100,
      freeCancellation: true,
      breakfastIncluded: true,
      wifi: true,
      parking: false,
      pool: false,
    }
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="bg-white shadow overflow-hidden sm:rounded-lg p-6">
        <h3 className="text-lg font-medium text-gray-900 mb-6">Hotel Information</h3>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Name *</label>
              <input 
                {...register('name', { required: true })} 
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                placeholder="Hotel Name"
              />
              {errors.name && <p className="mt-1 text-sm text-red-600">Name is required</p>}
            </div>
            
            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Image URL</label>
              <input 
                {...register('imageUrl')} 
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                placeholder="https://example.com/image.jpg"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">City</label>
              <input 
                {...register('city')} 
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                placeholder="City name"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Country</label>
              <input 
                {...register('country')} 
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                placeholder="Country name"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Price per night ($)</label>
              <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500 sm:text-sm">$</span>
                </div>
                <input 
                  type="number" 
                  {...register('price')} 
                  className="focus:ring-blue-500 focus:border-blue-500 block w-full pl-7 pr-12 sm:text-sm border-gray-300 rounded-md p-2 border"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-sm font-medium text-gray-700">Rating</label>
              <input 
                type="number" 
                step="0.1" 
                min="0" 
                max="5"
                {...register('rating')} 
                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 p-2 border"
                placeholder="4.0"
              />
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h4 className="text-md font-medium text-gray-900 mb-4">Amenities</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="relative flex items-start">
                <div className="flex items-center h-5">
                  <input 
                    type="checkbox" 
                    {...register('freeCancellation')} 
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <span className="text-gray-700">Free Cancellation</span>
                </div>
              </label>

              <label className="relative flex items-start">
                <div className="flex items-center h-5">
                  <input 
                    type="checkbox" 
                    {...register('breakfastIncluded')} 
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <span className="text-gray-700">Breakfast Included</span>
                </div>
              </label>

              <label className="relative flex items-start">
                <div className="flex items-center h-5">
                  <input 
                    type="checkbox" 
                    {...register('wifi')} 
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <span className="text-gray-700">Free WiFi</span>
                </div>
              </label>

              <label className="relative flex items-start">
                <div className="flex items-center h-5">
                  <input 
                    type="checkbox" 
                    {...register('parking')} 
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <span className="text-gray-700">Free Parking</span>
                </div>
              </label>

              <label className="relative flex items-start">
                <div className="flex items-center h-5">
                  <input 
                    type="checkbox" 
                    {...register('pool')} 
                    className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded"
                  />
                </div>
                <div className="ml-3 text-sm">
                  <span className="text-gray-700">Swimming Pool</span>
                </div>
              </label>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-200 flex justify-end space-x-3">
            <button 
              type="button" 
              onClick={onCancel} 
              className="px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isSubmitting} 
              className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Saving...' : 'Save Hotel'}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};

export default HotelForm;
