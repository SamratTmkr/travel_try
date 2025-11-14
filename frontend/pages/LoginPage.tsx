import React, { useState } from 'react';
import { AtlasIcon, EyeIcon, EyeOffIcon, FacebookIcon, GoogleIcon, AppleIcon } from '../components/icons';
import ImageCarousel from '../components/ImageCarousel';

interface LoginPageProps {
    onLoginSuccess: () => void;
    onNavigateToSignup: () => void;
    onNavigateToForgotPassword: () => void;
}

const loginImages = [
  'https://picsum.photos/seed/airplane1/400/600',
  'https://picsum.photos/seed/airplane2/400/600',
  'https://picsum.photos/seed/airplane3/400/600',
];

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onNavigateToSignup, onNavigateToForgotPassword }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (email === 'user@gmail.com' && password === 'user') {
            onLoginSuccess();
        } else {
            setError('Invalid email or password. Please try again.');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-white p-4">
            <main className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20">
                {/* Left side: Form */}
                <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-8">
                        <AtlasIcon className="h-8 w-8 text-blue-500" />
                        <span className="text-2xl font-bold text-gray-800">AtlasXplore</span>
                    </div>

                    <h1 className="text-4xl font-bold text-gray-800">Login</h1>
                    <p className="text-gray-500 mt-2">Login to access your Golobe account</p>
                    
                    {error && <p className="text-red-600 bg-red-100 p-3 rounded-lg mt-4 text-sm">{error}</p>}

                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label className="text-sm font-medium text-gray-600" htmlFor="email">Email</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                placeholder="user@gmail.com"
                                required
                            />
                        </div>

                        <div className="relative">
                            <label className="text-sm font-medium text-gray-600" htmlFor="password">Password</label>
                            <input
                                id="password"
                                type={passwordVisible ? 'text' : 'password'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                placeholder="user"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setPasswordVisible(!passwordVisible)}
                                className="absolute right-3 top-10 text-gray-500"
                                aria-label="Toggle password visibility"
                            >
                                {passwordVisible ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                            </button>
                        </div>
                        
                        <div className="text-right">
                             <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToForgotPassword(); }} className="text-sm font-medium text-gray-600 hover:text-blue-500">
                                Forget Password
                            </a>
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3 bg-[#8AB2B9] text-white rounded-lg font-semibold hover:bg-[#6c9fa7] transition-colors"
                        >
                            Login
                        </button>
                    </form>

                    <div className="text-center mt-6">
                        <p className="text-sm text-gray-600">
                            Don't have an account?{' '}
                            <a href="#" onClick={(e) => { e.preventDefault(); onNavigateToSignup(); }} className="font-medium text-red-500 hover:underline">
                                Sign up
                            </a>
                        </p>
                    </div>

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
                       <ImageCarousel images={loginImages} />
                    </div>
                </div>
            </main>
        </div>
    );
};

export default LoginPage;