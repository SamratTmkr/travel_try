import React from 'react';

const Testimonials: React.FC = () => {
    return (
        <section className="bg-[#E0EFFF] text-gray-800 rounded-3xl p-6 sm:p-10 my-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
                {/* Left Column */}
                <div className="order-2 lg:order-1">
                    <h2 className="text-3xl md:text-4xl font-bold leading-tight">
                        AN IMPRESSIVE AND <br />
                        <span className="text-orange-500">UNFORGETTABLE</span><br />
                        EXPERIENCE
                    </h2>
                    
                    <div className="mt-8 bg-white/50 backdrop-blur-sm rounded-2xl p-6 shadow-lg">
                        <p className="text-lg italic">
                            <span className="text-2xl font-serif leading-none mr-1">“</span>
                            This is completely a best place to make up your mind for traveling. I definitely recommend you people
                            <span className="text-2xl font-serif leading-none ml-1">”</span>
                        </p>
                        <div className="flex items-center mt-4">
                            <img src="https://picsum.photos/seed/hemsworth/50/50" alt="Chris Hemsworth" className="w-12 h-12 rounded-full object-cover" />
                            <div className="ml-4">
                                <p className="font-semibold">Chris Hemsworth</p>
                                <p className="text-sm text-gray-600">Action Actor</p>
                            </div>
                        </div>
                    </div>
                    
                    <div className="flex items-center mt-6">
                        <div className="flex -space-x-3">
                            <img className="w-10 h-10 border-2 border-white rounded-full object-cover" src="https://picsum.photos/seed/avatar1/40/40" alt="Avatar 1" />
                            <img className="w-10 h-10 border-2 border-white rounded-full object-cover" src="https://picsum.photos/seed/avatar2/40/40" alt="Avatar 2" />
                            <img className="w-10 h-10 border-2 border-white rounded-full object-cover" src="https://picsum.photos/seed/avatar3/40/40" alt="Avatar 3" />
                            <img className="w-10 h-10 border-2 border-white rounded-full object-cover" src="https://picsum.photos/seed/avatar4/40/40" alt="Avatar 4" />
                        </div>
                    </div>
                </div>

                {/* Right Column */}
                <div className="order-1 lg:order-2 flex flex-col items-center">
                    <div className="flex items-start gap-4">
                        <img src="https://picsum.photos/seed/skier/150/200" alt="Skier" className="rounded-3xl shadow-lg w-24 sm:w-32 lg:w-40 transform -rotate-6" />
                        <img src="https://picsum.photos/seed/hiker/150/200" alt="Hiker" className="rounded-3xl shadow-lg w-24 sm:w-32 lg:w-40 mt-8" />
                        <img src="https://picsum.photos/seed/waterfall/150/200" alt="Waterfall" className="rounded-3xl shadow-lg w-24 sm:w-32 lg:w-40 transform rotate-6" />
                    </div>
                    <div className="mt-8 text-center">
                        <p className="text-2xl font-bold text-blue-600">100K+</p>
                        <p className="font-semibold">HAPPY ADVENTURERS</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
