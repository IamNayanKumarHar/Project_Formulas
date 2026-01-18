
import React, { useState, useMemo } from 'react';
import ConicVisualizer from '../components/visualizations/ConicVisualizer';
import FormulaCard from '../components/FormulaCard';
import SearchBar from '../components/SearchBar';
import Section from '../components/Section';
import { formulas } from '../data/formulas';

const Geometry = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [showImportantOnly, setShowImportantOnly] = useState(false);

    const geoFormulas = formulas.filter(f => f.category === 'Geometry');

    const filteredFormulas = useMemo(() => {
        return geoFormulas.filter(formula => {
            const matchesSearch =
                formula.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                formula.keywords.some(k => k.toLowerCase().includes(searchTerm.toLowerCase()));
            const matchesImportant = showImportantOnly ? formula.isImportant : true;
            return matchesSearch && matchesImportant;
        });
    }, [searchTerm, showImportantOnly, geoFormulas]);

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
            <h1 className="text-4xl font-bold text-white mb-8">Geometry</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
                <div className="flex flex-col justify-center">
                    <div className="bg-gray-900/50 rounded-2xl p-8 border border-gray-800">
                        <h3 className="text-xl font-bold text-white mb-4">Conic Sections</h3>
                        <p className="text-gray-300 mb-4">
                            Conic sections are curves obtained as the intersection of the surface of a cone with a plane.
                            They include circles, ellipses, parabolas, and hyperbolas.
                        </p>
                        <div className="flex flex-wrap gap-2">
                            <span className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-sm">Shapes</span>
                            <span className="px-3 py-1 bg-orange-500/20 text-orange-300 rounded-full text-sm">Curves</span>
                            <span className="px-3 py-1 bg-red-500/20 text-red-300 rounded-full text-sm">Equations</span>
                        </div>
                    </div>
                </div>
                {/* Placeholder for future visualization or image */}
                <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
                    <h2 className="text-2xl font-semibold text-yellow-500 mb-4">Interactive Conic Graph</h2>
                    <div className="flex justify-center">
                        <ConicVisualizer />
                    </div>
                    {/* Caption handles within component */}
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

export default Geometry;
