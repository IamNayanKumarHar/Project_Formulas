
import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const GraphVisualizer = ({ expression, domain = [-10, 10] }) => {
    // Generate data points based on the expression string
    const data = useMemo(() => {
        const points = [];
        const [min, max] = domain;
        const step = (max - min) / 100; // 100 points for smoothness

        for (let x = min; x <= max; x += step) {
            let y = 0;
            try {
                // Safe evaluation of mathematical expressions
                // Supports: x, sin, cos, tan, pow, etc.
                const scope = { x, Math };
                // Using a restricted evaluation function for safety/simplicity 
                // In a real app, use mathjs, but here we'll map common functions
                // e.g. "Math.sin(x)" or simple "x*x"

                // For simplicity in this demo, we assume expression is a JS-compatible math string using 'x'
                // e.g. "Math.sin(x)", "x * x", "Math.pow(x, 2)"

                // Replacing common shorthand with Math. equivalents if needed, or expect correct input
                // Let's expect the caller to pass "Math.sin(x)" etc.
                // Or we can do a quick replace:
                const evalStr = expression
                    .replace(/sin/g, 'Math.sin')
                    .replace(/cos/g, 'Math.cos')
                    .replace(/tan/g, 'Math.tan')
                    .replace(/pi/g, 'Math.PI')
                    .replace(/\^/g, '**'); // Python/Latex style power to JS

                // Function constructor is safer than eval but still allows arbitrary code execution suitable for client-side demo
                const f = new Function('x', `return ${evalStr}`);
                y = f(x);

                if (!isFinite(y) || Math.abs(y) > 50) y = null; // Clipping large values
            } catch (e) {
                console.error("Graph evaluation error", e);
                y = 0;
            }
            if (y !== null) points.push({ x: parseFloat(x.toFixed(2)), y });
        }
        return points;
    }, [expression, domain]);

    return (
        <div className="w-full h-64 bg-gray-900 rounded-xl p-2">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis
                        dataKey="x"
                        type="number"
                        domain={domain}
                        stroke="#9ca3af"
                        tick={{ fontSize: 12 }}
                        allowDataOverflow
                    />
                    <YAxis
                        stroke="#9ca3af"
                        tick={{ fontSize: 12 }}
                        domain={['auto', 'auto']}
                        allowDataOverflow
                    />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#1f2937', borderColor: '#374151', color: '#f3f4f6' }}
                        itemStyle={{ color: '#60a5fa' }}
                        labelStyle={{ color: '#9ca3af' }}
                    />
                    <ReferenceLine x={0} stroke="#6b7280" />
                    <ReferenceLine y={0} stroke="#6b7280" />
                    <Line
                        type="monotone"
                        dataKey="y"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        dot={false}
                        activeDot={{ r: 6 }}
                    />
                </LineChart>
            </ResponsiveContainer>
        </div>
    );
};

export default GraphVisualizer;
