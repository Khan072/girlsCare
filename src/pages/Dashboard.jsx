import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Mascot from '../components/Mascot';
import { storage, getToday } from '../utils/storage';
import quotes from '../data/quotes';
import { moodEmojis } from '../data/tips';

export default function Dashboard() {
    const [userName, setUserName] = useState('');
    const [showNameInput, setShowNameInput] = useState(false);
    const todayMood = storage.get('moods')?.[getToday()];
    const periodData = storage.get('period');
    const savedName = storage.get('userName');

    useEffect(() => {
        if (savedName) setUserName(savedName);
        else setShowNameInput(true);
    }, []);

    const handleNameSave = () => {
        if (userName.trim()) {
            storage.set('userName', userName.trim());
            setShowNameInput(false);
        }
    };

    const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    const todayQuote = quotes[dayOfYear % quotes.length];

    const getNextPeriod = () => {
        if (!periodData?.lastDate || !periodData?.cycleLength) return null;
        const lastDate = new Date(periodData.lastDate);
        const nextDate = new Date(lastDate.getTime() + periodData.cycleLength * 86400000);
        const daysUntil = Math.ceil((nextDate - new Date()) / 86400000);
        return { date: nextDate, daysUntil };
    };

    const nextPeriod = getNextPeriod();

    const getGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 17) return 'Good Afternoon';
        return 'Good Evening';
    };

    const quickLinks = [
        { path: '/mood', emoji: '😊', label: 'Track Mood', color: 'from-yellow-200 to-orange-200' },
        { path: '/period', emoji: '📅', label: 'Period Tracker', color: 'from-pink-200 to-red-200' },
        { path: '/pamper', emoji: '🧖', label: 'Pamper Mode', color: 'from-lavender-200 to-purple-200' },
        { path: '/safety', emoji: '🆘', label: 'Safety Alert', color: 'from-red-200 to-pink-200' },
        { path: '/outfits', emoji: '👗', label: 'Outfit Ideas', color: 'from-sky-200 to-blue-200' },
        { path: '/friend', emoji: '🐱', label: 'AI Best Friend', color: 'from-peach-200 to-yellow-200' },
    ];

    return (
        <div className="page-container">
            {/* Name Input Modal */}
            {showNameInput && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
                >
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl text-center my-auto"
                    >
                        <Mascot message="Hey there! What's your name?" size="sm" />
                        <input
                            type="text"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleNameSave()}
                            placeholder="Enter your name..."
                            className="mt-4 w-full px-4 py-3 rounded-2xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none text-center text-lg font-medium"
                            autoFocus
                        />
                        <button onClick={handleNameSave} className="btn-primary mt-3 w-full">
                            Let's Go! ✨
                        </button>
                    </motion.div>
                </motion.div>
            )}

            {/* Hero Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center mb-8"
            >
                <Mascot message={`${getGreeting()}, ${userName || 'Bestie'}! ✨`} size="lg" />
                <h1 className="section-title mt-4 text-3xl md:text-4xl">
                    Welcome to GirlCode
                </h1>
                <p className="text-gray-500 mt-2">Your smart daily companion 💕</p>
            </motion.div>

            {/* Overview Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                {/* Today's Mood */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="card-hover"
                >
                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Today's Mood</h3>
                    {todayMood ? (
                        <div className="flex items-center gap-3 mt-3">
                            <span className="text-4xl">{moodEmojis.find(m => m.label === todayMood)?.emoji || '😊'}</span>
                            <span className="text-lg font-semibold text-gray-700">{todayMood}</span>
                        </div>
                    ) : (
                        <Link to="/mood" className="flex items-center gap-3 mt-3 text-pink-400 hover:text-pink-600 transition-colors">
                            <span className="text-4xl">🤔</span>
                            <span className="font-medium">Tap to log mood</span>
                        </Link>
                    )}
                </motion.div>

                {/* Period Status */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="card-hover"
                >
                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Period Tracker</h3>
                    {nextPeriod ? (
                        <div className="mt-3">
                            <span className="text-3xl font-bold text-pink-500">{nextPeriod.daysUntil}</span>
                            <span className="text-gray-500 ml-2">days until next period</span>
                        </div>
                    ) : (
                        <Link to="/period" className="flex items-center gap-3 mt-3 text-pink-400 hover:text-pink-600 transition-colors">
                            <span className="text-4xl">📅</span>
                            <span className="font-medium">Set up tracker</span>
                        </Link>
                    )}
                </motion.div>

                {/* Daily Quote */}
                <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.4 }}
                    className="card-hover"
                >
                    <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Daily Quote</h3>
                    <p className="mt-3 text-gray-700 font-medium italic text-sm leading-relaxed">
                        "{todayQuote.text}"
                    </p>
                    <p className="text-pink-400 text-xs mt-2">— {todayQuote.author}</p>
                </motion.div>
            </div>

            {/* Quick Actions Grid */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
            >
                <h2 className="section-title text-xl mb-4">Quick Actions</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {quickLinks.map((link, i) => (
                        <motion.div
                            key={link.path}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.1 * i }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Link
                                to={link.path}
                                className={`block bg-gradient-to-br ${link.color} rounded-3xl p-5 text-center shadow-md hover:shadow-lg transition-shadow`}
                            >
                                <span className="text-3xl block mb-2">{link.emoji}</span>
                                <span className="text-sm font-semibold text-gray-700">{link.label}</span>
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
