import React from 'react';

interface MicrophoneMascotProps {
    isSpeaking?: boolean;
}

const MicrophoneMascot: React.FC<MicrophoneMascotProps> = ({ isSpeaking = false }) => {
    return (
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-12 h-12">
            <style>
                {`
                .mic-body { fill: #A9A9A9; }
                .mic-top { fill: #D3D3D3; }
                .mic-stand { fill: #808080; }
                .eye { fill: white; stroke: black; stroke-width: 2; }
                .pupil { fill: black; }
                .mouth { fill: none; stroke: black; stroke-width: 3; stroke-linecap: round; }
                @keyframes breathing {
                    0% { transform: scale(1); }
                    50% { transform: scale(1.03); }
                    100% { transform: scale(1); }
                }
                .breathing { animation: breathing 3s ease-in-out infinite; transform-origin: center; }
                @keyframes speaking {
                    0%, 100% { d: path('M 40 75 Q 50 70 60 75'); }
                    50% { d: path('M 40 75 Q 50 85 60 75'); }
                }
                .speaking-mouth { animation: speaking 0.5s ease-in-out infinite; }
                `}
            </style>
            <g className={!isSpeaking ? 'breathing' : ''}>
                {/* Stand */}
                <rect className="mic-stand" x="45" y="85" width="10" height="15" rx="2" />
                <rect className="mic-stand" x="35" y="95" width="30" height="5" rx="2" />

                {/* Body */}
                <rect className="mic-body" x="35" y="25" width="30" height="60" rx="15" />

                {/* Top */}
                <circle className="mic-top" cx="50" cy="25" r="20" />

                {/* Face */}
                <circle className="eye" cx="42" cy="50" r="5" />
                <circle className="pupil" cx="42" cy="50" r="2" />
                <circle className="eye" cx="58" cy="50" r="5" />
                <circle className="pupil" cx="58" cy="50" r="2" />

                <path className={`mouth ${isSpeaking ? 'speaking-mouth' : ''}`} d="M 40 75 Q 50 80 60 75" />
            </g>
        </svg>
    );
};

export default MicrophoneMascot;