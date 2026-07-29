import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            // Step 1: Backend API par Login Request bhejenge
            const response = await axios.post('http://localhost:8080/api/auth/login', {
                username: username,
                password: password
            });

            // Step 2: Response data ko AuthContext ke login function mein bhejenge
            login(response.data);

            // Step 3: Redirect to Dashboard
            navigate('/'); 

        } catch (err) {
            console.error("Login Error:", err.response?.data);
            setError(err.response?.data?.message || 'Invalid username or password');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#bce3fe] flex items-center justify-center p-4 font-sans">
            {/* Main Split Glassmorphism/Card Container */}
            <div className="bg-white rounded-[24px] shadow-xl max-w-4xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-2 min-h-[500px] p-6 gap-6">
                
                {/* Left Side: Illustration Panel */}
                <div className="bg-[#f5f9ff] rounded-[20px] flex flex-col items-center justify-center p-8 text-center border border-blue-50/50">
                    <div className="w-64 h-48 mb-6 flex items-center justify-center relative">
                        <svg viewBox="0 0 200 160" className="w-full h-full">
                            <circle cx="100" cy="50" r="30" fill="#fef3c7" className="animate-pulse" />
                            <path d="M100 20 C85 20 75 32 75 47 C75 58 83 65 87 72 L87 85 L113 85 L113 72 C117 65 125 58 125 47 C125 32 115 20 100 20 Z" fill="#fbbf24" />
                            <rect x="92" y="87" width="16" height="5" rx="2" fill="#94a3b8" />
                            <rect x="94" y="94" width="12" height="4" rx="1" fill="#64748b" />
                            <path d="M50 130 H80 V110 C80 100 90 100 90 110 V130 H120 V150 H50 Z" fill="#2563eb" />
                            <path d="M115 130 H145 V100 H125 C115 100 115 110 125 110 H145 V150 H115 Z" fill="#38bdf8" />
                            <circle cx="65" cy="95" r="7" fill="#1e293b" />
                            <path d="M55 115 C55 105 75 105 75 115 Z" fill="#1e293b" />
                            <circle cx="135" cy="85" r="7" fill="#475569" />
                            <path d="M125 105 C125 95 145 95 145 105 Z" fill="#475569" />
                        </svg>
                    </div>
                    
                    <h2 className="text-2xl font-black text-[#0f172a] uppercase tracking-wide">
                        Join the Quiz Portal
                    </h2>
                    <p className="text-xs text-gray-500 mt-2 max-w-xs font-semibold leading-relaxed">
                        Join us today with Spring Boot, MySQL, and React Web Application.
                    </p>
                </div>

                {/* Right Side: Form Handling Panel */}
                <div className="flex flex-col justify-center px-4 lg:px-8 py-4">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-black text-gray-900 uppercase tracking-wider">
                            Sign In
                        </h1>
                    </div>

                    {error && (
                        <div className="mb-4 bg-red-50 border border-red-100 text-red-600 rounded-xl p-3.5 text-xs font-bold text-center">
                            {error}
                        </div>
                    )}

                    <form className="space-y-5" onSubmit={handleSubmit}>
                        {/* Username Input Field */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                                Username
                            </label>
                            <input
                                type="text"
                                required
                                placeholder="Enter Username (e.g. sana)"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="block w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800"
                            />
                        </div>

                        {/* Password Input Field */}
                        <div>
                            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider mb-1.5">
                                Password
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    required
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="block w-full px-4 py-2.5 text-sm bg-gray-50 border border-gray-200 rounded-xl placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-gray-800 pr-10"
                                />
                                <span 
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-3 text-gray-400 cursor-pointer text-xs select-none"
                                >
                                    {showPassword ? '🙈' : '👁️'}
                                </span>
                            </div>
                        </div>

                        {/* Action Button */}
                        <div className="pt-2">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-2.5 px-4 border border-transparent rounded-xl shadow-md text-xs font-black uppercase tracking-widest text-white bg-[#1e6091] hover:bg-[#1a4f76] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors disabled:opacity-50"
                            >
                                {loading ? 'Validating...' : 'Login'}
                            </button>
                        </div>
                    </form>

                    {/* Footer Toggle Path */}
                    <div className="mt-8 text-center">
                        <p className="text-xs font-bold text-gray-500 uppercase tracking-wide">
                            Don't have an account?{' '}
                            <Link to="/signup" className="text-blue-600 hover:underline ml-1">
                                Sign Up
                            </Link>
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Login;