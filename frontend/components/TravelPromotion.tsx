import React from 'react';
import { ArrowRightIcon, PlayIcon } from './icons';

const TravelPromotion: React.FC = () => {
    return (
        <section className="bg-[#E0EFFF] text-gray-800 rounded-3xl p-6 sm:p-10 my-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                    <h2 className="text-3xl font-bold">Travel is the only thing you buy that makes you richer</h2>
                    <p className="mt-4 text-gray-600">
                        Exploring new places broadens our minds, enriches our experiences, and leaves us with memories that last a lifetime.
                    </p>
                    <a href="#" className="flex items-center gap-2 text-blue-600 font-semibold mt-6 hover:underline">
                        Learn More <ArrowRightIcon className="w-5 h-5" />
                    </a>
                </div>
                <div className="relative">
                    <img src="https://picsum.photos/seed/canoe/600/400" alt="Woman in a canoe" className="rounded-2xl shadow-lg w-full h-auto object-cover" />
                    <button className="absolute inset-0 flex items-center justify-center" aria-label="Play video">
                        <PlayIcon className="w-20 h-20 text-white/80 backdrop-blur-sm rounded-full hover:text-white transition-colors" />
                    </button>
                </div>
            </div>
        </section>
    );
};

export default TravelPromotion;
