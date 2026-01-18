
import React, { useState } from 'react';

const ConicVisualizer = () => {
    const [a, setA] = useState(50);
    const [b, setB] = useState(30);

    const centerX = 150;
    const centerY = 100;

    return (
        <div className="w-full flex flex-col items-center">
            <svg width="300" height="200" className="bg-gray-800/50 rounded-lg mb-4 border border-gray-700">
                <defs>
                    <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#374151" strokeWidth="1" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#grid)" />

                {/* Axes */}
                <line x1="0" y1="100" x2="300" y2="100" stroke="#4b5563" strokeWidth="2" />
                <line x1="150" y1="0" x2="150" y2="200" stroke="#4b5563" strokeWidth="2" />

                <ellipse
                    cx={centerX}
                    cy={centerY}
                    rx={a}
                    ry={b}
                    fill="none"
                    stroke="#eab308"
                    strokeWidth="3"
                />

                {/* Focus points (approximate for visual) */}
                <circle cx={centerX + Math.sqrt(Math.abs(a * a - b * b)) * (a > b ? 1 : 0)} cy={centerY + Math.sqrt(Math.abs(b * b - a * a)) * (b > a ? 1 : 0)} r="3" fill="#ef4444" />
                <circle cx={centerX - Math.sqrt(Math.abs(a * a - b * b)) * (a > b ? 1 : 0)} cy={centerY - Math.sqrt(Math.abs(b * b - a * a)) * (b > a ? 1 : 0)} r="3" fill="#ef4444" />
            </svg>

            <div className="w-full px-4 space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="text-gray-300">Semi-major axis (a): {Math.round(a)}</span>
                </div>
                <input
                    type="range"
                    min="10"
                    max="100"
                    value={a}
                    onChange={(e) => setA(Number(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                />

                <div className="flex justify-between text-sm">
                    <span className="text-gray-300">Semi-minor axis (b): {Math.round(b)}</span>
                </div>
                <input
                    type="range"
                    min="10"
                    max="80"
                    value={b}
                    onChange={(e) => setB(Number(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-yellow-500"
                />
            </div>

            <p className="text-xs text-center text-gray-500 mt-2">
                Red dots indicate foci. {a === b ? "It's a Circle!" : "It's an Ellipse!"}
            </p>
        </div>
    );
};

export default ConicVisualizer;
