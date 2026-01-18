import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Trigonometry from './pages/Trigonometry';
import Differentiation from './pages/Differentiation';
import Integration from './pages/Integration';
import Geometry from './pages/Geometry';
import Algebra from './pages/Algebra';
import AllFormulas from './pages/AllFormulas';

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<Home />} />
                    <Route path="trigonometry" element={<Trigonometry />} />
                    <Route path="differentiation" element={<Differentiation />} />
                    <Route path="integration" element={<Integration />} />
                    <Route path="geometry" element={<Geometry />} />
                    <Route path="algebra" element={<Algebra />} />
                    <Route path="all" element={<AllFormulas />} />
                </Route>
            </Routes>
        </Router>
    );
}

export default App;
