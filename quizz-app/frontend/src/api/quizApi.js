import axios from 'axios';
import API from './axios';

// get all quizes
export const getAllQuizzes = async () => {
    const response = await API.get('/quizzes');
    return response.data;
};

// get one quiz detail
export const getQuizById = async (id) => {
    const response = await API.get(`/quizzes/${id}`);
    return response.data;
};

// Submit quiz answers
export const submitQuizAnswers = async (quizId, submissionData) => {
    const token = localStorage.getItem('token');
    const response = await axios.post(
        `http://localhost:8080/api/attempts/quiz/${quizId}/submit`,
        submissionData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    return response.data;
};

// Admin - create new quiz
export const createQuiz = async (quizData) => {
    const response = await API.post('/quizzes', quizData);
    return response.data;
};

// Admin - Delete Quiz
export const deleteQuiz = async (quizId) => {
    const token = localStorage.getItem('token');
    const response = await axios.delete(`http://localhost:8080/api/quizzes/admin/${quizId}`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
    return response.data;
};

