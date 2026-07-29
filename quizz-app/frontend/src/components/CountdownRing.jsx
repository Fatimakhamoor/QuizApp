import React from 'react';

const CountdownRing = ({ timeLeft, timeLimit }) => {
    const totalSeconds = timeLimit * 60;
    const percentage = totalSeconds > 0 ? (timeLeft / totalSeconds) * 100 : 0;
    
    // SVG Circle Dimensions
    const radius = 24;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    // Time Formatting (MM:SS)
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    const formattedTime = `${mins}:${secs < 10 ? '0' : ''}${secs}`;

    // Dynamic colors based on urgency
    const isCritical = timeLeft < 30; // 30 seconds se kam par red alert
    const strokeColor = isCritical ? 'stroke-red-500' : 'stroke-indigo-600';
    const bgColor = isCritical ? 'bg-red-50 text-red-700 animate-pulse' : 'bg-indigo-50 text-indigo-900';

    return (
        <div className={`flex items-center space-x-3 px-4 py-1.5 rounded-full shadow-sm border border-gray-100 ${bgColor}`}>
            <div className="relative w-14 h-14 flex items-center justify-center">
                {/* Background Track Circle */}
                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="28"
                        cy="28"
                        r={radius}
                        className="stroke-gray-200"
                        strokeWidth="3.5"
                        fill="transparent"
                    />
                    {/* Animated Progress Circle */}
                    <circle
                        cx="28"
                        cy="28"
                        r={radius}
                        className={`transition-all duration-1000 ease-linear ${strokeColor}`}
                        strokeWidth="3.5"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                    />
                </svg>
            </div>
            {/* Numeric Countdown Text */}
            <div className="flex flex-col">
                <span className="text-xs uppercase tracking-wider text-gray-500 font-semibold leading-none">Time Left</span>
                <span className="text-lg font-mono font-bold">{formattedTime}</span>
            </div>
        </div>
    );
};

export default CountdownRing;