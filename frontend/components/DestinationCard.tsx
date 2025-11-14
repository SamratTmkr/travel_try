
import React from 'react';
import type { Destination } from '../types';
import { HeartIcon } from './icons';

interface DestinationCardProps {
  destination: Destination;
}

const DestinationCard: React.FC<DestinationCardProps> = ({ destination }) => {
  return (
    <div className="group rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
      <div className="relative">
        <img
          src={destination.imageUrl}
          alt={destination.name}
          className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <button className="absolute top-4 right-4 bg-white/50 backdrop-blur-sm p-2 rounded-full text-white hover:text-red-500 hover:bg-white/80 transition-colors">
          <HeartIcon className="w-6 h-6" />
        </button>
      </div>
      <div className="p-4 bg-white">
        <h3 className="text-xl font-semibold text-gray-800">{destination.name}</h3>
        <p className="text-gray-500">{destination.properties} properties</p>
      </div>
    </div>
  );
};

export default DestinationCard;
