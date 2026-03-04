import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { storage, formatDate } from '../utils/storage';
import { cyclePhases, getCurrentPhase } from '../data/periodDiet';
import PunchBuddy from '../components/PunchBuddy';

export default function PeriodTracker() {
    const [lastDate, setLastDate] = useState('');
    const [cycleLength, setCycleLength] = useState(28);
    const [saved, setSaved] = useState(false);
    const [showAllPhases, setShowAllPhases] = useState(false);

    useEffect(() => {
        const data = storage.get('period');
        if (data) {
            setLastDate(data.lastDate || '');
            setCycleLength(data.cycleLength || 28);
            setSaved(true);
        }
    }, []);

    const handleSave = () => {
        if (!lastDate) return;
        storage.set('period', { lastDate, cycleLength });
        setSaved(true);
    };

    const predictions = useMemo(() => {
        if (!lastDate) return [];
        const result = [];
        const start = new Date(lastDate);
        for (let i = 1; i <= 6; i++) {
            const next = new Date(start.getTime() + cycleLength * i * 86400000);
            const daysUntil = Math.ceil((next - new Date()) / 86400000);
            result.push({ date: next, daysUntil, isPast: daysUntil < 0 });
        }
        return result;
    }, [lastDate, cycleLength]);

    // Current phase calculation
    const currentPhaseData = useMemo(() => {
        if (!lastDate) return null;
        return getCurrentPhase(lastDate, cycleLength);
    }, [lastDate, cycleLength]);

    // Calendar for current month
    const calendarData = useMemo(() => {
        if (!lastDate) return null;
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();

        const periodDays = new Set();
        const start = new Date(lastDate);
        for (let i = 0; i <= 12; i++) {
            const cycleStart = new Date(start.getTime() + cycleLength * i * 86400000);
            for (let d = 0; d < 5; d++) {
                const periodDay = new Date(cycleStart.getTime() + d * 86400000);
                if (periodDay.getMonth() === month && periodDay.getFullYear() === year) {
                    periodDays.add(periodDay.getDate());
                }
            }
        }

        const days = [];
        for (let i = 0; i < firstDay; i++) days.push(null);
        for (let d = 1; d <= daysInMonth; d++) {
            days.push({
                day: d,
                isPeriod: periodDays.has(d),
                isToday: d === now.getDate(),
            });
        }
        return { days, monthName: now.toLocaleString('default', { month: 'long', year: 'numeric' }) };
    }, [lastDate, cycleLength]);

    // Which phases to show
    const phasesToShow = showAllPhases ? cyclePhases : (currentPhaseData ? [currentPhaseData.phase] : []);

    return (
        <div className="page-container">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="section-title text-center mb-2">Period Tracker</h1>
                <p className="text-center text-gray-400 mb-8">Track your cycle with ease 🌸</p>
            </motion.div>

            {/* Input Form */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="card mb-6"
            >
                <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <span>📋</span> Your Cycle Info
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm font-medium text-gray-500 block mb-1">Last Period Start Date</label>
                        <input
                            type="date"
                            value={lastDate}
                            onChange={(e) => { setLastDate(e.target.value); setSaved(false); }}
                            className="w-full px-4 py-3 rounded-2xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none bg-white/80"
                        />
                    </div>
                    <div>
                        <label className="text-sm font-medium text-gray-500 block mb-1">Cycle Length (days)</label>
                        <input
                            type="number"
                            min="20"
                            max="45"
                            value={cycleLength}
                            onChange={(e) => { setCycleLength(Number(e.target.value)); setSaved(false); }}
                            className="w-full px-4 py-3 rounded-2xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none bg-white/80"
                        />
                    </div>
                </div>
                <button
                    onClick={handleSave}
                    className={`btn-primary mt-4 w-full md:w-auto ${saved ? 'opacity-60' : ''}`}
                    disabled={saved}
                >
                    {saved ? '✅ Saved!' : 'Save & Predict ✨'}
                </button>
            </motion.div>

            {/* Current Phase Indicator */}
            {currentPhaseData && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className={`card mb-6 bg-gradient-to-r ${currentPhaseData.phase.color} border ${currentPhaseData.phase.borderColor}`}
                >
                    <div className="flex items-center justify-between flex-wrap gap-3">
                        <div className="flex items-center gap-3">
                            <motion.span
                                className="text-4xl"
                                animate={{ scale: [1, 1.15, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                {currentPhaseData.phase.emoji}
                            </motion.span>
                            <div>
                                <h3 className="font-bold text-gray-700">{currentPhaseData.phase.name}</h3>
                                <p className="text-sm text-gray-500">{currentPhaseData.phase.nameHi}</p>
                                <p className="text-xs text-gray-400 mt-0.5">
                                    Day {currentPhaseData.dayInCycle} of your cycle · Days {currentPhaseData.phase.days}
                                </p>
                            </div>
                        </div>
                        <div className="bg-white/60 backdrop-blur-sm px-3 py-1.5 rounded-xl">
                            <p className="text-sm font-medium text-gray-600">📍 Current Phase</p>
                        </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-3">{currentPhaseData.phase.descriptionHi}</p>
                </motion.div>
            )}

            {/* Predictions */}
            {predictions.length > 0 && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="card mb-6"
                >
                    <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
                        <span>🔮</span> Upcoming Predictions
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {predictions.filter(p => !p.isPast).slice(0, 3).map((pred, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 * i }}
                                className={`p-4 rounded-2xl ${pred.daysUntil <= 3
                                    ? 'bg-gradient-to-r from-red-100 to-pink-100 border-2 border-red-200'
                                    : 'bg-gradient-to-r from-pink-50 to-lavender-50 border border-pink-100'
                                    }`}
                            >
                                <p className="text-lg font-bold text-pink-600">
                                    {formatDate(pred.date.toISOString().split('T')[0])}
                                </p>
                                <p className="text-sm text-gray-500">
                                    {pred.daysUntil <= 0 ? '⚠️ Due today or overdue' : `${pred.daysUntil} days away`}
                                </p>
                                {pred.daysUntil <= 3 && pred.daysUntil > 0 && (
                                    <p className="text-xs text-red-400 mt-1 font-medium">🔔 Coming soon!</p>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            )}

            {/* Calendar */}
            {calendarData && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="card mb-6"
                >
                    <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
                        <span>📆</span> {calendarData.monthName}
                    </h3>
                    <div className="grid grid-cols-7 gap-1 text-center">
                        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                            <div key={d} className="text-xs font-semibold text-gray-400 py-2">{d}</div>
                        ))}
                        {calendarData.days.map((d, i) => (
                            <div key={i} className="aspect-square flex items-center justify-center">
                                {d && (
                                    <span
                                        className={`w-8 h-8 md:w-9 md:h-9 flex items-center justify-center rounded-full text-sm font-medium transition-all ${d.isToday
                                            ? 'bg-gradient-to-r from-pink-400 to-lavender-400 text-white shadow-lg'
                                            : d.isPeriod
                                                ? 'bg-red-100 text-red-500 border border-red-200'
                                                : 'text-gray-600 hover:bg-pink-50'
                                            }`}
                                    >
                                        {d.day}
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-4 mt-4 text-xs text-gray-400">
                        <span className="flex items-center gap-1">
                            <span className="w-3 h-3 rounded-full bg-gradient-to-r from-pink-400 to-lavender-400"></span> Today
                        </span>
                        <span className="flex items-center gap-1">
                            <span className="w-3 h-3 rounded-full bg-red-100 border border-red-200"></span> Predicted Period
                        </span>
                    </div>
                </motion.div>
            )}

            {/* Punch Buddy - Stress Relief */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="card mb-6"
            >
                <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2 justify-center">
                    <span>😤</span> Feeling Irritated? / गुस्सा आ रहा है?
                </h3>
                <p className="text-center text-xs text-gray-400 mb-4">
                    Punch this buddy to let out your frustration! 🥊
                </p>
                <PunchBuddy />
            </motion.div>

            {/* Diet Plan Section */}
            {lastDate && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-gray-700 text-lg flex items-center gap-2">
                            <span>🥗</span> Diet Plan / डाइट प्लान
                        </h3>
                        <button
                            onClick={() => setShowAllPhases(!showAllPhases)}
                            className="text-xs font-semibold text-pink-500 hover:text-pink-600 bg-pink-50 px-3 py-1.5 rounded-xl transition-colors"
                        >
                            {showAllPhases ? 'Show Current Phase' : 'Show All Phases'}
                        </button>
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={showAllPhases ? 'all' : 'current'}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="space-y-6"
                        >
                            {phasesToShow.map((phase, phaseIndex) => (
                                <motion.div
                                    key={phase.id}
                                    initial={{ opacity: 0, y: 15 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: phaseIndex * 0.1 }}
                                    className={`card bg-gradient-to-br ${phase.color} border ${phase.borderColor}`}
                                >
                                    {/* Phase Header */}
                                    <div className="flex items-center gap-3 mb-4">
                                        <motion.span
                                            className="text-3xl"
                                            animate={{ rotate: [0, 5, -5, 0] }}
                                            transition={{ duration: 3, repeat: Infinity, delay: phaseIndex * 0.5 }}
                                        >
                                            {phase.emoji}
                                        </motion.span>
                                        <div>
                                            <h4 className="font-bold text-gray-700">{phase.name}</h4>
                                            <p className="text-sm text-gray-500">{phase.nameHi} • Days {phase.days}</p>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-600 mb-4">{phase.descriptionHi}</p>

                                    {/* Foods to Eat */}
                                    <div className="mb-4">
                                        <h5 className="font-semibold text-green-700 mb-2 flex items-center gap-2">
                                            <span>✅</span> ये खाओ / Foods to Eat
                                        </h5>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                            {phase.eat.map((item, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: 0.05 * i }}
                                                    className="bg-white/60 backdrop-blur-sm rounded-xl p-3 flex items-start gap-2"
                                                >
                                                    <span className="text-xl flex-shrink-0">{item.emoji}</span>
                                                    <div>
                                                        <p className="text-sm font-semibold text-gray-700">{item.food}</p>
                                                        <p className="text-xs text-gray-500">{item.reason}</p>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Foods to Avoid */}
                                    <div className="mb-4">
                                        <h5 className="font-semibold text-red-600 mb-2 flex items-center gap-2">
                                            <span>❌</span> ये मत खाओ / Foods to Avoid
                                        </h5>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                            {phase.avoid.map((item, i) => (
                                                <motion.div
                                                    key={i}
                                                    initial={{ opacity: 0, x: -10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: 0.05 * i }}
                                                    className="bg-white/40 backdrop-blur-sm rounded-xl p-3 flex items-start gap-2 border border-red-100/50"
                                                >
                                                    <span className="text-xl flex-shrink-0">{item.emoji}</span>
                                                    <div>
                                                        <p className="text-sm font-semibold text-gray-700">{item.food}</p>
                                                        <p className="text-xs text-gray-500">{item.reason}</p>
                                                    </div>
                                                </motion.div>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Sample Meal Plan */}
                                    <div>
                                        <h5 className="font-semibold text-gray-700 mb-2 flex items-center gap-2">
                                            <span>🍽️</span> Sample Meal Plan / आज का खाना
                                        </h5>
                                        <div className="bg-white/50 backdrop-blur-sm rounded-xl p-4 space-y-2">
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-bold text-pink-500 w-20">Breakfast</span>
                                                <span className="text-sm text-gray-600">{phase.meals.breakfast}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-bold text-pink-500 w-20">Lunch</span>
                                                <span className="text-sm text-gray-600">{phase.meals.lunch}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-bold text-pink-500 w-20">Snack</span>
                                                <span className="text-sm text-gray-600">{phase.meals.snack}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <span className="text-xs font-bold text-pink-500 w-20">Dinner</span>
                                                <span className="text-sm text-gray-600">{phase.meals.dinner}</span>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    </AnimatePresence>
                </motion.div>
            )}
        </div>
    );
}
