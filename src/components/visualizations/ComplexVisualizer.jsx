
import React, { useState } from 'react';
import { motion } from 'framer-motion';

const ComplexVisualizer = () => {
    const [real, setReal] = useState(3);
    const [imag, setImag] = useState(4);

    const scale = 15; // pixels per unit
    const centerX = 150;
    const centerY = 100;

    const x = centerX + real * scale;
    const y = centerY - imag * scale; // Y is inverted in SVG

    const r = Math.sqrt(real * real + imag * imag).toFixed(2);
    const theta = (Math.atan2(imag, real) * 180 / Math.PI).toFixed(1);

    return (
        <div className="w-full flex flex-col items-center">
            <svg width="300" height="200" className="bg-gray-800/50 rounded-lg mb-4 border border-gray-700 overflow-visible">
                <defs>
                    <pattern id="complex-grid" width="15" height="15" patternUnits="userSpaceOnUse">
                        <path d="M 15 0 L 0 0 0 15" fill="none" stroke="#374151" strokeWidth="0.5" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#complex-grid)" />

                {/* Axes */}
                <line x1="0" y1={centerY} x2="300" y2={centerY} stroke="#6b7280" strokeWidth="1" />
                <line x1={centerX} y1="0" x2={centerX} y2="200" stroke="#6b7280" strokeWidth="1" />

                {/* Vector */}
                <line x1={centerX} y1={centerY} x2={x} y2={y} stroke="#ec4899" strokeWidth="2" markerEnd="url(#arrowhead)" />

                {/* Point */}
                <circle cx={x} cy={y} r="4" fill="#ec4899" />

                {/* Components */}
                <line x1={x} y1={centerY} x2={x} y2={y} stroke="#ec4899" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
                <line x1={centerX} y1={y} x2={x} y2={y} stroke="#ec4899" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />

                <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#ec4899" />
                    </marker>
                </defs>
            </svg>

            <div className="flex justify-between w-full px-8 mb-4 text-sm font-mono text-gray-300">
                <div className="flex flex-col items-center p-2 bg-gray-800 rounded">
                    <span className="text-gray-500 text-xs">Modulus (r)</span>
                    <span className="text-pink-400 font-bold">{r}</span>
                </div>
                <div className="flex flex-col items-center p-2 bg-gray-800 rounded">
                    <span className="text-gray-500 text-xs">Form</span>
                    <span>{real} + {imag}i</span>
                </div>
                <div className="flex flex-col items-center p-2 bg-gray-800 rounded">
                    <span className="text-gray-500 text-xs">Angle (θ)</span>
                    <span className="text-blue-400 font-bold">{theta}°</span>
                </div>
            </div>

            <div className="w-full px-4 space-y-3">
                <div className="flex justify-between text-sm">
                    <span className="text-gray-300">Real Part (a)</span>
                </div>
                <input
                    type="range"
                    min="-8"
                    max="8"
                    step="0.5"
                    value={real}
                    onChange={(e) => setReal(Number(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-pink-500"
                />

                <div className="flex justify-between text-sm">
                    <span className="text-gray-300">Imaginary Part (b)</span>
                </div>
                <input
                    type="range"
                    min="-6"
                    max="6"
                    step="0.5"
                    value={imag}
                    onChange={(e) => setImag(Number(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-pink-500"
                />
            </div>
        </div>
    );
};

export default ComplexVisualizer;
