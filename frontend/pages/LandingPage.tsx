import React from 'react';
import Hero from '../components/Hero';
import PopularDestinations from '../components/PopularDestinations';
import Inspiration from '../components/Inspiration';
import BookingSection from '../components/BookingSection';
import Testimonials from '../components/Testimonials';
import TravelPromotion from '../components/TravelPromotion';
import FAQ from '../components/FAQ';

const LandingPage: React.FC = () => {
  return (
    <>
      <Hero />
      <PopularDestinations />
      <Inspiration />
      <BookingSection />
      <Testimonials />
      <TravelPromotion />
      <FAQ />
    </>
  );
};

export default LandingPage;
