import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Results = () => {
    const location = useLocation();
    const navigate = useNavigate();
    
    const { result } = location.state || {};

    if (!result) {
        return (
            <div className="min-h-screen bg-gray-50/50">
                <Navbar />
                <div className="max-w-md mx-auto mt-16 p-6 bg-amber-50 border border-amber-200 text-amber-800 rounded-2xl text-center shadow-sm">
                    <p className="font-semibold">No result metrics data found.</p>
                    <p className="text-sm mt-1 text-amber-700">Please attempt a quiz or return to main menu.</p>
                    <button 
                        onClick={() => navigate('/')} 
                        className="mt-4 inline-flex items-center px-4 py-2 bg-amber-600 text-white rounded-xl text-sm font-semibold hover:bg-amber-700 transition-colors"
                    >
                        Go to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    const percentage = result.percentage !== undefined 
        ? Math.round(result.percentage) 
        : Math.round((result.score / result.totalQuestions) * 100);
        
    const isPassed = percentage >= 50;
    const questionsList = result.questions || result.review || [];

    return (
        <div className="min-h-screen bg-gray-50/50">
            <Navbar />
            
            <main className="max-w-6xl mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    
                    {/* LEFT COLUMN: Summary Metrics Card */}
                    <div className="lg:col-span-5 bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 text-center shadow-sm flex flex-col justify-between">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 bg-gray-100 text-gray-600 rounded-full mb-3 inline-block">
                                Performance Report
                            </span>
                            <h2 className="text-2xl font-extrabold text-gray-900 mb-1">Assessment Completed!</h2>
                            <p className="text-xs text-gray-500 mb-6">Your evaluation breakdown has been generated.</p>

                            {/* Circular Score Badge */}
                            <div className="relative inline-flex items-center justify-center w-36 h-36 rounded-full mb-6">
                                <div className={`absolute inset-0 rounded-full opacity-10 ${isPassed ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                                <div className={`w-32 h-32 rounded-full bg-white border-4 flex flex-col justify-center items-center shadow-sm ${isPassed ? 'border-emerald-500' : 'border-red-500'}`}>
                                    <span className="text-3xl font-extrabold tracking-tight text-gray-900">{percentage}%</span>
                                    <span className={`text-[10px] font-bold uppercase tracking-widest mt-0.5 ${isPassed ? 'text-emerald-600' : 'text-red-600'}`}>
                                        {isPassed ? 'PASSED' : 'FAILED'}
                                    </span>
                                </div>
                            </div>

                            {/* Core Matrix Cards */}
                            <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto mb-6">
                                <div className="bg-gray-50/70 p-3.5 rounded-xl border border-gray-100 text-center">
                                    <span className="block text-xl font-extrabold text-gray-900">
                                        {result.correctAnswers !== undefined ? result.correctAnswers : result.score}
                                    </span>
                                    <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Correct</span>
                                </div>
                                <div className="bg-gray-50/70 p-3.5 rounded-xl border border-gray-100 text-center">
                                    <span className="block text-xl font-extrabold text-gray-900">{result.totalQuestions}</span>
                                    <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">Total Questions</span>
                                </div>
                            </div>

                            {/* Context Feedback Message */}
                            <div className={`mb-6 px-4 py-3 rounded-xl border text-xs font-semibold max-w-sm mx-auto ${isPassed ? 'bg-emerald-50/50 border-emerald-100 text-emerald-700' : 'bg-red-50/50 border-red-100 text-red-700'}`}>
                                {percentage >= 80 ? (
                                    <span>🎯 Exceptional execution! You have fully mastered this section.</span>
                                ) : isPassed ? (
                                    <span>🎉 Good clearance! Your baseline competence is verified.</span>
                                ) : (
                                    <span>⚠️ Performance below threshold. Re-read core modules and re-try.</span>
                                )}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="border-t border-gray-100 pt-5 flex flex-col gap-2.5">
                            <button
                                onClick={() => navigate('/')}
                                className="w-full py-3 border border-transparent text-xs font-bold rounded-xl shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 transition-colors"
                            >
                                Return to Dashboard
                            </button>
                            <button
                                onClick={() => navigate('/profile')}
                                className="w-full py-3 border border-gray-200 text-xs font-bold rounded-xl text-gray-700 bg-white hover:bg-gray-50 transition-colors"
                            >
                                View Metrics History
                            </button>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: Review Answers Section */}
                    <div className="lg:col-span-7 bg-white rounded-2xl border border-gray-100 p-6 sm:p-8 shadow-sm">
                        <div className="flex items-center justify-between mb-6 pb-3 border-b border-gray-100">
                            <h3 className="text-base font-extrabold uppercase tracking-wider text-gray-900">
                                Review Answers
                            </h3>
                            <span className="text-xs font-bold text-gray-400">
                                {questionsList.length} Questions Evaluated
                            </span>
                        </div>

                        <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                            {questionsList.length > 0 ? (
                                questionsList.map((q, idx) => {
                                    const isCorrect = Boolean(q.isCorrect);

                                    return (
                                        <div key={idx} className="p-4 rounded-xl bg-gray-50/80 border border-gray-200/60 flex flex-col gap-3">
                                            {/* Question Statement */}
                                            <p className="font-bold text-gray-800 text-xs sm:text-sm leading-relaxed">
                                                {idx + 1}. {q.questionText}
                                            </p>

                                            {/* Options Cards Grid */}
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                                                
                                                {/* Selected Option Card */}
                                                <div className={`p-3 rounded-lg border flex flex-col justify-between transition ${
                                                    isCorrect 
                                                        ? 'bg-emerald-50/80 border-emerald-200' 
                                                        : 'bg-rose-50/80 border-rose-200'
                                                }`}>
                                                    <span className={`text-[10px] font-bold uppercase tracking-wider mb-1 ${
                                                        isCorrect ? 'text-emerald-700' : 'text-rose-600'
                                                    }`}>
                                                        Selected Option
                                                    </span>
                                                    <div className="flex items-center gap-1.5 font-bold">
                                                        <span className={`text-sm ${isCorrect ? 'text-emerald-600' : 'text-rose-600'}`}>
                                                            {isCorrect ? '✓' : '✕'}
                                                        </span>
                                                        <span className={isCorrect ? 'text-emerald-800' : 'text-rose-700'}>
                                                            {q.formattedSelected || 'Not Answered'}
                                                        </span>
                                                    </div>
                                                </div>

                                                {/* Correct Answer Card */}
                                                <div className="bg-emerald-50/80 p-3 rounded-lg border border-emerald-200 flex flex-col justify-between">
                                                    <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider mb-1">
                                                        Correct Answer
                                                    </span>
                                                    <span className="font-extrabold text-emerald-800">
                                                        {q.formattedCorrect || 'N/A'}
                                                    </span>
                                                </div>

                                            </div>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="py-12 text-center text-xs text-gray-400 border-2 border-dashed border-gray-100 rounded-xl">
                                    No question-by-question breakdown available for this attempt.
                                </div>
                            )}
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default Results;
