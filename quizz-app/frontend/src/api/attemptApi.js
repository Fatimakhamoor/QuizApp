import API from './axios';

// To see all quiz history of user 
export const getUserAttempts = async () => {
    const response = await API.get('/attempts/history');
    return response.data;
};

// To see result of attempt
export const getAttemptResult = async (attemptId) => {
    const response = await API.get(`/attempts/${attemptId}`);
    return response.data;
};