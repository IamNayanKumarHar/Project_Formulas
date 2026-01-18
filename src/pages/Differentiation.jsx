import React, { useState, useMemo } from 'react';
import TangentVisualizer from '../components/visualizations/TangentVisualizer';
import FormulaCard from '../components/FormulaCard';
import SearchBar from '../components/SearchBar';
import Section from '../components/Section';
import { formulas } from '../data/formulas';

const Differentiation = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showImportantOnly, setShowImportantOnly] = useState(false);

    const diffFormulas = formulas.filter(f => f.category === 'Differentiation');

    const filteredFormulas = useMemo(() => {
        return diffFormulas.filter(formula => {
            const matchesSearch =
                formula.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                formula.keywords.some(k => k.toLowerCase().includes(searchTerm.toLowerCase()));
            const matchesImportant = showImportantOnly ? formula.isImportant : true;
            return matchesSearch && matchesImportant;
        });
    }, [searchTerm, showImportantOnly, diffFormulas]);

    // Group by subCategory
    const groupedFormulas = filteredFormulas.reduce((acc, formula) => {
        if (!acc[formula.subCategory]) {
            acc[formula.subCategory] = [];
        }
        acc[formula.subCategory].push(formula);
        return acc;
    }, {});

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <h1 className="text-4xl font-bold text-white mb-8">Differentiation</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
                    <h2 className="text-2xl font-semibold text-blue-400 mb-4">Tangent Visualizer</h2>
                    <div className="flex justify-center">
                        <TangentVisualizer />
                    </div>
                    <p className="mt-4 text-gray-400 text-sm text-center">
                        Adjust x to see how the slope (derivative) changes.
                    </p>
                </div>
                <div className="flex flex-col justify-center">
                    <div className="bg-gray-900/50 rounded-2xl p-8 border border-gray-800">
                        <h3 className="text-xl font-bold text-white mb-4">Rate of Change</h3>
                        <p className="text-gray-300 mb-4">
                            Differentiation is all about finding the instantaneous rate of change of a function.
                            Geometrically, it corresponds to the slope of the tangent line to the curve at a point.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm">Slope</span>
                            <span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm">Velocity</span>
                            <span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm">Optimization</span>
                        </div>
                    </div>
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

export default Differentiation;
