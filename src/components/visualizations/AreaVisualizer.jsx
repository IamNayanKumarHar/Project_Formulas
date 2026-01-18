import React, { useState } from 'react';

const AreaVisualizer = () => {
    const [upperLimit, setUpperLimit] = useState(3);

    // Function: f(x) = 0.5 * x^2
    // Integral: F(x) = (0.5/3) * x^3

    const width = 300;
    const height = 200;
    const padding = 20;
    const xMin = 0, xMax = 4;
    const yMin = 0, yMax = 10;

    const xScale = (x) => ((x - xMin) / (xMax - xMin)) * (width - 2 * padding) + padding;
    const yScale = (y) => height - (((y - yMin) / (yMax - yMin)) * (height - 2 * padding) + padding);

    const pathD = [];
    for (let x = xMin; x <= xMax; x += 0.1) {
        const y = 0.5 * x * x;
        pathD.push(`${x === xMin ? 'M' : 'L'} ${xScale(x)} ${yScale(y)}`);
    }

    // Area path
    const areaPathD = [`M ${xScale(0)} ${yScale(0)}`];
    for (let x = 0; x <= upperLimit; x += 0.1) {
        const y = 0.5 * x * x;
        areaPathD.push(`L ${xScale(x)} ${yScale(y)}`);
    }
    areaPathD.push(`L ${xScale(upperLimit)} ${yScale(0)} Z`);

    const area = (0.5 / 3) * Math.pow(upperLimit, 3);

    return (
        <div className="flex flex-col items-center w-full">
            <div className="relative bg-gray-900 rounded-xl p-4 shadow-lg border border-gray-800">
                <svg width={width} height={height} className="overflow-visible">
                    {/* Axes */}
                    <line x1={padding} y1={yScale(0)} x2={width - padding} y2={yScale(0)} stroke="#374151" strokeWidth="1" />
                    <line x1={xScale(0)} y1={height - padding} x2={xScale(0)} y2={padding} stroke="#374151" strokeWidth="1" />

                    {/* Area Fill */}
                    <path d={areaPathD.join(' ')} fill="rgba(59, 130, 246, 0.3)" stroke="none" />

                    {/* Function Curve */}
                    <path d={pathD.join(' ')} fill="none" stroke="#8B5CF6" strokeWidth="3" />

                    {/* Limit Line */}
                    <line
                        x1={xScale(upperLimit)}
                        y1={yScale(0)}
                        x2={xScale(upperLimit)}
                        y2={yScale(0.5 * upperLimit * upperLimit)}
                        stroke="#60A5FA"
                        strokeWidth="2"
                        strokeDasharray="4"
                    />

                    {/* Point */}
                    <circle cx={xScale(upperLimit)} cy={yScale(0.5 * upperLimit * upperLimit)} r="6" fill="#FBBF24" />
                </svg>
            </div>

            <div className="mt-6 w-full max-w-xs">
                <label className="block text-sm font-medium text-gray-400 mb-2 flex justify-between">
                    <span>Upper Limit (b)</span>
                    <span className="text-white font-mono">{upperLimit.toFixed(1)}</span>
                </label>
                <input
                    type="range"
                    min="0"
                    max="4"
                    step="0.1"
                    value={upperLimit}
                    onChange={(e) => setUpperLimit(parseFloat(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                />
            </div>

            <div className="mt-6 bg-gray-800/50 p-4 rounded-xl border border-gray-700 text-center w-full max-w-xs">
                <div className="text-gray-500 text-sm mb-1">Area Under Curve (Integral)</div>
                <div className="text-2xl font-bold text-green-400 font-mono">
                    ∫₀ᵇ 0.5x² dx = {area.toFixed(2)}
                </div>
            </div>
        </div>
    );
};

export default AreaVisualizer;
