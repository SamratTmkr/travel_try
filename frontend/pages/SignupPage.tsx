import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AtlasIcon, EyeIcon, EyeOffIcon, FacebookIcon, GoogleIcon, AppleIcon } from '../components/icons';
import ImageCarousel from '../components/ImageCarousel';
import { toast } from 'react-toastify';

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
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: 'Preetam',
        lastName: 'Ganesh',
        email: 'preetamsthings@gmail.com',
        phone: '9815027654',
        password: 'password123',
        confirmPassword: 'password123'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [id]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        // Basic validation
        if (formData.password !== formData.confirmPassword) {
            toast.error('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            toast.error('Password must be at least 6 characters long');
            return;
        }

        setIsLoading(true);
        
        try {
            const response = await fetch('http://localhost:5001/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: `${formData.firstName} ${formData.lastName}`,
                    email: formData.email,
                    password: formData.password,
                    phone: formData.phone
                }),
                credentials: 'include'
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Registration failed');
            }

            // Show success message
            toast.success('Registration successful! Please verify your email.');
            
            // Redirect to verification page with email
            navigate('/verify-email', { state: { email: formData.email } });
            
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : 'Registration failed. Please try again.';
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

                    <h1 className="text-4xl font-bold text-gray-800">Sign up</h1>
                    <p className="text-gray-500 mt-2">Let's get you all st up so you can access your personal account.</p>

                    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label className="text-sm font-medium text-gray-600" htmlFor="firstName">First Name</label>
                                <input 
                                    id="firstName" 
                                    type="text" 
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-600" htmlFor="lastName">Last Name</label>
                                <input 
                                    id="lastName" 
                                    type="text" 
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    required
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label className="text-sm font-medium text-gray-600" htmlFor="email">Email</label>
                                <input 
                                    id="email" 
                                    type="email" 
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-sm font-medium text-gray-600" htmlFor="phone">Phone Number</label>
                                <input 
                                    id="phone" 
                                    type="tel" 
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                    required
                                />
                            </div>
                        </div>

                        <div className="relative">
                            <label className="text-sm font-medium text-gray-600" htmlFor="password">Password</label>
                            <input 
                                id="password" 
                                type={passwordVisible ? 'text' : 'password'} 
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                required
                                minLength={6}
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

                        <div className="relative">
                            <label className="text-sm font-medium text-gray-600" htmlFor="confirmPassword">Confirm Password</label>
                            <input 
                                id="confirmPassword" 
                                type={confirmPasswordVisible ? 'text' : 'password'} 
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                className="w-full p-3 mt-1 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
                                required
                                minLength={6}
                            />
                            <button 
                                type="button" 
                                onClick={() => setConfirmPasswordVisible(!confirmPasswordVisible)} 
                                className="absolute right-3 top-10 text-gray-500" 
                                aria-label="Toggle confirm password visibility"
                            >
                                {confirmPasswordVisible ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                            </button>
                        </div>
                        
                        <div className="flex items-center">
                            <input id="terms" name="terms" type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" defaultChecked />
                            <label htmlFor="terms" className="ml-2 block text-sm text-gray-900">
                                I agree to all the <a href="#" className="font-medium text-red-500 hover:underline">Terms</a> and <a href="#" className="font-medium text-red-500 hover:underline">Privacy Policies</a>
                            </label>
                        </div>


                        <button 
                            type="submit" 
                            disabled={isLoading}
                            className={`w-full py-3 ${isLoading ? 'bg-gray-400' : 'bg-[#8AB2B9] hover:bg-[#6c9fa7]'} text-white rounded-lg font-semibold transition-colors flex items-center justify-center`}
                        >
                            {isLoading ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Creating Account...
                                </>
                            ) : 'Create account'}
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