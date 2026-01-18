import React from 'react';
import { motion } from 'framer-motion';

const Section = ({ title, children }) => {
    if (React.Children.count(children) === 0) return null;

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    return (
        <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
                <span className="w-1.5 h-8 bg-blue-500 rounded-full mr-3"></span>
                {title}
            </h2>
            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
                {children}
            </motion.div>
        </div>
    );
};

export default Section;
