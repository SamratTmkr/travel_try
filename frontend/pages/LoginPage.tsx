import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AtlasIcon, EyeIcon, EyeOffIcon, FacebookIcon, GoogleIcon, AppleIcon } from '../components/icons';
import { useAuth } from '../contexts/AuthContext';
import ImageCarousel from '../components/ImageCarousel';

interface LoginPageProps {
    onLoginSuccess: (userData: any) => void;
    onNavigateToSignup: () => void;
    onNavigateToForgotPassword: () => void;
}

const loginImages = [
  'https://picsum.photos/seed/airplane1/400/600',
  'https://picsum.photos/seed/airplane2/400/600',
  'https://picsum.photos/seed/airplane3/400/600',
];

const LoginPage: React.FC<LoginPageProps> = ({ onLoginSuccess, onNavigateToSignup, onNavigateToForgotPassword }) => {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);
        
        const { completeVerification } = useAuth();

        try {
            const response = await fetch('http://localhost:5001/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                // Check if user needs to verify email
                if (response.status === 403 && data.needsVerification) {
                    toast.info('Please verify your email first');
                    navigate('/verify-email', { state: { email: data.email } });
                    return;
                }
                throw new Error(data.message || 'Login failed. Please check your credentials.');
            }

            if (!data.role) {
                console.warn('User role not found in response');
                data.role = 0; // Default to regular user if role is missing
            }

            // Update global auth state via AuthContext so UI updates immediately
            completeVerification({ _id: data._id, name: data.name, email: data.email, role: data.role }, data.token);

            // Log the user data for debugging
            console.log('Login successful, user data:', data);

            // Call the success handler with the full user data
            onLoginSuccess(data);

            // Show success message
            toast.success('Login successful!');

            // Redirect to admin panel if user is admin (role === 1)
            if (data.role === 1) {
                window.location.href = '/admin';
            }
            
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Login failed. Please try again.';
            setError(errorMessage);
            toast.error(errorMessage);
        } finally {
            setIsLoading(false);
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
                    <p className="text-gray-500 mt-2">Login to access your AtlasXplore account</p>
                    
                    {error && (
                        <div className="mt-4 p-3 bg-red-100 text-red-700 rounded-lg text-sm">
                            {error}
                        </div>
                    )}

                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        <div>
                            <label className="text-sm font-medium text-gray-600" htmlFor="email">Email</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                placeholder="Enter your email"
                                required
                                disabled={isLoading}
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
                                placeholder="Enter your password"
                                required
                                disabled={isLoading}
                            />
                            <button
                                type="button"
                                onClick={() => setPasswordVisible(!passwordVisible)}
                                className="absolute right-3 top-10 text-gray-500"
                                aria-label="Toggle password visibility"
                                disabled={isLoading}
                            >
                                {passwordVisible ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                            </button>
                        </div>
                        
                        <div className="text-right">
                            <button 
                                type="button"
                                onClick={onNavigateToForgotPassword}
                                className="text-sm font-medium text-gray-600 hover:text-blue-500 disabled:opacity-50"
                                disabled={isLoading}
                            >
                                Forgot Password?
                            </button>
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className={`w-full py-3 bg-[#8AB2B9] text-white rounded-lg font-semibold hover:bg-[#6c9fa7] transition-colors ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {isLoading ? 'Logging in...' : 'Login'}
                        </button>
                    </form>

                    <div className="text-center mt-6">
                        <p className="text-sm text-gray-600">
                            Don't have an account?{' '}
                            <button
                                type="button"
                                onClick={onNavigateToSignup}
                                className="font-medium text-red-500 hover:underline"
                                disabled={isLoading}
                            >
                                Sign up
                            </button>
                        </p>
                    </div>

                    <div className="flex items-center my-6">
                        <hr className="flex-grow border-gray-200" />
                        <span className="mx-4 text-sm text-gray-500">Or login with</span>
                        <hr className="flex-grow border-gray-200" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <button 
                            type="button"
                            className="flex justify-center items-center p-3 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
                            disabled={isLoading}
                        >
                            <FacebookIcon className="w-6 h-6 text-blue-700" />
                        </button>
                        <button 
                            type="button"
                            className="flex justify-center items-center p-3 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
                            disabled={isLoading}
                        >
                            <GoogleIcon />
                        </button>
                        <button 
                            type="button"
                            className="flex justify-center items-center p-3 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50"
                            disabled={isLoading}
                        >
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