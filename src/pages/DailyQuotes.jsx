import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import quotes from '../data/quotes';

export default function DailyQuotes() {
    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const [currentIndex, setCurrentIndex] = useState(dayOfYear % quotes.length);
    const [isFlipped, setIsFlipped] = useState(false);

    const nextQuote = () => {
        setIsFlipped(true);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev + 1) % quotes.length);
            setIsFlipped(false);
        }, 300);
    };

    const prevQuote = () => {
        setIsFlipped(true);
        setTimeout(() => {
            setCurrentIndex((prev) => (prev - 1 + quotes.length) % quotes.length);
            setIsFlipped(false);
        }, 300);
    };

    const quote = quotes[currentIndex];

    const gradients = [
        'from-pink-300 via-rose-200 to-lavender-300',
        'from-lavender-300 via-purple-200 to-sky-300',
        'from-peach-200 via-pink-200 to-rose-300',
        'from-sky-200 via-blue-200 to-lavender-200',
        'from-pink-200 via-peach-200 to-yellow-200',
    ];

    const gradient = gradients[currentIndex % gradients.length];

    return (
        <div className="page-container">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="section-title text-center mb-2">Daily Motivation</h1>
                <p className="text-center text-gray-400 mb-8">A quote to brighten your day ✨</p>
            </motion.div>

            {/* Main Quote Card */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, scale: 0.9, rotateY: 90 }}
                    animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                    exit={{ opacity: 0, scale: 0.9, rotateY: -90 }}
                    transition={{ duration: 0.5, type: 'spring' }}
                    className={`bg-gradient-to-br ${gradient} rounded-3xl p-8 md:p-12 shadow-2xl shadow-pink-200/40 text-center max-w-2xl mx-auto mb-8 relative overflow-hidden`}
                >
                    {/* Decorative quotes */}
                    <span className="absolute top-4 left-6 text-6xl text-white/20 font-serif select-none">"</span>
                    <span className="absolute bottom-4 right-6 text-6xl text-white/20 font-serif select-none">"</span>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                    >
                        <p className="text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 leading-relaxed mb-6 relative z-10">
                            {quote.text}
                        </p>
                        <div className="flex items-center justify-center gap-2">
                            <div className="h-px w-12 bg-gray-400/30" />
                            <p className="text-gray-600 font-medium text-sm md:text-base">{quote.author}</p>
                            <div className="h-px w-12 bg-gray-400/30" />
                        </div>
                    </motion.div>
                </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex justify-center gap-4 mb-8">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={prevQuote}
                    className="w-12 h-12 rounded-full bg-white/80 shadow-md flex items-center justify-center text-pink-500 hover:bg-pink-50 transition-colors"
                >
                    ←
                </motion.button>
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={nextQuote}
                    className="w-12 h-12 rounded-full bg-white/80 shadow-md flex items-center justify-center text-pink-500 hover:bg-pink-50 transition-colors"
                >
                    →
                </motion.button>
            </div>

            {/* Quote Grid */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
            >
                <h3 className="font-semibold text-gray-500 text-center mb-4">More Inspiration</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {quotes.slice(0, 6).map((q, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: i % 2 === 0 ? -10 : 10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * i }}
                            onClick={() => setCurrentIndex(i)}
                            className={`card-hover cursor-pointer ${currentIndex === i ? 'ring-2 ring-pink-300' : ''}`}
                        >
                            <p className="text-gray-700 font-medium text-sm italic">"{q.text}"</p>
                            <p className="text-pink-400 text-xs mt-2">— {q.author}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
