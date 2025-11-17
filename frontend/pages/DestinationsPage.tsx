import React from 'react';
import { useNavigate } from 'react-router-dom';
import { popularDestinations } from '../data/destinations';
import DestinationCard from '../components/DestinationCard';
import { ChevronLeftIcon } from '../components/icons';

const DestinationsPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center text-blue-600 hover:text-blue-800 mb-4"
          >
            <ChevronLeftIcon className="w-5 h-5 mr-2" />
            Back to Home
          </button>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Popular Destinations</h1>
          <p className="text-gray-600">Discover amazing places to visit around the world</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {popularDestinations.map((destination, index) => (
            <DestinationCard 
              key={`${destination.name}-${index}`} 
              destination={destination} 
            />
          ))}
        </div>
      </main>
    </div>
  );
};

export default DestinationsPage;
