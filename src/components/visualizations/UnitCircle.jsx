import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const UnitCircle = () => {
    const [angle, setAngle] = useState(Math.PI / 4); // Initial angle 45 degrees
    const [isDragging, setIsDragging] = useState(false);
    const svgRef = useRef(null);

    const radius = 120;
    const center = 150;

    // Calculate coordinates based on angle
    const x = center + radius * Math.cos(angle);
    const y = center - radius * Math.sin(angle); // SVG y-axis is inverted

    const handleInteraction = (clientX, clientY) => {
        if (!svgRef.current) return;
        const rect = svgRef.current.getBoundingClientRect();
        const mouseX = clientX - rect.left;
        const mouseY = clientY - rect.top;

        // Calculate angle from center
        const deltaX = mouseX - center;
        const deltaY = center - mouseY; // Invert y for calculation
        let newAngle = Math.atan2(deltaY, deltaX);

        if (newAngle < 0) newAngle += 2 * Math.PI;
        setAngle(newAngle);
    };

    const handleMouseDown = (e) => {
        setIsDragging(true);
        handleInteraction(e.clientX, e.clientY);
    };

    const handleMouseMove = (e) => {
        if (isDragging) {
            handleInteraction(e.clientX, e.clientY);
        }
    };

    const handleMouseUp = () => {
        setIsDragging(false);
    };

    // Touch support
    const handleTouchMove = (e) => {
        handleInteraction(e.touches[0].clientX, e.touches[0].clientY);
    };

    useEffect(() => {
        if (isDragging) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [isDragging]);

    const degrees = (angle * 180 / Math.PI).toFixed(0);
    const sinVal = Math.sin(angle).toFixed(2);
    const cosVal = Math.cos(angle).toFixed(2);
    const tanVal = Math.tan(angle).toFixed(2);

    return (
        <div className="flex flex-col items-center">
            <div className="relative bg-gray-900 rounded-xl p-4 shadow-2xl border border-gray-800">
                <svg
                    ref={svgRef}
                    width="300"
                    height="300"
                    className="cursor-pointer touch-none"
                    onMouseDown={handleMouseDown}
                    onTouchMove={handleTouchMove}
                >
                    {/* Grid Lines */}
                    <line x1="0" y1={center} x2="300" y2={center} stroke="#374151" strokeWidth="1" />
                    <line x1={center} y1="0" x2={center} y2="300" stroke="#374151" strokeWidth="1" />

                    {/* Unit Circle */}
                    <circle cx={center} cy={center} r={radius} stroke="#4B5563" strokeWidth="2" fill="none" />

                    {/* Triangle */}
                    <path
                        d={`M ${center} ${center} L ${x} ${center} L ${x} ${y} Z`}
                        fill="rgba(59, 130, 246, 0.2)"
                        stroke="none"
                    />

                    {/* Cosine Line (Horizontal) */}
                    <line
                        x1={center}
                        y1={center}
                        x2={x}
                        y2={center}
                        stroke="#60A5FA" // Blue-400
                        strokeWidth="3"
                    />

                    {/* Sine Line (Vertical) */}
                    <line
                        x1={x}
                        y1={center}
                        x2={x}
                        y2={y}
                        stroke="#A78BFA" // Purple-400
                        strokeWidth="3"
                    />

                    {/* Hypotenuse (Radius) */}
                    <line
                        x1={center}
                        y1={center}
                        x2={x}
                        y2={y}
                        stroke="#D1D5DB" // Gray-300
                        strokeWidth="2"
                        strokeDasharray="4"
                    />

                    {/* Angle Arc */}
                    <path
                        d={`M ${center + 30} ${center} A 30 30 0 ${angle > Math.PI ? 1 : 0} 0 ${center + 30 * Math.cos(angle)} ${center - 30 * Math.sin(angle)}`}
                        fill="none"
                        stroke="#FBBF24" // Amber-400
                        strokeWidth="2"
                    />

                    {/* Drag Handle */}
                    <circle
                        cx={x}
                        cy={y}
                        r="8"
                        fill="#FBBF24"
                        className="cursor-pointer hover:scale-125 transition-transform"
                    />

                    {/* Labels */}
                    <text x={center + radius + 10} y={center} fill="#9CA3AF" fontSize="12">1</text>
                    <text x={center} y={center - radius - 10} fill="#9CA3AF" fontSize="12">1</text>
                </svg>

                <div className="absolute top-4 right-4 bg-gray-800/80 backdrop-blur px-3 py-2 rounded-lg border border-gray-700 text-sm">
                    <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                        <span className="text-gray-300">θ = {degrees}°</span>
                    </div>
                </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-4 w-full max-w-md">
                <ValueCard label="sin(θ)" value={sinVal} color="text-purple-400" borderColor="border-purple-500/30" />
                <ValueCard label="cos(θ)" value={cosVal} color="text-blue-400" borderColor="border-blue-500/30" />
                <ValueCard label="tan(θ)" value={tanVal} color="text-green-400" borderColor="border-green-500/30" />
            </div>
        </div>
    );
};

const ValueCard = ({ label, value, color, borderColor }) => (
    <div className={`bg-gray-900 p-4 rounded-xl border ${borderColor} text-center`}>
        <div className="text-gray-500 text-sm mb-1">{label}</div>
        <div className={`text-xl font-bold ${color} font-mono`}>{value}</div>
    </div>
);

export default UnitCircle;
