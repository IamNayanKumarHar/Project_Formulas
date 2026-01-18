import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = () => {
    return (
        <div className="min-h-screen bg-gray-950 text-white font-sans selection:bg-blue-500/30">
            <Navbar />
            <main className="pt-16 min-h-[calc(100vh-64px)]">
                <Outlet />
            </main>
            <footer className="bg-gray-900 border-t border-gray-800 py-8">
                <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
                    <p>© {new Date().getFullYear()} MathViz. Built for learning.</p>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
