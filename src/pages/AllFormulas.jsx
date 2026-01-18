
import React, { useState } from 'react';
import { Download, FileText } from 'lucide-react';
import { formulas } from '../data/formulas';
import FormulaCard from '../components/FormulaCard';
import Section from '../components/Section';
import { generatePDF } from '../utils/PDFGenerator';
import cheatSheetImg from '../assets/formulas-cheatsheet.png';

const AllFormulas = () => {
    const [isGenerating, setIsGenerating] = useState(false);

    const handleDownload = async () => {
        setIsGenerating(true);
        await generatePDF('pdf-content', 'Math_Formulas_Cheat_Sheet.pdf');
        setIsGenerating(false);
    };

    // Group all formulas by category -> subCategory
    const groupedData = formulas.reduce((acc, formula) => {
        if (!acc[formula.category]) {
            acc[formula.category] = {};
        }
        if (!acc[formula.category][formula.subCategory]) {
            acc[formula.category][formula.subCategory] = [];
        }
        acc[formula.category][formula.subCategory].push(formula);
        return acc;
    }, {});

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
                <div>
                    <h1 className="text-4xl font-bold text-white mb-2">Complete Formula Sheet</h1>
                    <p className="text-gray-400">All mathematics formulas in one place. Perfect for revision.</p>
                </div>

                <button
                    onClick={handleDownload}
                    disabled={isGenerating}
                    className={`flex items-center px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold shadow-lg 
                    hover:shadow-blue-500/25 transition-all transform hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                    {isGenerating ? (
                        <span className="animate-pulse">Generating PDF...</span>
                    ) : (
                        <>
                            <Download className="mr-2" size={20} />
                            Download Cheat Sheet
                        </>
                    )}
                </button>
            </div>

            {/* Content to be converted to PDF */}
            <div id="pdf-content" className="bg-gray-900 p-8 rounded-3xl border border-gray-800 shadow-2xl">
                <div className="flex items-center justify-center mb-8 pb-8 border-b border-gray-800">
                    <FileText className="text-blue-500 mr-3" size={32} />
                    <h2 className="text-3xl font-bold text-white">Math Formulas Cheat Sheet</h2>
                </div>

                {/* Visual Reference Image */}
                <div className="mb-12 break-inside-avoid">
                    <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-6 border-l-4 border-blue-500 pl-4">
                        Quick Reference Guide
                    </h2>
                    <div className="bg-white rounded-xl p-4 overflow-hidden">
                        <img
                            src={cheatSheetImg}
                            alt="Calculus Formulas Cheat Sheet"
                            className="w-full h-auto object-contain"
                        />
                    </div>
                </div>

                {Object.entries(groupedData).map(([category, subCategories]) => (
                    <div key={category} className="mb-12 break-inside-avoid">
                        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 mb-6 border-l-4 border-blue-500 pl-4">
                            {category}
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {Object.entries(subCategories).map(([subCategory, formulas]) => (
                                <div key={subCategory} className="break-inside-avoid">
                                    <h3 className="text-gray-400 text-sm font-bold uppercase tracking-wider mb-3 ml-1">{subCategory}</h3>
                                    <div className="space-y-4">
                                        {formulas.map(formula => (
                                            <FormulaCard key={formula.id} formula={formula} compact={true} />
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                ))}

                <div className="text-center pt-8 border-t border-gray-800 text-gray-500 text-sm">
                    Generated from Math Formulas App
                </div>
            </div>
        </div>
    );
};

export default AllFormulas;
