import React, { useState } from 'react';
import { motion } from 'framer-motion';
import 'katex/dist/katex.min.css';
import { InlineMath, BlockMath } from 'react-katex';
import { Star, Activity } from 'lucide-react';
import FormulaVisualizationModal from './FormulaVisualizationModal';

const FormulaCard = ({ formula, compact = false }) => {
    const [isHovered, setIsHovered] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <>
            <motion.div
                layout
                variants={item}
                initial="hidden"
                animate="show"
                whileHover={compact ? {} : {
                    scale: 1.02,
                    rotateX: 2,
                    rotateY: 2,
                    transition: { duration: 0.3 }
                }}
                className={`
                    relative group bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-xl overflow-hidden cursor-pointer
                    ${compact ? 'p-3 hover:bg-gray-800' : 'p-5 hover:border-blue-500/50 hover:shadow-xl hover:shadow-blue-500/10 transition-all duration-300'}
                `}
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                onClick={() => setIsModalOpen(true)}
            >
                {/* Glow Effect */}
                {!compact && (
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                )}

                <div className="relative z-10 w-full overflow-hidden">
                    <div className={`flex justify-between items-start ${compact ? 'mb-2' : 'mb-3'}`}>
                        <div>
                            {!compact && (
                                <h3 className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">
                                    {formula.subCategory}
                                </h3>
                            )}
                            <p className={`text-gray-300 ${compact ? 'text-xs' : 'text-sm'}`}>{formula.description}</p>
                        </div>
                        {!compact && (
                            <div className="flex gap-2">
                                {formula.isImportant && (
                                    <div className="bg-yellow-500/10 text-yellow-400 p-1.5 rounded-lg" title="Important">
                                        <Star size={14} fill="currentColor" />
                                    </div>
                                )}
                                {formula.frequency === 'Very High' && (
                                    <div className="bg-red-500/10 text-red-400 p-1.5 rounded-lg" title="High Frequency">
                                        <Activity size={14} />
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                    <div className={`
                        bg-gray-900/80 rounded-lg text-center overflow-x-auto custom-scrollbar
                        ${compact ? 'py-2 px-2' : 'py-4 px-2'}
                    `}>
                        <div className={`text-blue-100 ${compact ? 'text-base' : 'text-lg'}`}>
                            <BlockMath math={formula.latex} />
                        </div>
                    </div>

                    {/* Click hint */}
                    {!compact && isHovered && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute bottom-2 right-2 text-xs text-blue-400 font-medium z-20"
                        >
                            Click to Visualize
                        </motion.div>
                    )}
                </div>
            </motion.div>

            <FormulaVisualizationModal
                formula={formula}
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
};

export default FormulaCard;
