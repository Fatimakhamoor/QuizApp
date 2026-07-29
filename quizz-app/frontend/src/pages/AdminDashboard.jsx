import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { createQuiz, getAllQuizzes, deleteQuiz } from '../api/quizApi';

const AdminDashboard = () => {
    // Active Tab State ('create' ya 'manage')
    const [activeTab, setActiveTab] = useState('create');

    // Quiz Basic Info
    const [title, setTitle] = useState('');
    const [subject, setSubject] = useState('');
    const [timeLimit, setTimeLimit] = useState(10);

    // Existing Quizzes List (for manage tab)
    const [existingQuizzes, setExistingQuizzes] = useState([]);
    const [isLoadingQuizzes, setIsLoadingQuizzes] = useState(false);

    // Dynamic Questions List
    const [questions, setQuestions] = useState([
        { questionText: '', optionA: '', optionB: '', optionC: '', optionD: '', correctOption: 'A' }
    ]);

    const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Fetch Quizzes for Management
    const fetchQuizzes = async () => {
        setIsLoadingQuizzes(true);
        try {
            const data = await getAllQuizzes();
            setExistingQuizzes(data);
        } catch (err) {
            console.error("Failed to load quizzes:", err);
        } finally {
            setIsLoadingQuizzes(false);
        }
    };

    useEffect(() => {
        if (activeTab === 'manage') {
            fetchQuizzes();
        }
    }, [activeTab]);

    // Delete Quiz Handler
    const handleDeleteQuiz = async (quizId) => {
        if (window.confirm("Are you sure you want to delete this quiz?")) {
            try {
                await deleteQuiz(quizId);
                setStatusMsg({ type: 'success', text: 'Quiz deleted successfully!' });
                fetchQuizzes(); // Refresh list after deletion
            } catch (err) {
                setStatusMsg({ type: 'error', text: 'Failed to delete quiz.' });
            }
        }
    };

    // Question Handlers
    const handleQuestionChange = (index, field, value) => {
        const updated = [...questions];
        updated[index][field] = value;
        setQuestions(updated);
    };

    const addQuestionField = () => {
        setQuestions([
            ...questions,
            { questionText: '', optionA: '', optionB: '', optionC: '', optionD: '', correctOption: 'A' }
        ]);
    };

    const removeQuestionField = (index) => {
        if (questions.length === 1) return;
        setQuestions(questions.filter((_, i) => i !== index));
    };

    // Form Submission
    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatusMsg({ type: '', text: '' });

        const payload = {
            title,
            subject,
            timeLimit: parseInt(timeLimit),
            questions
        };

        try {
            await createQuiz(payload);
            setStatusMsg({ type: 'success', text: '🎉 Quiz successfully created and published!' });
            // Reset Form
            setTitle('');
            setSubject('');
            setTimeLimit(10);
            setQuestions([{ questionText: '', optionA: '', optionB: '', optionC: '', optionD: '', correctOption: 'A' }]);
        } catch (err) {
            setStatusMsg({ type: 'error', text: 'Failed to create quiz. Please check backend connection or permissions.' });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50">
            <Navbar />
            <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
                
                {/* Header & Tabs */}
                <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">🛠️ Admin Control Panel</h1>
                        <p className="text-sm text-slate-500 mt-1">Manage quizzes and build assessments for candidates.</p>
                    </div>

                    {/* Navigation Tabs */}
                    <div className="flex bg-slate-200/60 p-1 rounded-xl">
                        <button
                            onClick={() => { setActiveTab('create'); setStatusMsg({ type: '', text: '' }); }}
                            className={`px-4 py-2 text-xs font-bold rounded-lg transition ${activeTab === 'create' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                        >
                            ➕ Create Quiz
                        </button>
                        <button
                            onClick={() => { setActiveTab('manage'); setStatusMsg({ type: '', text: '' }); }}
                            className={`px-4 py-2 text-xs font-bold rounded-lg transition ${activeTab === 'manage' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
                        >
                            📋 Manage Quizzes
                        </button>
                    </div>
                </div>

                {/* Status Alert */}
                {statusMsg.text && (
                    <div className={`mb-6 p-4 rounded-xl text-sm font-semibold ${statusMsg.type === 'success' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'}`}>
                        {statusMsg.text}
                    </div>
                )}

                {/* TAB 1: CREATE QUIZ FORM */}
                {activeTab === 'create' && (
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Basic Details */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                                <div className="sm:col-span-2">
                                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Quiz Title</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g., Java Core Fundamentals"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Category / Subject</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g., JAVA"
                                        value={subject}
                                        onChange={(e) => setSubject(e.target.value)}
                                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Time Limit (Minutes)</label>
                                <input
                                    type="number"
                                    min="1"
                                    required
                                    value={timeLimit}
                                    onChange={(e) => setTimeLimit(e.target.value)}
                                    className="w-28 px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
                                />
                            </div>

                            <hr className="border-slate-100 my-6" />

                            {/* Question Builder Section */}
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="text-lg font-bold text-slate-800">Questions ({questions.length})</h3>
                                    <button
                                        type="button"
                                        onClick={addQuestionField}
                                        className="px-3 py-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-lg transition"
                                    >
                                        + Add Question
                                    </button>
                                </div>

                                <div className="space-y-6">
                                    {questions.map((q, idx) => (
                                        <div key={idx} className="p-5 bg-slate-50/70 border border-slate-200 rounded-xl relative space-y-3">
                                            <div className="flex justify-between items-center">
                                                <span className="text-xs font-extrabold text-indigo-600 uppercase tracking-wide">Question #{idx + 1}</span>
                                                {questions.length > 1 && (
                                                    <button
                                                        type="button"
                                                        onClick={() => removeQuestionField(idx)}
                                                        className="text-xs font-bold text-rose-600 hover:underline"
                                                    >
                                                        Remove
                                                    </button>
                                                )}
                                            </div>

                                            <input
                                                type="text"
                                                required
                                                placeholder="Enter question statement..."
                                                value={q.questionText}
                                                onChange={(e) => handleQuestionChange(idx, 'questionText', e.target.value)}
                                                className="w-full px-4 py-2 rounded-lg border border-slate-200 text-sm focus:bg-white outline-none"
                                            />

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                <input
                                                    type="text"
                                                    required
                                                    placeholder="Option A"
                                                    value={q.optionA}
                                                    onChange={(e) => handleQuestionChange(idx, 'optionA', e.target.value)}
                                                    className="px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                                                />
                                                <input
                                                    type="text"
                                                    required
                                                    placeholder="Option B"
                                                    value={q.optionB}
                                                    onChange={(e) => handleQuestionChange(idx, 'optionB', e.target.value)}
                                                    className="px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                                                />
                                                <input
                                                    type="text"
                                                    required
                                                    placeholder="Option C"
                                                    value={q.optionC}
                                                    onChange={(e) => handleQuestionChange(idx, 'optionC', e.target.value)}
                                                    className="px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                                                />
                                                <input
                                                    type="text"
                                                    required
                                                    placeholder="Option D"
                                                    value={q.optionD}
                                                    onChange={(e) => handleQuestionChange(idx, 'optionD', e.target.value)}
                                                    className="px-3 py-2 text-xs rounded-lg border border-slate-200 bg-white"
                                                />
                                            </div>

                                            <div className="flex items-center gap-3 pt-2">
                                                <label className="text-xs font-bold text-slate-500">Correct Option:</label>
                                                <select
                                                    value={q.correctOption}
                                                    onChange={(e) => handleQuestionChange(idx, 'correctOption', e.target.value)}
                                                    className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 bg-white text-indigo-700 outline-none"
                                                >
                                                    <option value="A">Option A</option>
                                                    <option value="B">Option B</option>
                                                    <option value="C">Option C</option>
                                                    <option value="D">Option D</option>
                                                </select>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="pt-4">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 text-white font-bold rounded-xl text-sm transition shadow-md shadow-indigo-100"
                                >
                                    {isSubmitting ? 'Creating Quiz...' : 'Publish Quiz'}
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* TAB 2: MANAGE & DELETE QUIZZES */}
                {activeTab === 'manage' && (
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
                        <h2 className="text-lg font-bold text-slate-800 mb-4">Existing Quizzes</h2>

                        {isLoadingQuizzes ? (
                            <div className="py-8 text-center text-sm text-slate-500">Loading quizzes...</div>
                        ) : existingQuizzes.length === 0 ? (
                            <div className="py-8 text-center text-sm text-slate-400">No quizzes available in database.</div>
                        ) : (
                            <div className="divide-y divide-slate-100">
                                {existingQuizzes.map((quiz) => (
                                    <div key={quiz.id} className="py-4 flex items-center justify-between gap-4">
                                        <div>
                                            <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded uppercase">
                                                {quiz.subject || 'GENERAL'}
                                            </span>
                                            <h4 className="text-sm font-bold text-slate-900 mt-1">{quiz.title}</h4>
                                            <p className="text-xs text-slate-400 mt-0.5">⏳ {quiz.timeLimit || 10} Mins</p>
                                        </div>

                                        <button
                                            onClick={() => handleDeleteQuiz(quiz.id)}
                                            className="px-3 py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg text-xs font-bold border border-rose-100 transition"
                                        >
                                            🗑️ Delete
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

            </main>
        </div>
    );
};

export default AdminDashboard;
