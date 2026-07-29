import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import QuizCard from '../components/QuizCard';
import { getAllQuizzes } from '../api/quizApi';

const Dashboard = () => {
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchQuizzes = async () => {
            try {
                const data = await getAllQuizzes();
                setQuizzes(data);
            } catch (err) {
                setError('Failed to load quizzes. Please ensure your backend is running.');
            } finally {
                setLoading(false);
            }
        };

        fetchQuizzes();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50/50">
            <Navbar />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                {/* Modern Dashboard Header */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6 md:p-8 shadow-sm mb-10">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            Welcome Back! 👋
                        </h2>
                        <p className="mt-2 text-base text-gray-500 leading-relaxed">
                            Explore available assessments, select a topic aligned with your expertise, and test your knowledge against the countdown.
                        </p>
                    </div>
                </div>

                {/* Section Title */}
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold text-gray-900">
                        Available Assessments
                    </h3>
                    <span className="text-xs font-semibold bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full">
                        {quizzes.length} Quizzes Active
                    </span>
                </div>

                {/* State Handlers & Responsive Grid */}
                {loading ? (
                    <div className="flex flex-col items-center justify-center h-72 bg-white rounded-2xl border border-gray-100 shadow-sm">
                        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-indigo-600 mb-3"></div>
                        <p className="text-sm text-gray-500 font-medium">Fetching active assessments...</p>
                    </div>
                ) : error ? (
                    <div className="bg-red-50 border border-red-200 text-red-600 rounded-2xl p-6 text-center shadow-sm max-w-xl mx-auto">
                        <p className="font-semibold">{error}</p>
                    </div>
                ) : quizzes.length === 0 ? (
                    <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100 max-w-md mx-auto mt-6">
                        <span className="text-4xl block mb-3">📋</span>
                        <p className="text-gray-500 font-semibold text-lg">No quizzes available</p>
                        <p className="text-gray-400 text-sm mt-1">Check back later for newly added subjects.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {quizzes.map((quiz) => (
                            <QuizCard key={quiz.id} quiz={quiz} />
                        ))}
                    </div>
                )}
            </main>
        </div>
    );
};

export default Dashboard;