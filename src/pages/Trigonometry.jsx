import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import UnitCircle from '../components/visualizations/UnitCircle';
import TriangleVisualizer from '../components/visualizations/TriangleVisualizer';
import FormulaCard from '../components/FormulaCard';
import SearchBar from '../components/SearchBar';
import Section from '../components/Section';
import { formulas } from '../data/formulas';

// Cheat Sheet Images
import trigInverse from '../assets/trig-sheet-inverse.png';
import trigCircle from '../assets/trig-sheet-circle.png';
import trigIdentities from '../assets/trig-sheet-identities.png';
import trigDefinitions from '../assets/trig-sheet-definitions.png';

const Trigonometry = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showImportantOnly, setShowImportantOnly] = useState(false);

    const trigFormulas = formulas.filter(f => f.category === 'Trigonometry');

    const filteredFormulas = useMemo(() => {
        return trigFormulas.filter(formula => {
            const matchesSearch =
                formula.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                formula.keywords.some(k => k.toLowerCase().includes(searchTerm.toLowerCase()));
            const matchesImportant = showImportantOnly ? formula.isImportant : true;
            return matchesSearch && matchesImportant;
        });
    }, [searchTerm, showImportantOnly, trigFormulas]);

    // Group by subCategory
    const groupedFormulas = filteredFormulas.reduce((acc, formula) => {
        if (!acc[formula.subCategory]) {
            acc[formula.subCategory] = [];
        }
        acc[formula.subCategory].push(formula);
        return acc;
    }, {});

    // Hover Preview State
    const [hoveredImage, setHoveredImage] = useState(null);
    const hoverTimeout = React.useRef(null);

    const handleMouseEnter = (src) => {
        hoverTimeout.current = setTimeout(() => {
            setHoveredImage(src);
        }, 500); // 500ms delay
    };

    const handleMouseLeave = () => {
        if (hoverTimeout.current) {
            clearTimeout(hoverTimeout.current);
        }
        setHoveredImage(null);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
            <h1 className="text-4xl font-bold text-white mb-8">Trigonometry</h1>

            {/* Hover Preview Overlay */}
            <AnimatePresence>
                {hoveredImage && (
                    <div
                        className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center p-4"
                    >
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="bg-black/80 backdrop-blur-md absolute inset-0"
                        />
                        <motion.img
                            src={hoveredImage}
                            alt="Preview"
                            initial={{ scale: 0.9, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 10 }}
                            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
                            className="relative z-10 max-h-[90vh] max-w-[90vw] object-contain rounded-lg shadow-2xl"
                        />
                    </div>
                )}
            </AnimatePresence>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
                    <h2 className="text-2xl font-semibold text-blue-400 mb-4">Interactive Unit Circle</h2>
                    <div className="flex justify-center">
                        <UnitCircle />
                    </div>
                    <p className="mt-4 text-gray-400 text-sm text-center">
                        Drag around the circle to change the angle θ.
                    </p>
                </div>
                <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
                    <h2 className="text-2xl font-semibold text-purple-400 mb-4">Law of Sines Visualizer</h2>
                    {/* Visualizer Component */}
                    <TriangleVisualizer />
                </div>
            </div>

            {/* Reference Gallery */}
            <div className="mb-16">
                <h2 className="text-3xl font-bold text-white mb-6">Quick Reference Sheets</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[
                        { src: trigDefinitions, title: 'Definitions' },
                        { src: trigCircle, title: 'Unit Circle' },
                        { src: trigIdentities, title: 'Identities' },
                        { src: trigInverse, title: 'Inverse Functions' }
                    ].map((item, index) => (
                        <div
                            key={index}
                            className="group relative rounded-xl overflow-hidden cursor-pointer border border-gray-800 bg-gray-900/50 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300"
                            onMouseEnter={() => handleMouseEnter(item.src)}
                            onMouseLeave={handleMouseLeave}
                        >
                            <div className="aspect-[3/4] p-4 bg-white/5 group-hover:bg-white/10 transition-colors">
                                <img
                                    src={item.src}
                                    alt={item.title}
                                    className="w-full h-full object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                                />
                            </div>
                            <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-gray-900 to-transparent">
                                <h3 className="text-white font-medium text-center">{item.title}</h3>
                            </div>

                            {/* Mobile Hint (Optional) */}
                            <div className="md:hidden absolute top-2 right-2 bg-black/50 rounded-full p-1">
                                <span className="text-xs text-white px-2">Tap</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="mb-8">
                <h2 className="text-3xl font-bold text-white mb-6">Formula Library</h2>
                <SearchBar
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                    showImportantOnly={showImportantOnly}
                    setShowImportantOnly={setShowImportantOnly}
                />
            </div>

            {Object.entries(groupedFormulas).map(([subCategory, formulas]) => (
                <Section key={subCategory} title={subCategory}>
                    {formulas.map(formula => (
                        <FormulaCard key={formula.id} formula={formula} />
                    ))}
                </Section>
            ))}

            {filteredFormulas.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                    No formulas found matching your criteria.
                </div>
            )}
        </div>
    );
};

export default Trigonometry;
