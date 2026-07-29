import React from 'react';
import { useNavigate } from 'react-router-dom';
import { getSubjectStyle } from '../util/subjectStyle';


const QuizCard = ({ quiz }) => {
    const navigate = useNavigate();
    // Quiz ke subject ya title ke mutabiq dynamic classes extraction
    const styles = getSubjectStyle(quiz.subject || quiz.title);

    return (
        <div className={`bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between p-6 border ${styles.border} group`}>
            <div>
                {/* Subject / Category Badge */}
                <div className="mb-4">
                    <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${styles.lightRing}`}>
                        {quiz.subject || 'General'}
                    </span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-indigo-600 transition-colors duration-200">
                    {quiz.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-3 leading-relaxed">
                    {quiz.description || 'No description available for this quiz.'}
                </p>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-50">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-4">
                    <span className="flex items-center font-medium bg-gray-50 text-gray-700 px-2 py-1 rounded-md">
                        📋 {quiz.questionsCount || quiz.questions?.length || 0} Questions
                    </span>
                    {quiz.timeLimit && (
                        <span className="flex items-center font-medium bg-gray-50 text-gray-700 px-2 py-1 rounded-md">
                            ⏱️ {quiz.timeLimit} mins
                        </span>
                    )}
                </div>
                
                <button
                    onClick={() => navigate(`/quiz/${quiz.id}`)}
                    className={`w-full inline-flex justify-center items-center px-4 py-2.5 border border-transparent text-sm font-semibold rounded-xl text-white shadow-sm transition-all duration-200 ${styles.accent} focus:outline-none focus:ring-2 focus:ring-offset-2`}
                >
                    Start Quiz
                </button>
            </div>
        </div>
    );
};

export default QuizCard;