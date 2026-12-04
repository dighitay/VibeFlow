
import React from 'react';

interface LogoProps {
    className?: string; // Allow custom sizing via className
}

export const Logo: React.FC<LogoProps> = ({ className = "w-12 h-12" }) => {
    return (
        <div className={`relative flex items-center justify-center rounded-2xl bg-gradient-to-br from-pink-500 via-purple-500 to-cyan-500 shadow-lg ${className}`}>
            <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="white"
                className="w-[60%] h-[60%] drop-shadow-md"
            >
                <path fillRule="evenodd" d="M19.952 1.651a.75.75 0 01.298.599V16.303a3 3 0 01-2.176 2.884l-1.32.377a2.553 2.553 0 11-1.403-4.909l2.311-.66a1.5 1.5 0 001.088-1.442V6.994l-9 2.572v9.737a3 3 0 01-2.176 2.884l-1.32.377a2.553 2.553 0 11-1.403-4.909l2.311-.66a1.5 1.5 0 001.088-1.442V9.017c0-.528.32-.995.817-1.137l10.275-2.936a.75.75 0 01.63.153z" clipRule="evenodd" />
            </svg>
        </div>
    );
};
