import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Mascot from '../components/Mascot';
import { pamperMessages, hydrationReminders, gentleExercises, selfCareTips } from '../data/tips';
import { pamperVideos, videoCategories } from '../data/videos';

function BreathingCircle() {
    return (
        <div className="flex flex-col items-center gap-4 py-6">
            <p className="text-gray-500 font-medium">Breathe with the circle</p>
            <div className="relative flex items-center justify-center">
                <motion.div
                    className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-pink-300 to-lavender-300 shadow-xl shadow-pink-200/50"
                    animate={{
                        scale: [1, 1.35, 1.35, 1],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        times: [0, 0.25, 0.5, 1],
                        ease: 'easeInOut',
                    }}
                />
                <motion.p
                    className="absolute text-white font-semibold text-sm"
                    animate={{
                        opacity: [1, 1, 0.5, 0.5, 1],
                    }}
                    transition={{ duration: 8, repeat: Infinity }}
                >
                    <motion.span
                        animate={{
                            opacity: [1, 0, 0, 0, 0, 1],
                        }}
                        transition={{ duration: 8, repeat: Infinity }}
                    >
                        Inhale...
                    </motion.span>
                </motion.p>
            </div>
            <p className="text-xs text-gray-400">Inhale 4s · Hold 4s · Exhale 4s</p>
        </div>
    );
}

function VideoCard({ video, index }) {
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 * index }}
            className="card-hover overflow-hidden"
        >
            <div className="relative rounded-xl overflow-hidden mb-3" style={{ aspectRatio: '16/9' }}>
                {isPlaying ? (
                    <iframe
                        src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
                        title={video.title}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    />
                ) : (
                    <div
                        className="w-full h-full cursor-pointer group relative"
                        onClick={() => setIsPlaying(true)}
                    >
                        <img
                            src={`https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`}
                            alt={video.title}
                            className="w-full h-full object-cover"
                        />
                        {/* Play Button Overlay */}
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-all flex items-center justify-center">
                            <motion.div
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                className="w-14 h-14 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg shadow-black/20"
                            >
                                <span className="text-2xl ml-1">▶️</span>
                            </motion.div>
                        </div>
                        {/* Duration Badge */}
                        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded-lg">
                            {video.duration}
                        </div>
                    </div>
                )}
            </div>
            <h4 className="font-semibold text-gray-700 text-sm mb-1">{video.title}</h4>
            <p className="text-xs text-gray-400">{video.description}</p>
        </motion.div>
    );
}

export default function PamperMode() {
    const [activeTab, setActiveTab] = useState('comfort');
    const [currentMessage, setCurrentMessage] = useState(pamperMessages[0]);
    const [currentHydration, setCurrentHydration] = useState(hydrationReminders[0]);
    const [videoFilter, setVideoFilter] = useState('all');

    const nextMessage = () => {
        setCurrentMessage(pamperMessages[Math.floor(Math.random() * pamperMessages.length)]);
    };

    const nextHydration = () => {
        setCurrentHydration(hydrationReminders[Math.floor(Math.random() * hydrationReminders.length)]);
    };

    const filteredVideos = videoFilter === 'all'
        ? pamperVideos
        : pamperVideos.filter(v => v.category === videoFilter);

    const tabs = [
        { id: 'comfort', label: 'Comfort', emoji: '💕' },
        { id: 'videos', label: 'Videos', emoji: '🎬' },
        { id: 'selfcare', label: 'Self-Care', emoji: '🧖' },
        { id: 'hydration', label: 'Hydration', emoji: '💧' },
        { id: 'exercise', label: 'Exercise', emoji: '🧘' },
        { id: 'breathe', label: 'Breathe', emoji: '🌬️' },
    ];

    return (
        <div className="page-container">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="section-title text-center mb-2">Pamper Mode</h1>
                <p className="text-center text-gray-400 mb-4">You deserve extra love today 🌸</p>
                <div className="flex justify-center mb-6">
                    <Mascot message="I'm here for you, bestie! 💕" size="md" />
                </div>
            </motion.div>

            {/* Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 mb-6 scrollbar-hide">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center gap-1.5 px-4 py-2.5 rounded-2xl text-sm font-semibold whitespace-nowrap transition-all ${activeTab === tab.id
                            ? 'bg-gradient-to-r from-pink-400 to-lavender-400 text-white shadow-lg'
                            : 'bg-white/70 text-gray-500 hover:bg-pink-50 border border-pink-100'
                            }`}
                    >
                        <span>{tab.emoji}</span> {tab.label}
                    </button>
                ))}
            </div>

            {/* Tab Content */}
            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.3 }}
                >
                    {activeTab === 'comfort' && (
                        <div className="card text-center">
                            <motion.div
                                key={currentMessage}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                            >
                                <span className="text-5xl block mb-4">🤗</span>
                                <p className="text-xl font-semibold text-gray-700 leading-relaxed mb-6">{currentMessage}</p>
                            </motion.div>
                            <button onClick={nextMessage} className="btn-primary">
                                More Love 💕
                            </button>
                        </div>
                    )}

                    {activeTab === 'videos' && (
                        <div>
                            {/* Video Category Filter */}
                            <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide">
                                {videoCategories.map(cat => (
                                    <motion.button
                                        key={cat.id}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setVideoFilter(cat.id)}
                                        className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${videoFilter === cat.id
                                            ? 'bg-gradient-to-r from-purple-400 to-pink-400 text-white shadow-md'
                                            : 'bg-white/80 text-gray-500 border border-purple-100 hover:bg-purple-50'
                                            }`}
                                    >
                                        <span>{cat.emoji}</span> {cat.label}
                                    </motion.button>
                                ))}
                            </div>

                            {/* Video Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <AnimatePresence>
                                    {filteredVideos.map((video, i) => (
                                        <VideoCard key={video.id} video={video} index={i} />
                                    ))}
                                </AnimatePresence>
                            </div>

                            {filteredVideos.length === 0 && (
                                <div className="card text-center py-8">
                                    <span className="text-4xl block mb-3">🎬</span>
                                    <p className="text-gray-400">No videos in this category yet!</p>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'selfcare' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {selfCareTips.map((tip, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.05 * i }}
                                    className="card-hover flex items-start gap-3"
                                >
                                    <span className="text-xl mt-0.5">🌷</span>
                                    <p className="text-gray-600 text-sm">{tip}</p>
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'hydration' && (
                        <div className="card text-center">
                            <motion.div
                                key={currentHydration}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                            >
                                <span className="text-6xl block mb-4">💧</span>
                                <p className="text-xl font-semibold text-blue-500 mb-6">{currentHydration}</p>
                            </motion.div>
                            <div className="flex justify-center gap-3">
                                <button onClick={nextHydration} className="btn-primary">
                                    Remind Me Again 💧
                                </button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'exercise' && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {gentleExercises.map((ex, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * i }}
                                    className="card-hover"
                                >
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="text-3xl">{ex.emoji}</span>
                                        <div>
                                            <h4 className="font-semibold text-gray-700">{ex.name}</h4>
                                            <span className="text-xs text-pink-400">{ex.duration}</span>
                                        </div>
                                    </div>
                                    <p className="text-sm text-gray-500">{ex.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    )}

                    {activeTab === 'breathe' && (
                        <div className="card">
                            <BreathingCircle />
                        </div>
                    )}
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
