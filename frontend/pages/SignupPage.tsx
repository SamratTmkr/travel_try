import React, { useState } from 'react';
import { AtlasIcon, EyeIcon, EyeOffIcon, FacebookIcon, GoogleIcon, AppleIcon } from '../components/icons';
import ImageCarousel from '../components/ImageCarousel';

interface SignupPageProps {
    onNavigateToLogin: () => void;
}

const signupImages = [
  'https://picsum.photos/seed/mountain1/400/600',
  'https://picsum.photos/seed/mountain2/400/600',
  'https://picsum.photos/seed/mountain3/400/600',
];

const SignupPage: React.FC<SignupPageProps> = ({ onNavigateToLogin }) => {
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);

    return (
        <div className="min-h-screen flex items-center justify-center bg-white p-4">
            <main className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
                {/* Left side: Form */}
                <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-8">
                        <AtlasIcon className="h-8 w-8 text-blue-500" />
                        <span className="text-2xl font-bold text-gray-800">AtlasXplore</span>
                    </div>

                    <h1 className="text-4xl font-bold text-gray-800">Sign up</h1>
                    <p className="text-gray-500 mt-2">Let's get you all st up so you can access your personal account.</p>

                    <form className="mt-8 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label className="text-sm font-medium text-gray-600" htmlFor="first-name">First Name</label>
                                <input id="first-name" type="text" defaultValue="Preetam" className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"/>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-600" htmlFor="last-name">Last Name</label>
                                <input id="last-name" type="text" defaultValue="Ganesh" className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"/>
                            </div>
                        </div>

                         <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label className="text-sm font-medium text-gray-600" htmlFor="email">Email</label>
                                <input id="email" type="email" defaultValue="preetamsthings@gmail.com" className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"/>
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-600" htmlFor="phone">Phone Number</label>
                                <input id="phone" type="tel" defaultValue="9815027654" className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"/>
                            </div>
                        </div>

                        <div className="relative">
                            <label className="text-sm font-medium text-gray-600" htmlFor="password">Password</label>
                            <input id="password" type={passwordVisible ? 'text' : 'password'} defaultValue="password123" className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"/>
                            <button type="button" onClick={() => setPasswordVisible(!passwordVisible)} className="absolute right-3 top-10 text-gray-500" aria-label="Toggle password visibility">
                                {passwordVisible ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                            </button>
                        </div>

                        <div className="relative">
                            <label className="text-sm font-medium text-gray-600" htmlFor="confirm-password">Confirm Password</label>
                            <input id="confirm-password" type={confirmPasswordVisible ? 'text' : 'password'} defaultValue="password123" className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"/>
                            <button type="button" onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)} className="absolute right-3 top-10 text-gray-500" aria-label="Toggle confirm password visibility">
                                {confirmPasswordVisible ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                            </button>
                        </div>
                        
                        <div className="flex items-center">
                            <input id="terms" name="terms" type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" defaultChecked />
                            <label htmlFor="terms" className="ml-2 block text-sm text-gray-900">
                                I agree to all the <a href="#" className="font-medium text-red-500 hover:underline">Terms</a> and <a href="#" className="font-medium text-red-500 hover:underline">Privacy Policies</a>
                            </label>
                        </div>


                        <button type="submit" className="w-full py-3 bg-[#8AB2B9] text-white rounded-lg font-semibold hover:bg-[#6c9fa7] transition-colors">
                            Create account
                        </button>
                    </form>

                    <div className="text-center mt-6">
                        <p className="text-sm text-gray-600">
                            Already have an account?{' '}
                            <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToLogin(); }} className="font-medium text-red-500 hover:underline">
                                Login
                            </a>
                        </p>
                    </div>

                    <div className="flex items-center my-6">
                        <hr className="flex-grow border-gray-200" />
                        <span className="mx-4 text-sm text-gray-500">Or Sign up with</span>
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
                       <ImageCarousel images={signupImages} />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default SignupPage;