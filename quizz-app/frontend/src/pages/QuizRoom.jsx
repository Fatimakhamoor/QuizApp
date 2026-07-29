import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import CountdownRing from '../components/CountdownRing';
import { getQuizById, submitQuizAnswers } from '../api/quizApi';

const QuizRoom = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [quiz, setQuiz] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        const fetchQuizDetails = async () => {
            try {
                const data = await getQuizById(id);
                setQuiz(data);
                if (data.timeLimit) {
                    setTimeLeft(data.timeLimit * 60);
                }
            } catch (err) {
                setError('Failed to load quiz details.');
            } finally {
                setLoading(false);
            }
        };
        fetchQuizDetails();
    }, [id]);

    useEffect(() => {
        if (timeLeft === null || isSubmitting) return;

        if (timeLeft <= 0) {
            handleQuizSubmit();
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, isSubmitting]);

    const handleOptionSelect = (questionId, optionLabel) => {
        setSelectedAnswers({
            ...selectedAnswers,
            [questionId]: optionLabel
        });
    };

    const handleQuizSubmit = async () => {
        if (isSubmitting) return;
        setIsSubmitting(true);

        try {
            const answersArray = Object.keys(selectedAnswers).map((qId) => ({
                questionId: parseInt(qId),
                selectedOption: selectedAnswers[qId]
            }));

            // Backend Response Call
            const result = await submitQuizAnswers(id, { answers: answersArray });

            // Backend returns 'review' array (List<AnswerReviewDTO>)
            const reviewArray = result?.review || result?.questions || [];

            const formattedQuestions = reviewArray.map((item) => {
                const optionsMap = {
                    'A': item.optionA,
                    'B': item.optionB,
                    'C': item.optionC,
                    'D': item.optionD
                };

                const userOpt = item.selectedOption;
                const correctOpt = item.correctOption;

                const formattedSelected = userOpt 
                    ? (optionsMap[userOpt] ? `${userOpt} - ${optionsMap[userOpt]}` : userOpt)
                    : 'Not Answered';

                const formattedCorrect = correctOpt 
                    ? (optionsMap[correctOpt] ? `${correctOpt} - ${optionsMap[correctOpt]}` : correctOpt)
                    : 'N/A';

                return {
                    questionText: item.questionText,
                    formattedSelected: formattedSelected,
                    formattedCorrect: formattedCorrect,
                    isCorrect: Boolean(item.correct)
                };
            });

            navigate('/results', { 
                state: { 
                    result: {
                        ...result,
                        questions: formattedQuestions
                    } 
                } 
            });
        } catch (err) {
            console.error("Submission Error Details:", err.response?.data);
            setError(err.response?.data?.message || 'Failed to submit quiz.');
            setIsSubmitting(false);
        }
    };
    
    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50">
                <Navbar />
                <div className="max-w-3xl mx-auto mt-8 p-4 bg-red-50 text-red-600 rounded-xl text-center shadow-sm border border-red-100">{error}</div>
            </div>
        );
    }

    const currentQuestion = quiz?.questions?.[currentQuestionIndex];

    return (
        <div className="min-h-screen bg-gray-50">
            <Navbar />
            <div className="max-w-3xl mx-auto px-4 py-8">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    <div className="flex justify-between items-center border-b border-gray-100 pb-6 mb-6">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-md mb-2 inline-block">
                                {quiz?.subject || 'Assessment'}
                            </span>
                            <h2 className="text-2xl font-extrabold text-gray-900">{quiz?.title}</h2>
                        </div>
                        {quiz?.timeLimit && timeLeft !== null && (
                            <CountdownRing timeLeft={timeLeft} timeLimit={quiz.timeLimit} />
                        )}
                    </div>

                    {currentQuestion && (
                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-xs font-semibold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                                    Question {currentQuestionIndex + 1} of {quiz.questions.length}
                                </span>
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-8 leading-snug">
                                {currentQuestion.questionText}
                            </h3>

                            <div className="space-y-4">
                                {[
                                    { label: 'A', text: currentQuestion.optionA },
                                    { label: 'B', text: currentQuestion.optionB },
                                    { label: 'C', text: currentQuestion.optionC },
                                    { label: 'D', text: currentQuestion.optionD }
                                ].map((opt) => {
                                    if (!opt.text) return null;
                                    const isSelected = selectedAnswers[currentQuestion.id] === opt.label;

                                    return (
                                        <button
                                            key={opt.label}
                                            type="button"
                                            onClick={() => handleOptionSelect(currentQuestion.id, opt.label)}
                                            className={`w-full flex items-center text-left px-5 py-4 border rounded-xl text-sm transition-all duration-200 group ${isSelected ? 'border-indigo-600 bg-indigo-50 font-semibold text-indigo-900 ring-2 ring-indigo-600 ring-opacity-20' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700'}`}
                                        >
                                            <span className={`w-7 h-7 flex items-center justify-center rounded-lg mr-4 text-xs font-bold transition-colors duration-200 ${isSelected ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'}`}>
                                                {opt.label}
                                            </span>
                                            <span className="flex-1">{opt.text}</span>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    <div className="flex justify-between items-center mt-10 pt-6 border-t border-gray-100">
                        <button
                            disabled={currentQuestionIndex === 0}
                            onClick={() => setCurrentQuestionIndex(currentQuestionIndex - 1)}
                            className="px-5 py-2.5 border border-gray-200 rounded-xl text-sm font-semibold text-gray-600 bg-white hover:bg-gray-50 disabled:opacity-40 transition-colors"
                        >
                            Previous
                        </button>

                        {currentQuestionIndex < (quiz?.questions?.length || 0) - 1 ? (
                            <button
                                onClick={() => setCurrentQuestionIndex(currentQuestionIndex + 1)}
                                className="px-6 py-2.5 border border-transparent rounded-xl text-sm font-semibold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm transition-colors"
                            >
                                Next Question
                            </button>
                        ) : (
                            <button
                                onClick={handleQuizSubmit}
                                disabled={isSubmitting}
                                className="px-8 py-2.5 border border-transparent rounded-xl text-sm font-semibold text-white bg-green-600 hover:bg-green-700 shadow-sm disabled:opacity-50 transition-colors"
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit Quiz'}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default QuizRoom;
