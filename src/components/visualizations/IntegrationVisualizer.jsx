
import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const IntegrationVisualizer = () => {
    const [upperLimit, setUpperLimit] = useState(3);

    // Generate data points for f(x) = x^2 / 4
    const data = [];
    for (let x = 0; x <= 5; x += 0.1) {
        data.push({
            x: Number(x.toFixed(1)),
            y: Number((x * x / 4).toFixed(2)),
            fill: x <= upperLimit ? 1 : 0 // Control fill based on upper limit
        });
    }

    // Calculate actual area
    const area = (Math.pow(upperLimit, 3) / 12).toFixed(2);

    return (
        <div className="w-full flex flex-col items-center">
            <div className="h-[250px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id="colorY" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                        <XAxis dataKey="x" stroke="#9ca3af" />
                        <YAxis stroke="#9ca3af" />
                        <Tooltip
                            contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#fff' }}
                            labelStyle={{ color: '#9ca3af' }}
                        />
                        {/* Highlighted area */}
                        <Area
                            type="monotone"
                            dataKey={d => d.fill ? d.y : null}
                            stroke="#10b981"
                            fill="url(#colorY)"
                            strokeWidth={2}
                            isAnimationActive={false} // Disable animation for smoother slider update
                        />
                        {/* Full curve outline */}
                        <Area
                            type="monotone"
                            dataKey="y"
                            stroke="#4b5563"
                            fill="transparent"
                            strokeWidth={1}
                            strokeDasharray="5 5"
                            isAnimationActive={false}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>

            <div className="w-full mt-4 px-4">
                <div className="flex justify-between text-gray-300 mb-2">
                    <span>Target: f(x) = x²/4</span>
                    <span className="font-mono text-green-400">Area ≈ {area}</span>
                </div>
                <input
                    type="range"
                    min="0"
                    max="5"
                    step="0.1"
                    value={upperLimit}
                    onChange={(e) => setUpperLimit(Number(e.target.value))}
                    className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-green-500"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                    <span>x = 0</span>
                    <span>x = {upperLimit}</span>
                    <span>x = 5</span>
                </div>
            </div>
        </div>
    );
};

export default IntegrationVisualizer;
