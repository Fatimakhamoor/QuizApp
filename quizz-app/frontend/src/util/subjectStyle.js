// Quizzes ke subjects ke mutabiq dynamic tailwind classes apply karne ke liye card styles
export const getSubjectStyle = (subject) => {
    const formattedSubject = subject?.toLowerCase() || 'general';

    switch (formattedSubject) {
        case 'java':
        case 'programming':
            return {
                bg: 'bg-orange-50',
                text: 'text-orange-700',
                border: 'border-orange-100',
                accent: 'bg-orange-600 hover:bg-orange-700 focus:ring-orange-500',
                ring: 'border-orange-500',
                lightRing: 'bg-orange-100 text-orange-800'
            };
        case 'react':
        case 'frontend':
            return {
                bg: 'bg-sky-50',
                text: 'text-sky-700',
                border: 'border-sky-100',
                accent: 'bg-sky-600 hover:bg-sky-700 focus:ring-sky-500',
                ring: 'border-sky-500',
                lightRing: 'bg-sky-100 text-sky-800'
            };
        case 'mysql':
        case 'database':
            return {
                bg: 'bg-blue-50',
                text: 'text-blue-700',
                border: 'border-blue-100',
                accent: 'bg-blue-600 hover:bg-blue-700 focus:ring-blue-500',
                ring: 'border-blue-500',
                lightRing: 'bg-blue-100 text-blue-800'
            };
        case 'spring boot':
        case 'backend':
            return {
                bg: 'bg-green-50',
                text: 'text-green-700',
                border: 'border-green-100',
                accent: 'bg-green-600 hover:bg-green-700 focus:ring-green-500',
                ring: 'border-green-500',
                lightRing: 'bg-green-100 text-green-800'
            };
        default:
            return {
                bg: 'bg-indigo-50',
                text: 'text-indigo-700',
                border: 'border-indigo-100',
                accent: 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500',
                ring: 'border-indigo-500',
                lightRing: 'bg-indigo-100 text-indigo-800'
            };
    }
};