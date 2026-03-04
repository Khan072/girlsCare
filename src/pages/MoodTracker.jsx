import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { storage, getToday, getDayName } from '../utils/storage';
import { moodEmojis, moodTips } from '../data/tips';

export default function MoodTracker() {
    const [moods, setMoods] = useState({});
    const [selectedMood, setSelectedMood] = useState(null);
    const [showTip, setShowTip] = useState(false);
    const [tip, setTip] = useState('');

    useEffect(() => {
        const saved = storage.get('moods') || {};
        setMoods(saved);
        const todayMood = saved[getToday()];
        if (todayMood) setSelectedMood(todayMood);
    }, []);

    const saveMood = (label) => {
        const today = getToday();
        const updated = { ...moods, [today]: label };
        setMoods(updated);
        storage.set('moods', updated);
        setSelectedMood(label);

        const tips = moodTips[label] || [];
        setTip(tips[Math.floor(Math.random() * tips.length)]);
        setShowTip(true);
    };

    const weeklyData = useMemo(() => {
        const data = [];
        const moodValues = { Happy: 5, 'In Love': 4, Tired: 3, Sad: 2, Angry: 1 };
        for (let i = 6; i >= 0; i--) {
            const date = new Date();
            date.setDate(date.getDate() - i);
            const key = date.toISOString().split('T')[0];
            const mood = moods[key];
            data.push({
                day: getDayName(key),
                value: mood ? moodValues[mood] : 0,
                mood: mood || 'None',
                emoji: mood ? (moodEmojis.find(m => m.label === mood)?.emoji || '') : '',
            });
        }
        return data;
    }, [moods]);

    const moodColorMap = { Happy: '#fbbf24', 'In Love': '#f472b6', Tired: '#a78bfa', Sad: '#60a5fa', Angry: '#f87171', None: '#e5e7eb' };

    return (
        <div className="page-container">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="section-title text-center mb-2">Mood Tracker</h1>
                <p className="text-center text-gray-400 mb-8">How are you feeling today?</p>
            </motion.div>

            {/* Emoji Selector */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="card mb-6"
            >
                <div className="flex justify-around flex-wrap gap-4">
                    {moodEmojis.map((mood) => (
                        <motion.button
                            key={mood.label}
                            onClick={() => saveMood(mood.label)}
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.9 }}
                            className={`flex flex-col items-center gap-2 p-3 rounded-2xl transition-all duration-300 ${selectedMood === mood.label
                                    ? 'bg-gradient-to-b from-pink-100 to-lavender-100 shadow-lg scale-110 ring-2 ring-pink-300'
                                    : 'hover:bg-pink-50'
                                }`}
                        >
                            <span className="text-4xl md:text-5xl">{mood.emoji}</span>
                            <span className={`text-xs font-semibold ${selectedMood === mood.label ? 'text-pink-600' : 'text-gray-500'}`}>
                                {mood.label}
                            </span>
                        </motion.button>
                    ))}
                </div>
            </motion.div>

            {/* Self-Care Tip */}
            <AnimatePresence>
                {showTip && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-6"
                    >
                        <div className="card bg-gradient-to-r from-pink-50 to-lavender-50 border-pink-200">
                            <div className="flex items-start gap-3">
                                <span className="text-2xl">💡</span>
                                <div>
                                    <h3 className="font-semibold text-pink-600 mb-1">Self-Care Tip</h3>
                                    <p className="text-gray-600">{tip}</p>
                                </div>
                            </div>
                            <button
                                onClick={() => setShowTip(false)}
                                className="mt-3 text-sm text-pink-400 hover:text-pink-600 transition-colors"
                            >
                                Dismiss ✕
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Weekly Summary Chart */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="card"
            >
                <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <span>📊</span> Weekly Mood Summary
                </h3>
                <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={weeklyData} barCategoryGap="20%">
                            <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#9ca3af' }} axisLine={false} tickLine={false} />
                            <YAxis
                                domain={[0, 5]}
                                tick={{ fontSize: 11, fill: '#9ca3af' }}
                                tickFormatter={(v) => ['', '😡', '😔', '😴', '😍', '😊'][v] || ''}
                                axisLine={false}
                                tickLine={false}
                                width={30}
                            />
                            <Tooltip
                                content={({ payload }) => {
                                    if (payload?.length) {
                                        const d = payload[0].payload;
                                        return (
                                            <div className="bg-white rounded-xl shadow-lg px-3 py-2 border border-pink-100 text-sm">
                                                {d.emoji} {d.mood}
                                            </div>
                                        );
                                    }
                                    return null;
                                }}
                            />
                            <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                                {weeklyData.map((entry, i) => (
                                    <Cell key={i} fill={moodColorMap[entry.mood]} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex justify-center gap-3 mt-4 flex-wrap">
                    {moodEmojis.map(m => (
                        <span key={m.label} className="text-xs text-gray-400 flex items-center gap-1">
                            {m.emoji} {m.label}
                        </span>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
