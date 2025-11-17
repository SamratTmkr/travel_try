import React from 'react';
import { Link } from 'react-router-dom';
import { popularDestinations } from '../data/destinations';
import DestinationCard from './DestinationCard';
import { ArrowRightIcon } from './icons';

// Only show first 4 destinations in the preview

const PopularDestinations: React.FC = () => {
  return (
    <section className="px-4 sm:px-8 py-12">
      <div className="flex flex-col items-start gap-2 sm:flex-row sm:justify-between sm:items-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800">The most popular destinations</h2>
        <Link to="/destinations" className="flex items-center gap-2 text-blue-600 font-medium hover:underline self-end sm:self-auto">
          See more <ArrowRightIcon className="w-5 h-5" />
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {popularDestinations.slice(0, 4).map((dest, index) => (
          <DestinationCard key={`${dest.name}-${index}`} destination={dest} />
        ))}
      </div>
    </section>
  );
};

export default PopularDestinations;
