import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import outfits from '../data/outfits';

export default function OutfitIdeas() {
    const [currentOutfits, setCurrentOutfits] = useState([]);
    const [hasGenerated, setHasGenerated] = useState(false);

    const generateOutfits = useCallback(() => {
        const shuffled = [...outfits].sort(() => Math.random() - 0.5);
        setCurrentOutfits(shuffled.slice(0, 3));
        setHasGenerated(true);
    }, []);

    return (
        <div className="page-container">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="section-title text-center mb-2">Outfit Ideas</h1>
                <p className="text-center text-gray-400 mb-8">Get inspired for today's look! 👗</p>
            </motion.div>

            {/* Generate Button */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="flex justify-center mb-8"
            >
                <motion.button
                    onClick={generateOutfits}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="btn-primary text-lg px-8 py-4 flex items-center gap-3"
                >
                    <span className="text-2xl">✨</span>
                    Suggest My Outfit
                    <span className="text-2xl">👗</span>
                </motion.button>
            </motion.div>

            {/* Outfit Cards */}
            <AnimatePresence mode="wait">
                {hasGenerated && (
                    <motion.div
                        key={currentOutfits.map(o => o.name).join(',')}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-4"
                    >
                        {currentOutfits.map((outfit, i) => (
                            <motion.div
                                key={outfit.name}
                                initial={{ opacity: 0, y: 30, rotate: -2 }}
                                animate={{ opacity: 1, y: 0, rotate: 0 }}
                                transition={{ delay: 0.15 * i, type: 'spring', stiffness: 200 }}
                                whileHover={{ y: -5, rotate: 1 }}
                                className="relative overflow-hidden rounded-3xl shadow-xl group cursor-pointer"
                            >
                                {/* Gradient Background */}
                                <div className={`bg-gradient-to-br ${outfit.color} p-6 min-h-[220px] flex flex-col justify-between`}>
                                    {/* Decorative Elements */}
                                    <div className="absolute top-3 right-3 opacity-20 text-6xl select-none">
                                        {outfit.emoji}
                                    </div>

                                    <div>
                                        <span className="text-5xl mb-3 block">{outfit.emoji}</span>
                                        <h3 className="text-xl font-bold text-gray-800 mb-2">{outfit.name}</h3>
                                    </div>

                                    <p className="text-sm text-gray-600 leading-relaxed relative z-10">
                                        {outfit.description}
                                    </p>

                                    {/* Shimmer effect on hover */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* All Outfit Categories */}
            {!hasGenerated && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <h3 className="font-semibold text-gray-500 text-center mb-4">Browse All Styles</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                        {outfits.map((outfit, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.05 * i }}
                                whileHover={{ scale: 1.05 }}
                                className={`bg-gradient-to-br ${outfit.color} rounded-2xl p-4 text-center shadow-md cursor-pointer`}
                            >
                                <span className="text-3xl block mb-2">{outfit.emoji}</span>
                                <span className="text-xs font-semibold text-gray-700">{outfit.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>
    );
}
