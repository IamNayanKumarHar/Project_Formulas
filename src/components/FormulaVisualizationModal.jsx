
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Maximize2, Image as ImageIcon } from 'lucide-react';
import { BlockMath } from 'react-katex';

// Visualizers
import UnitCircle from './visualizations/UnitCircle';
import TriangleVisualizer from './visualizations/TriangleVisualizer';
import GraphVisualizer from './visualizations/GraphVisualizer';
import IntegrationVisualizer from './visualizations/IntegrationVisualizer';
import ConicVisualizer from './visualizations/ConicVisualizer';
import ComplexVisualizer from './visualizations/ComplexVisualizer';

// Cheat Sheet Images
import trigInverse from '../assets/trig-sheet-inverse.png';
import trigCircle from '../assets/trig-sheet-circle.png';
import trigIdentities from '../assets/trig-sheet-identities.png';
import trigDefinitions from '../assets/trig-sheet-definitions.png';

const FormulaVisualizationModal = ({ formula, isOpen, onClose }) => {
    if (!isOpen || !formula) return null;

    const [activeTab, setActiveTab] = useState('visual'); // 'visual' or 'reference'

    // Determine which visualizer to use based on formula metadata or logic
    const renderVisualizer = () => {
        if (formula.visualizationType === 'UnitCircle') return <UnitCircle />;
        if (formula.visualizationType === 'Triangle') return <TriangleVisualizer />;
        if (formula.visualizationType === 'Integration') return <IntegrationVisualizer />;
        if (formula.visualizationType === 'Conic') return <ConicVisualizer />;
        if (formula.visualizationType === 'Complex') return <ComplexVisualizer />;
        if (formula.visualizationType === 'Graph' && formula.graphExpression) {
            return <GraphVisualizer expression={formula.graphExpression} />;
        }

        // Fallback or default for un-mapped formulas
        // Maybe show a generic related image or graph if possible
        return (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                <p>Interactive visualization coming soon.</p>
            </div>
        );
    };

    // Determine which cheat sheet image is most relevant
    const getRelevantImage = () => {
        if (formula.category === 'Trigonometry') {
            if (formula.subCategory.includes('Inverse')) return trigInverse;
            if (formula.subCategory.includes('Identities')) return trigIdentities;
            if (formula.subCategory.includes('Unit Circle')) return trigCircle;
            return trigDefinitions;
        }
        // Default fallbacks for other categories if we had images
        return null;
    };

    const relevantImage = getRelevantImage();

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className="relative w-full max-w-4xl bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="flex justify-between items-center p-6 border-b border-gray-800 bg-gray-900/50">
                        <div>
                            <h3 className="text-xl font-bold text-white">{formula.subCategory} Formula</h3>
                            <p className="text-gray-400 text-sm">{formula.description}</p>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors">
                            <X size={24} />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
                        <div className="flex flex-col gap-8">
                            {/* The Formula itself, BIG */}
                            <div className="bg-gray-800/50 p-8 rounded-xl text-center border border-gray-700/50 shadow-inner">
                                <div className="text-2xl md:text-3xl text-blue-100">
                                    <BlockMath math={formula.latex} />
                                </div>
                            </div>

                            {/* Tabs for Visualization / Reference */}
                            <div>
                                <div className="flex space-x-4 border-b border-gray-800 mb-6">
                                    <button
                                        onClick={() => setActiveTab('visual')}
                                        className={`pb-3 px-2 text-sm font-medium transition-colors relative ${activeTab === 'visual' ? 'text-blue-400' : 'text-gray-400 hover:text-white'
                                            }`}
                                    >
                                        <div className="flex items-center gap-2">
                                            <Maximize2 size={16} />
                                            <span>Interactive Visualization</span>
                                        </div>
                                        {activeTab === 'visual' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-400" />}
                                    </button>

                                    {relevantImage && (
                                        <button
                                            onClick={() => setActiveTab('reference')}
                                            className={`pb-3 px-2 text-sm font-medium transition-colors relative ${activeTab === 'reference' ? 'text-purple-400' : 'text-gray-400 hover:text-white'
                                                }`}
                                        >
                                            <div className="flex items-center gap-2">
                                                <ImageIcon size={16} />
                                                <span>Cheat Sheet Reference</span>
                                            </div>
                                            {activeTab === 'reference' && <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-400" />}
                                        </button>
                                    )}
                                </div>

                                <div className="bg-black/20 rounded-xl p-4 min-h-[300px] border border-gray-800/50">
                                    {activeTab === 'visual' ? (
                                        <div className="flex items-center justify-center h-full">
                                            {renderVisualizer()}
                                        </div>
                                    ) : (
                                        <div className="flex items-center justify-center h-full bg-white rounded-lg p-2 overflow-hidden">
                                            <img
                                                src={relevantImage}
                                                alt="Reference"
                                                className="max-w-full max-h-[400px] object-contain"
                                            />
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default FormulaVisualizationModal;
