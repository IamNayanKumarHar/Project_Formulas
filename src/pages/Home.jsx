import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, Calculator, Sigma, Circle, Binary } from 'lucide-react';
import cheatSheetImg from '../assets/formulas-cheatsheet.png';

const Home = () => {
    // ... animation variants ...
    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <div className="relative overflow-hidden">
            {/* Hero Section */}
            <div className="relative pt-20 pb-32 lg:pt-32 lg:pb-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8"
                    >
                        <span className="block text-white">Master Mathematics</span>
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                            Visually & Intuitively
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="mt-6 max-w-2xl mx-auto text-xl text-gray-400 mb-12"
                    >
                        Explore interactive visualizations for Trigonometry, Differentiation, Integration, Geometry, and Algebra.
                        Understand the 'why' behind the formulas.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="flex flex-col sm:flex-row justify-center gap-4"
                    >
                        <Link
                            to="/trigonometry"
                            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full text-white bg-blue-600 hover:bg-blue-700 md:text-lg transition-all hover:scale-105"
                        >
                            Start Learning
                            <ArrowRight className="ml-2" size={20} />
                        </Link>
                    </motion.div>
                </div>

                {/* Abstract Background Elements */}
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-full h-full overflow-hidden -z-10 pointer-events-none">
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
                </div>
            </div>

            {/* Premium Quick Reference Preview */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-32 perspective-1000">
                <div className="relative group">
                    {/* Animated Ambient Glow */}
                    <motion.div
                        animate={{
                            scale: [1, 1.1, 1],
                            opacity: [0.3, 0.5, 0.3]
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-[2rem] blur-2xl opacity-30 group-hover:opacity-70 transition duration-1000 group-hover:duration-200"
                    />

                    {/* Floating Card Container */}
                    <motion.div
                        initial={{ y: 0, rotateX: 0 }}
                        animate={{ y: [0, -15, 0] }}
                        transition={{
                            y: { duration: 6, repeat: Infinity, ease: "easeInOut" } // Floating effect
                        }}
                        whileHover={{
                            scale: 1.02,
                            rotateX: 2,
                            transition: { duration: 0.3 }
                        }}
                        className="relative rounded-[2rem] overflow-hidden border border-gray-700/50 bg-gray-900/90 backdrop-blur-xl shadow-2xl"
                    >
                        {/* Glass Reflection Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-transparent z-20 pointer-events-none" />

                        <div className="grid md:grid-cols-2 gap-8 items-center">
                            <div className="p-8 md:p-12 relative z-10 order-2 md:order-1">
                                <motion.div
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                >
                                    <h2 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-6">
                                        The Ultimate Formula Cheat Sheet
                                    </h2>
                                    <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                                        Stop searching through textbooks. Access our meticulously curated collection of Calculus, Algebra, and Trigonometry formulas in one stunning, printable guide.
                                    </p>
                                    <Link
                                        to="/all"
                                        className="inline-flex items-center px-8 py-4 rounded-xl bg-white text-gray-900 font-bold text-lg hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg hover:shadow-white/20"
                                    >
                                        Get the Cheat Sheet
                                        <ArrowRight className="ml-2" size={24} />
                                    </Link>
                                </motion.div>
                            </div>

                            <div className="relative h-full min-h-[400px] order-1 md:order-2 bg-gray-800/50">
                                <img
                                    src={cheatSheetImg}
                                    alt="Math Formulas Cheat Sheet Preview"
                                    className="absolute inset-0 w-full h-full object-cover opacity-90 transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 to-transparent md:bg-gradient-to-l" />
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Features Grid */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-3 gap-8"
                >
                    <FeatureCard
                        to="/trigonometry"
                        icon={Activity}
                        title="Trigonometry"
                        description="Visualize the Unit Circle, Sine, Cosine, and Tangent waves interactively."
                        color="text-blue-400"
                        variants={item}
                    />
                    <FeatureCard
                        to="/differentiation"
                        icon={Calculator}
                        title="Differentiation"
                        description="Understand slopes, rates of change, and derivatives with dynamic graphs."
                        color="text-purple-400"
                        variants={item}
                    />
                    <FeatureCard
                        to="/integration"
                        icon={Sigma}
                        title="Integration"
                        description="Explore area under curves and the fundamental theorem of calculus."
                        color="text-green-400"
                        variants={item}
                    />
                    <FeatureCard
                        to="/geometry"
                        icon={Circle}
                        title="Geometry"
                        description="Master Conic Sections: Circles, Ellipses, Parabolas, and Hyperbolas."
                        color="text-yellow-400"
                        variants={item}
                    />
                    <FeatureCard
                        to="/algebra"
                        icon={Binary}
                        title="Algebra"
                        description="Dive into Complex Numbers, imaginary units, and polar forms."
                        color="text-pink-400"
                        variants={item}
                    />
                </motion.div>
            </div>
        </div>
    );
};

const FeatureCard = ({ to, icon: Icon, title, description, color, variants }) => (
    <motion.div variants={variants}>
        <Link
            to={to}
            className="block p-8 rounded-2xl bg-gray-900 border border-gray-800 hover:border-gray-700 transition-all hover:-translate-y-1 hover:shadow-xl group"
        >
            <div className={`w-12 h-12 rounded-lg bg-gray-800 flex items-center justify-center mb-6 ${color} group-hover:scale-110 transition-transform`}>
                <Icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
            <p className="text-gray-400">{description}</p>
        </Link>
    </motion.div>
);

export default Home;
