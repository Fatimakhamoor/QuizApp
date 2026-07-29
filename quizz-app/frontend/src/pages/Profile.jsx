import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { getUserAttempts } from '../api/attemptApi';

const Profile = () => {
    const { user } = useAuth();
    const [attempts, setAttempts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const data = await getUserAttempts();
                setAttempts(data);
            } catch (err) {
                setError('Failed to load attempt history.');
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50/50">
            <Navbar />
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
                
                {/* Modern User Profile Info Card */}
                <div className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex items-center space-x-4">
                        <div className="h-16 w-16 rounded-xl bg-indigo-600 flex items-center justify-center text-white text-2xl font-bold shadow-md shadow-indigo-100">
                            {user?.username?.[0]?.toUpperCase() || 'U'}
                        </div>
                        <div>
                            <span className="text-xs font-semibold bg-indigo-50 text-indigo-700 px-2.5 py-0.5 rounded-md uppercase tracking-wider">Student Candidate</span>
                            <h2 className="text-2xl font-extrabold text-gray-900 mt-1">{user?.username || 'User'}</h2>
                            <p className="text-sm text-gray-500">{user?.email || 'No email attached'}</p>
                        </div>
                    </div>
                    
                    {/* Performance Metrics Stats Counter */}
                    <div className="flex items-center space-x-4 bg-gray-50/50 p-4 rounded-xl border border-gray-100 self-start sm:self-center">
                        <div className="text-center px-4 border-r border-gray-200">
                            <span className="block text-xl font-bold text-gray-900">{attempts.length}</span>
                            <span className="text-xs font-medium text-gray-500">Quizzes Taken</span>
                        </div>
                        <div className="text-center px-4">
                            <span className="block text-xl font-bold text-green-600">
                                {attempts.filter(a => (a.score / a.totalQuestions) >= 0.5).length}
                            </span>
                            <span className="text-xs font-medium text-gray-500">Passed Tests</span>
                        </div>
                    </div>
                </div>

                {/* History Section Container */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-50 flex items-center justify-between">
                        <h3 className="text-lg font-bold text-gray-900">Your Assessment Records</h3>
                    </div>

                    {loading ? (
                        <div className="flex flex-col items-center justify-center h-48">
                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mb-2"></div>
                            <p className="text-xs text-gray-400">Loading metrics data...</p>
                        </div>
                    ) : error ? (
                        <div className="p-6 text-center text-red-600 bg-red-50 font-medium">{error}</div>
                    ) : attempts.length === 0 ? (
                        <div className="p-16 text-center text-gray-400">
                            <span className="text-3xl block mb-2">📊</span>
                            <p className="font-medium text-gray-500">You haven't attempted any quizzes yet.</p>
                            <p className="text-xs mt-1 text-gray-400">Your performance reports will bundle up right here.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-100">
                                <thead className="bg-gray-50/70">
                                    <tr>
                                        <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Assessment Title</th>
                                        <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Raw Score</th>
                                        <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Percentage Metric</th>
                                        <th className="px-6 py-3.5 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Date Evaluated</th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-100">
                                    {attempts.map((attempt, index) => {
                                        const pct = Math.round((attempt.score / attempt.totalQuestions) * 100);
                                        return (
                                            <tr key={attempt.id || attempt.attemptId || index} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                                                    {attempt.quizTitle || `Quiz Request #${attempt.quizId}`}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-600">
                                                    {attempt.score} <span className="text-gray-400">/</span> {attempt.totalQuestions}
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm">
                                                    <span className={`px-2.5 py-1 rounded-lg text-xs font-bold tracking-wide ${pct >= 70 ? 'bg-green-50 text-green-700' : pct >= 40 ? 'bg-amber-50 text-amber-700' : 'bg-red-50 text-red-700'}`}>
                                                        {pct}% {pct >= 50 ? 'PASS' : 'FAIL'}
                                                    </span>
                                                </td>
                                                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-medium">
                                                    {attempt.completedAt ? (
                                                        new Date(attempt.completedAt).toLocaleDateString(undefined, { 
                                                            year: 'numeric', 
                                                            month: 'short', 
                                                            day: 'numeric' 
                                                        })
                                                    ) : (
                                                        'N/A'
                                                    )}
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Profile;