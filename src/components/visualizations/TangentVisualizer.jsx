import React, { useState, useEffect, useRef } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, ReferenceLine, ReferenceDot } from 'recharts';

const TangentVisualizer = () => {
    const [xVal, setXVal] = useState(2);
    const [isDragging, setIsDragging] = useState(false);

    // Function: f(x) = 0.5 * x^2
    // Derivative: f'(x) = x

    const generateData = () => {
        const data = [];
        for (let x = -5; x <= 5; x += 0.5) {
            data.push({ x, y: 0.5 * x * x });
        }
        return data;
    };

    const data = generateData();

    // Calculate tangent line points
    // y - y1 = m(x - x1)
    // y = m(x - x1) + y1
    // m = xVal (derivative)
    // y1 = 0.5 * xVal^2

    const slope = xVal;
    const yVal = 0.5 * xVal * xVal;

    const tangentData = [
        { x: xVal - 2, y: slope * (xVal - 2 - xVal) + yVal },
        { x: xVal + 2, y: slope * (xVal + 2 - xVal) + yVal }
    ];

    return (
        <div className="flex flex-col items-center w-full">
            <div className="w-full h-64 bg-gray-900 rounded-xl p-4 border border-gray-800 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                        <XAxis dataKey="x" type="number" domain={[-5, 5]} stroke="#4B5563" />
                        <YAxis dataKey="y" type="number" domain={[-2, 13]} stroke="#4B5563" />
                        <Line type="monotone" dataKey="y" stroke="#8B5CF6" strokeWidth={3} dot={false} />

                        {/* Tangent Line (Simulated with ReferenceLine or another Line) */}
                        {/* Recharts is tricky for dynamic lines not in main data. 
                Using SVG overlay might be better, but let's try a simple approach with slider control.
            */}
                    </LineChart>
                </ResponsiveContainer>

                {/* Custom SVG Overlay for Tangent because Recharts is limited for this specific interactive geometry */}
                <svg className="absolute top-0 left-0 w-full h-full pointer-events-none">
                    {/* This is hard to align perfectly with Recharts. 
               Let's switch to pure SVG for the visualizer to ensure accuracy.
           */}
                </svg>
            </div>

            {/* Re-implementing with pure SVG for better control */}
            <div className="mt-4 w-full">
                <label className="block text-sm font-medium text-gray-400 mb-2">
                    x = {xVal.toFixed(1)}
                </label>
                <input
                    type="range"
                    min="-4"
                    max="4"
                    step="0.1"
                    value={xVal}
                    onChange={(e) => setXVal(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 w-full">
                <div className="bg-gray-900 p-4 rounded-xl border border-blue-500/30 text-center">
                    <div className="text-gray-500 text-sm mb-1">Slope (Derivative)</div>
                    <div className="text-xl font-bold text-blue-400 font-mono">{slope.toFixed(2)}</div>
                </div>
                <div className="bg-gray-900 p-4 rounded-xl border border-purple-500/30 text-center">
                    <div className="text-gray-500 text-sm mb-1">Function Value</div>
                    <div className="text-xl font-bold text-purple-400 font-mono">{yVal.toFixed(2)}</div>
                </div>
            </div>
        </div>
    );
};

// Re-write component to use pure SVG for graph
const TangentVisualizerSVG = () => {
    const [xVal, setXVal] = useState(1.5);

    // Graph settings
    const width = 300;
    const height = 200;
    const padding = 20;
    const xMin = -4, xMax = 4;
    const yMin = -2, yMax = 10;

    const xScale = (x) => ((x - xMin) / (xMax - xMin)) * (width - 2 * padding) + padding;
    const yScale = (y) => height - (((y - yMin) / (yMax - yMin)) * (height - 2 * padding) + padding);

    const pathD = [];
    for (let x = xMin; x <= xMax; x += 0.1) {
        const y = 0.5 * x * x;
        pathD.push(`${x === xMin ? 'M' : 'L'} ${xScale(x)} ${yScale(y)}`);
    }

    const slope = xVal; // Derivative of 0.5x^2 is x
    const yVal = 0.5 * xVal * xVal;

    // Tangent line: y - y1 = m(x - x1) => y = m(x - x1) + y1
    // Points for line segment
    const tX1 = xVal - 2;
    const tY1 = slope * (tX1 - xVal) + yVal;
    const tX2 = xVal + 2;
    const tY2 = slope * (tX2 - xVal) + yVal;

    return (
        <div className="flex flex-col items-center w-full">
            <div className="relative bg-gray-900 rounded-xl p-4 shadow-lg border border-gray-800">
                <svg width={width} height={height} className="overflow-visible">
                    {/* Axes */}
                    <line x1={padding} y1={yScale(0)} x2={width - padding} y2={yScale(0)} stroke="#374151" strokeWidth="1" />
                    <line x1={xScale(0)} y1={height - padding} x2={xScale(0)} y2={padding} stroke="#374151" strokeWidth="1" />

                    {/* Function Curve */}
                    <path d={pathD.join(' ')} fill="none" stroke="#8B5CF6" strokeWidth="3" />

                    {/* Tangent Line */}
                    <line
                        x1={xScale(tX1)}
                        y1={yScale(tY1)}
                        x2={xScale(tX2)}
                        y2={yScale(tY2)}
                        stroke="#60A5FA"
                        strokeWidth="2"
                        strokeDasharray="4"
                    />

                    {/* Point */}
                    <circle cx={xScale(xVal)} cy={yScale(yVal)} r="6" fill="#FBBF24" />
                </svg>
            </div>

            <div className="mt-6 w-full max-w-xs">
                <label className="block text-sm font-medium text-gray-400 mb-2 flex justify-between">
                    <span>Adjust x</span>
                    <span className="text-white font-mono">{xVal.toFixed(1)}</span>
                </label>
                <input
                    type="range"
                    min="-3"
                    max="3"
                    step="0.1"
                    value={xVal}
                    onChange={(e) => setXVal(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
            </div>

            <div className="mt-6 grid grid-cols-2 gap-4 w-full max-w-xs">
                <div className="bg-gray-800/50 p-3 rounded-lg text-center border border-gray-700">
                    <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">Slope (m)</div>
                    <div className="text-lg font-bold text-blue-400 font-mono">{slope.toFixed(2)}</div>
                </div>
                <div className="bg-gray-800/50 p-3 rounded-lg text-center border border-gray-700">
                    <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">f(x)</div>
                    <div className="text-lg font-bold text-purple-400 font-mono">{yVal.toFixed(2)}</div>
                </div>
            </div>
        </div>
    );
};

export default TangentVisualizerSVG;
