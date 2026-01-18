import React from 'react';
import { Search, Filter } from 'lucide-react';

const SearchBar = ({ searchTerm, setSearchTerm, showImportantOnly, setShowImportantOnly }) => {
    return (
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-gray-500" />
                </div>
                <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-3 border border-gray-700 rounded-xl leading-5 bg-gray-800 text-gray-300 placeholder-gray-500 focus:outline-none focus:bg-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 sm:text-sm transition-colors"
                    placeholder="Search formulas (e.g., 'sine', 'chain rule')..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <button
                onClick={() => setShowImportantOnly(!showImportantOnly)}
                className={`flex items-center justify-center px-4 py-3 border rounded-xl text-sm font-medium transition-colors ${showImportantOnly
                        ? 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400'
                        : 'bg-gray-800 border-gray-700 text-gray-400 hover:bg-gray-700 hover:text-white'
                    }`}
            >
                <Filter className="mr-2 h-4 w-4" />
                {showImportantOnly ? 'Showing Important' : 'Filter Important'}
            </button>
        </div>
    );
};

export default SearchBar;
