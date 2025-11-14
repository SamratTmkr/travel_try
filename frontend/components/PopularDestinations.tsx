import React from 'react';
import type { Destination } from '../types';
import DestinationCard from './DestinationCard';
import { ArrowRightIcon } from './icons';

const destinations: Destination[] = [
  {
    name: 'Sweden',
    properties: 773,
    imageUrl: 'https://picsum.photos/seed/sweden/400/500',
  },
  {
    name: 'Germany',
    properties: 233,
    imageUrl: 'https://picsum.photos/seed/germany/400/500',
  },
  {
    name: 'California',
    properties: 890,
    imageUrl: 'https://picsum.photos/seed/california/400/500',
  },
  {
    name: 'California',
    properties: 890,
    imageUrl: 'https://picsum.photos/seed/egypt/400/500',
  },
];

const PopularDestinations: React.FC = () => {
  return (
    <section className="px-4 sm:px-8 py-12">
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:justify-between sm:items-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">The most popular destinations</h2>
        <a href="#" className="flex items-center gap-2 text-blue-600 font-medium hover:underline self-end sm:self-auto">
          See more <ArrowRightIcon className="w-5 h-5" />
        </a>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {destinations.map((dest, index) => (
          <DestinationCard key={`${dest.name}-${index}`} destination={dest} />
        ))}
      </div>
    </section>
  );
};

export default PopularDestinations;
