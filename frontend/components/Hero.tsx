import React from 'react';
import BookingForm from './BookingForm';

const Hero: React.FC = () => {
  return (
    <section className="relative h-[550px] md:h-[600px] px-4 py-12 sm:px-8 sm:py-16 text-white rounded-3xl m-2 sm:m-4 overflow-hidden">
      <img
        src="https://picsum.photos/seed/santorini/1400/800"
        alt="Scenic view of Santorini"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/30"></div>
      <div className="relative z-10 flex flex-col h-full">
        <div className="max-w-2xl">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight" style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
            Enjoy Your Dream Vacation with <span className="text-[#D62828] font-extrabold tracking-wide">ATLASXPLORE</span>
          </h1>
          <p className="mt-4 text-base sm:text-lg" style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.5)' }}>
            Plan and book our perfect trip with expert advice, travel tips, destination information and inspiration from us
          </p>
        </div>
        <div className="mt-auto">
          <BookingForm />
        </div>
      </div>
    </section>
  );
};

export default Hero;
