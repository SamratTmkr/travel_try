import React from 'react';
import { AtlasIcon, FacebookIcon, GoogleIcon, AppleIcon, ChevronLeftIcon } from '../components/icons';
import ImageCarousel from '../components/ImageCarousel';

interface ForgotPasswordPageProps {
    onNavigateToLogin: () => void;
}

const forgotPasswordImages = [
  'https://picsum.photos/seed/airplane1/400/600',
  'https://picsum.photos/seed/airplane2/400/600',
  'https://picsum.photos/seed/airplane3/400/600',
];

const ForgotPasswordPage: React.FC<ForgotPasswordPageProps> = ({ onNavigateToLogin }) => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-white p-4">
            <main className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
                {/* Left side: Form */}
                <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-8">
                        <AtlasIcon className="h-8 w-8 text-blue-500" />
                        <span className="text-2xl font-bold text-gray-800">AtlasXplore</span>
                    </div>

                    <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToLogin(); }} className="flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-blue-500 mb-6">
                        <ChevronLeftIcon className="w-4 h-4" />
                        Back to login
                    </a>

                    <h1 className="text-4xl font-bold text-gray-800">Forgot your password?</h1>
                    <p className="text-gray-500 mt-2">Don't worry, happens to all of us. Enter your email below to recover your password</p>

                    <form className="mt-8 space-y-6">
                        <div>
                            <label className="text-sm font-medium text-gray-600" htmlFor="email">Email</label>
                            <input
                                id="email"
                                type="email"
                                defaultValue="preetamsthings@gmail.com"
                                className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 bg-[#8AB2B9] text-white rounded-lg font-semibold hover:bg-[#6c9fa7] transition-colors"
                        >
                            Submit
                        </button>
                    </form>

                    <div className="flex items-center my-6">
                        <hr className="flex-grow border-gray-200" />
                        <span className="mx-4 text-sm text-gray-500">Or login with</span>
                        <hr className="flex-grow border-gray-200" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <button className="flex justify-center items-center p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                            <FacebookIcon className="w-6 h-6 text-blue-700" />
                        </button>
                        <button className="flex justify-center items-center p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                            <GoogleIcon />
                        </button>
                        <button className="flex justify-center items-center p-3 border border-gray-300 rounded-lg hover:bg-gray-50">
                            <AppleIcon className="w-6 h-6" />
                        </button>
                    </div>
                </div>

                {/* Right side: Image Carousel */}
                <div className="hidden lg:flex items-center justify-center">
                    <div className="w-full max-w-sm h-[600px]">
                       <ImageCarousel images={forgotPasswordImages} />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ForgotPasswordPage;
