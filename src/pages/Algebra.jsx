
import React, { useState, useMemo } from 'react';
import ComplexVisualizer from '../components/visualizations/ComplexVisualizer';
import FormulaCard from '../components/FormulaCard';
import SearchBar from '../components/SearchBar';
import Section from '../components/Section';
import { formulas } from '../data/formulas';

const Algebra = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showImportantOnly, setShowImportantOnly] = useState(false);

    const algFormulas = formulas.filter(f => f.category === 'Algebra');

    const filteredFormulas = useMemo(() => {
        return algFormulas.filter(formula => {
            const matchesSearch =
                formula.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                formula.keywords.some(k => k.toLowerCase().includes(searchTerm.toLowerCase()));
            const matchesImportant = showImportantOnly ? formula.isImportant : true;
            return matchesSearch && matchesImportant;
        });
    }, [searchTerm, showImportantOnly, algFormulas]);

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
            <h1 className="text-4xl font-bold text-white mb-8">Algebra</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                <div className="flex flex-col justify-center">
                    <div className="bg-gray-900/50 rounded-2xl p-8 border border-gray-800">
                        <h3 className="text-xl font-bold text-white mb-4">Complex Numbers</h3>
                        <p className="text-gray-300 mb-4">
                            Extending the number system to include square roots of negative numbers.
                            Essential for advanced mathematics, physics, and engineering.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm">Imaginary</span>
                            <span className="px-3 py-1 bg-indigo-500/20 text-indigo-300 rounded-full text-sm">Polar Form</span>
                            <span className="px-3 py-1 bg-teal-500/20 text-teal-300 rounded-full text-sm">Roots</span>
                        </div>
                    </div>
                </div>
                {/* Placeholder for future visualization or image */}
                <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
                    <h2 className="text-2xl font-semibold text-pink-500 mb-4">Argand Plane Visualizer</h2>
                    <div className="flex justify-center">
                        <ComplexVisualizer />
                    </div>
                    <p className="mt-4 text-gray-400 text-sm text-center">
                        Visualize complex numbers as vectors on the complex plane.
                    </p>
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

export default Algebra;
