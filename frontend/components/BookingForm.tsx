import React, { useState } from 'react';
import { PlaneIcon, BedIcon, SwapIcon, SendIcon } from './icons';

const BookingForm: React.FC = () => {
  const [activeTab, setActiveTab] = useState('flights');

  const TabButton = ({ id, label, icon }: { id: string; label: string; icon: React.ReactNode }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-2 px-4 py-3 rounded-t-lg transition-colors duration-200 ${
        activeTab === id
          ? 'text-blue-600 border-b-2 border-blue-600'
          : 'text-gray-500 hover:text-gray-800'
      }`}
    >
      {icon}
      <span className="font-medium text-sm sm:text-base">{label}</span>
    </button>
  );

  return (
    <div className="bg-white/90 backdrop-blur-sm p-4 sm:p-6 rounded-2xl shadow-2xl text-gray-700">
      <div className="flex border-b border-gray-200 mb-4">
        <TabButton id="flights" label="Flights" icon={<PlaneIcon className="w-5 h-5" />} />
        <TabButton id="stays" label="Stays" icon={<BedIcon className="w-5 h-5" />} />
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-10 gap-4 items-end">
        <div className="md:col-span-2 lg:col-span-3">
          <label className="text-xs text-gray-500">From - To</label>
          <div className="relative">
            <input 
              type="text" 
              defaultValue="New York - Kathmandu" 
              className="w-full p-2 border border-gray-300 rounded-md mt-1 focus:ring-blue-500 focus:border-blue-500"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-blue-500">
              <SwapIcon className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="md:col-span-1 lg:col-span-2">
          <label className="text-xs text-gray-500">Trip</label>
          <select className="w-full p-2 border border-gray-300 rounded-md mt-1 focus:ring-blue-500 focus:border-blue-500 bg-white">
            <option>One way</option>
            <option>Round trip</option>
          </select>
        </div>

        <div className="md:col-span-1 lg:col-span-2">
          <label className="text-xs text-gray-500">Depart - Return</label>
          <input 
            type="text" 
            defaultValue="07 March 25"
            className="w-full p-2 border border-gray-300 rounded-md mt-1 focus:ring-blue-500 focus:border-blue-500" 
            onFocus={(e) => (e.target.type = 'date')} 
            onBlur={(e) => (e.target.type = 'text')}
          />
        </div>

        <div className="md:col-span-2 lg:col-span-3">
          <label className="text-xs text-gray-500">Passenger - Class</label>
          <input 
            type="text" 
            defaultValue="1 Passenger, Economy" 
            className="w-full p-2 border border-gray-300 rounded-md mt-1 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-center mt-6 gap-4">
        <button className="text-sm text-blue-600 hover:underline font-medium self-start sm:self-center">
          + Add Promo Code
        </button>
        <button className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3 bg-[#8AB2B9] text-white rounded-lg font-semibold hover:bg-blue-500 transition-colors">
          <SendIcon className="w-5 h-5" />
          Show Flights
        </button>
      </div>
    </div>
  );
};

export default BookingForm;
