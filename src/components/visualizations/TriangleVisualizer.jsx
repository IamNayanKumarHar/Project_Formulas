
import React, { useState, useRef, useEffect } from 'react';
import { InlineMath } from 'react-katex';

const TriangleVisualizer = () => {
    // Initial triangle coordinates (scaled for a 400x300 viewBox)
    const [points, setPoints] = useState({
        A: { x: 200, y: 50 },
        B: { x: 50, y: 250 },
        C: { x: 350, y: 250 }
    });

    const [draggingPoint, setDraggingPoint] = useState(null);
    const svgRef = useRef(null);

    // Helper: Distance between two points
    const dist = (p1, p2) => Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));

    // Helper: Initial drag start
    const handleMouseDown = (pointKey) => (e) => {
        e.preventDefault();
        setDraggingPoint(pointKey);
    };

    // Global mouse move/up handlers for dragging
    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!draggingPoint || !svgRef.current) return;

            const svgRect = svgRef.current.getBoundingClientRect();
            let x = e.clientX - svgRect.left;
            let y = e.clientY - svgRect.top;

            // Constrain within typical bounds (optional, keeps handles accessible)
            x = Math.max(10, Math.min(390, x));
            y = Math.max(10, Math.min(290, y));

            setPoints(prev => ({
                ...prev,
                [draggingPoint]: { x, y }
            }));
        };

        const handleMouseUp = () => {
            setDraggingPoint(null);
        };

        if (draggingPoint) {
            window.addEventListener('mousemove', handleMouseMove);
            window.addEventListener('mouseup', handleMouseUp);
        }

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [draggingPoint]);

    // Calculate Sides: a (opp A), b (opp B), c (opp C)
    // Scale factor: divide by 20 to get "realistic" units for display
    const scale = 30;
    const a = dist(points.B, points.C) / scale;
    const b = dist(points.A, points.C) / scale;
    const c = dist(points.A, points.B) / scale;

    // Calculate Angles (Law of Cosines)
    // cos A = (b^2 + c^2 - a^2) / 2bc
    const toDeg = (rad) => rad * (180 / Math.PI);

    const angleA = Math.acos((b * b + c * c - a * a) / (2 * b * c));
    const angleB = Math.acos((a * a + c * c - b * b) / (2 * a * c));
    const angleC = Math.acos((a * a + b * b - c * c) / (2 * a * b));

    // Ratios for Law of Sines: a/sinA = b/sinB = c/sinC
    // Note: Use angle in radians for Math.sin
    const ratioA = a / Math.sin(angleA);
    const ratioB = b / Math.sin(angleB);
    const ratioC = c / Math.sin(angleC);

    return (
        <div className="flex flex-col gap-6">
            <div className="relative bg-gray-800 rounded-xl overflow-hidden shadow-inner border border-gray-700">
                <svg ref={svgRef} viewBox="0 0 400 300" className="w-full h-auto cursor-crosshair touch-none select-none">
                    {/* Triangle */}
                    <path
                        d={`M ${points.A.x} ${points.A.y} L ${points.B.x} ${points.B.y} L ${points.C.x} ${points.C.y} Z`}
                        fill="rgba(59, 130, 246, 0.1)"
                        stroke="#3b82f6"
                        strokeWidth="2"
                    />

                    {/* Labels */}
                    <text x={points.A.x} y={points.A.y - 15} textAnchor="middle" fill="white" className="text-sm font-bold">A</text>
                    <text x={points.B.x - 15} y={points.B.y + 10} textAnchor="middle" fill="white" className="text-sm font-bold">B</text>
                    <text x={points.C.x + 15} y={points.C.y + 10} textAnchor="middle" fill="white" className="text-sm font-bold">C</text>

                    {/* Handles */}
                    {['A', 'B', 'C'].map((key) => (
                        <circle
                            key={key}
                            cx={points[key].x}
                            cy={points[key].y}
                            r={draggingPoint === key ? 8 : 6}
                            fill={draggingPoint === key ? '#60a5fa' : '#3b82f6'}
                            stroke="white"
                            strokeWidth="2"
                            className="cursor-move hover:scale-110 transition-transform"
                            onMouseDown={handleMouseDown(key)}
                        />
                    ))}
                </svg>
                <div className="absolute bottom-2 right-2 text-xs text-gray-500 pointer-events-none">
                    Drag vertices to resize
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                    <h4 className="text-blue-400 font-bold mb-2">Sides & Angles</h4>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-gray-300">
                        <div>a = {a.toFixed(2)}</div>
                        <div>∠A = {toDeg(angleA || 0).toFixed(1)}°</div>

                        <div>b = {b.toFixed(2)}</div>
                        <div>∠B = {toDeg(angleB || 0).toFixed(1)}°</div>

                        <div>c = {c.toFixed(2)}</div>
                        <div>∠C = {toDeg(angleC || 0).toFixed(1)}°</div>
                    </div>
                </div>

                <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                    <h4 className="text-purple-400 font-bold mb-2">Law of Sines Check</h4>
                    <div className="space-y-2">
                        <div className="flex justify-between items-center text-gray-300">
                            <span><InlineMath math="\frac{a}{\sin A}" /></span>
                            <span className="font-mono text-purple-300">{ratioA.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center text-gray-300">
                            <span><InlineMath math="\frac{b}{\sin B}" /></span>
                            <span className="font-mono text-purple-300">{ratioB.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center text-gray-300">
                            <span><InlineMath math="\frac{c}{\sin C}" /></span>
                            <span className="font-mono text-purple-300">{ratioC.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default TriangleVisualizer;
