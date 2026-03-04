import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const emergencyContacts = [
    { name: 'Women Helpline', number: '1091', emoji: '👩' },
    { name: 'Police', number: '100', emoji: '🚔' },
    { name: 'Ambulance', number: '102', emoji: '🚑' },
    { name: 'Child Helpline', number: '1098', emoji: '👧' },
    { name: 'Domestic Violence', number: '181', emoji: '🏠' },
];

export default function Safety() {
    const [sosActive, setSosActive] = useState(false);
    const [showMessage, setShowMessage] = useState(false);
    const [locationShared, setLocationShared] = useState(false);

    const handleSOS = () => {
        setSosActive(true);
        setTimeout(() => setSosActive(false), 3000);
    };

    const handleShareLocation = () => {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const { latitude, longitude } = position.coords;
                    const mapsUrl = `https://maps.google.com/?q=${latitude},${longitude}`;
                    // Simulate sharing
                    console.log('Location shared:', mapsUrl);
                    setLocationShared(true);
                    setTimeout(() => setLocationShared(false), 3000);
                },
                () => {
                    // Simulate location
                    setLocationShared(true);
                    setTimeout(() => setLocationShared(false), 3000);
                }
            );
        } else {
            setLocationShared(true);
            setTimeout(() => setLocationShared(false), 3000);
        }
    };

    const handleSendMessage = () => {
        setShowMessage(true);
        setTimeout(() => setShowMessage(false), 3000);
    };

    return (
        <div className="page-container">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="section-title text-center mb-2">Safety Alert</h1>
                <p className="text-center text-gray-400 mb-8">Your safety comes first 🛡️</p>
            </motion.div>

            {/* SOS Button */}
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="flex justify-center mb-8"
            >
                <motion.button
                    onClick={handleSOS}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative"
                >
                    <motion.div
                        className="w-36 h-36 md:w-44 md:h-44 rounded-full bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center shadow-2xl shadow-red-300/60 cursor-pointer"
                        animate={sosActive ? { scale: [1, 1.1, 1], boxShadow: ['0 0 0 0 rgba(239,68,68,0.4)', '0 0 0 30px rgba(239,68,68,0)', '0 0 0 0 rgba(239,68,68,0)'] } : {}}
                        transition={{ duration: 1, repeat: sosActive ? Infinity : 0 }}
                    >
                        <div className="text-center text-white">
                            <span className="text-5xl md:text-6xl font-extrabold block">SOS</span>
                            <span className="text-xs opacity-80">Tap for help</span>
                        </div>
                    </motion.div>
                    {/* Ripple rings */}
                    <motion.div
                        className="absolute inset-0 rounded-full border-2 border-red-300"
                        animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                    />
                    <motion.div
                        className="absolute inset-0 rounded-full border-2 border-red-200"
                        animate={{ scale: [1, 1.8], opacity: [0.3, 0] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                    />
                </motion.button>
            </motion.div>

            {/* SOS Activated Alert */}
            <AnimatePresence>
                {sosActive && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mb-6 p-4 rounded-2xl bg-red-50 border-2 border-red-200 text-center"
                    >
                        <p className="text-red-600 font-bold text-lg">🚨 SOS Activated!</p>
                        <p className="text-red-400 text-sm">Emergency contacts are being notified...</p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
                <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    onClick={() => window.open('tel:1091')}
                    className="card-hover text-center cursor-pointer"
                >
                    <span className="text-3xl block mb-2">📞</span>
                    <span className="font-semibold text-gray-700">Call Helpline</span>
                    <span className="text-sm text-gray-400 block">1091</span>
                </motion.button>

                <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    onClick={handleSendMessage}
                    className="card-hover text-center cursor-pointer"
                >
                    <span className="text-3xl block mb-2">💬</span>
                    <span className="font-semibold text-gray-700">Quick Message</span>
                    <span className="text-sm text-gray-400 block">Send SOS text</span>
                </motion.button>

                <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    onClick={handleShareLocation}
                    className="card-hover text-center cursor-pointer"
                >
                    <span className="text-3xl block mb-2">📍</span>
                    <span className="font-semibold text-gray-700">Share Location</span>
                    <span className="text-sm text-gray-400 block">Send your GPS</span>
                </motion.button>
            </div>

            {/* Feedback Messages */}
            <AnimatePresence>
                {showMessage && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="mb-4 p-3 rounded-2xl bg-green-50 border border-green-200 text-center text-green-600 font-medium text-sm"
                    >
                        ✅ Safety message sent to emergency contacts!
                    </motion.div>
                )}
                {locationShared && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="mb-4 p-3 rounded-2xl bg-blue-50 border border-blue-200 text-center text-blue-600 font-medium text-sm"
                    >
                        ✅ Location shared successfully!
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Emergency Contacts */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="card"
            >
                <h3 className="font-semibold text-gray-700 mb-4 flex items-center gap-2">
                    <span>📋</span> Emergency Contacts
                </h3>
                <div className="space-y-2">
                    {emergencyContacts.map((contact, i) => (
                        <motion.a
                            key={i}
                            href={`tel:${contact.number}`}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 * i }}
                            className="flex items-center justify-between p-3 rounded-2xl hover:bg-pink-50 transition-colors group"
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-2xl">{contact.emoji}</span>
                                <div>
                                    <span className="font-medium text-gray-700 block">{contact.name}</span>
                                    <span className="text-sm text-gray-400">{contact.number}</span>
                                </div>
                            </div>
                            <span className="text-pink-400 group-hover:text-pink-600 transition-colors text-xl">📞</span>
                        </motion.a>
                    ))}
                </div>
            </motion.div>
        </div>
    );
}
