import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getAIResponse, getGreeting } from '../utils/aiBrain';

const mascotExpressions = ['😺', '😸', '😻', '🐱', '😽', '😹', '🙀', '😼', '🐈', '💖'];

export default function AIFriend() {
    const [messages, setMessages] = useState([
        { from: 'mascot', text: getGreeting(), emoji: '😻', time: new Date() },
    ]);
    const [inputText, setInputText] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const chatEndRef = useRef(null);
    const inputRef = useRef(null);

    const getRandomEmoji = () => mascotExpressions[Math.floor(Math.random() * mascotExpressions.length)];

    const scrollToBottom = () => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const sendMessage = (text) => {
        if (!text.trim() || isTyping) return;

        const userMessage = { from: 'user', text: text.trim(), time: new Date() };
        setMessages(prev => [...prev, userMessage]);
        setInputText('');
        setIsTyping(true);

        // Simulate AI thinking with variable delay
        const thinkTime = 1200 + Math.random() * 1500;
        setTimeout(() => {
            const response = getAIResponse(text);
            setMessages(prev => [...prev, {
                from: 'mascot',
                text: response,
                emoji: getRandomEmoji(),
                time: new Date(),
            }]);
            setIsTyping(false);
        }, thinkTime);
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        sendMessage(inputText);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage(inputText);
        }
    };

    const quickOptions = [
        { id: 'laugh', label: '😂 Hasao Mujhe', msg: 'Mujhe koi joke sunao yaar!' },
        { id: 'motivation', label: '💪 Motivation Do', msg: 'Mujhe motivation chahiye!' },
        { id: 'selfcare', label: '🧖 Self-Care Tips', msg: 'Beauty aur self-care tips batao' },
        { id: 'relax', label: '🧘 Relax Karo', msg: 'Main bohot stressed hoon, kya karun?' },
        { id: 'study', label: '📚 Padhai Help', msg: 'Study tips batao please!' },
        { id: 'period', label: '🌸 Period Care', msg: 'Periods mein kya karun? Cramps ho rahe hain' },
    ];

    // Simple markdown-like renderer for bold text and newlines
    const renderText = (text) => {
        const lines = text.split('\n');
        return lines.map((line, i) => {
            // Handle bold **text**
            const parts = line.split(/(\*\*[^*]+\*\*)/g);
            const rendered = parts.map((part, j) => {
                if (part.startsWith('**') && part.endsWith('**')) {
                    return <strong key={j} className="font-bold">{part.slice(2, -2)}</strong>;
                }
                // Handle blockquotes
                if (part.startsWith('> ')) {
                    return (
                        <span key={j} className="block border-l-3 border-pink-300 pl-3 py-1 my-1 bg-pink-50/50 rounded-r-lg italic text-gray-600">
                            {part.slice(2)}
                        </span>
                    );
                }
                return <span key={j}>{part}</span>;
            });
            return (
                <span key={i}>
                    {rendered}
                    {i < lines.length - 1 && <br />}
                </span>
            );
        });
    };

    const formatTime = (date) => {
        return new Date(date).toLocaleTimeString('hi-IN', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    return (
        <div className="page-container flex flex-col" style={{ height: 'calc(100vh - 80px)' }}>
            {/* Header */}
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-3 flex-shrink-0">
                <div className="flex items-center justify-center gap-2 mb-1">
                    <motion.span
                        className="text-3xl"
                        animate={{ rotate: [0, -10, 10, 0] }}
                        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
                    >
                        🤖
                    </motion.span>
                    <h1 className="section-title mb-0">AI Best Friend</h1>
                    <motion.span
                        className="text-3xl"
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                    >
                        💕
                    </motion.span>
                </div>
                <div className="flex items-center justify-center gap-2">
                    <span className="inline-block w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                    <p className="text-xs text-gray-400">ऑनलाइन • हिंदी में बात करो! 🇮🇳</p>
                </div>
            </motion.div>

            {/* Chat Container */}
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.15 }}
                className="card flex-1 overflow-hidden flex flex-col mb-3"
                style={{ minHeight: 0 }}
            >
                <div className="flex-1 overflow-y-auto px-1 py-2 space-y-3" style={{ scrollBehavior: 'smooth' }}>
                    <AnimatePresence>
                        {messages.map((msg, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 12, scale: 0.95 }}
                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                                className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'} gap-2`}
                            >
                                {msg.from === 'mascot' && (
                                    <motion.div
                                        className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-200 to-lavender-200 flex items-center justify-center flex-shrink-0 mt-1 shadow-sm"
                                        animate={{ rotate: [0, -5, 5, 0] }}
                                        transition={{ duration: 0.5, delay: 0.2 }}
                                    >
                                        <span className="text-lg">{msg.emoji || '😺'}</span>
                                    </motion.div>
                                )}
                                <div className={`max-w-[85%] ${msg.from === 'user' ? '' : ''}`}>
                                    <div
                                        className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.from === 'user'
                                            ? 'bg-gradient-to-r from-pink-400 to-lavender-400 text-white rounded-tr-md shadow-md shadow-pink-200/30'
                                            : 'bg-gradient-to-br from-white to-pink-50/50 text-gray-700 border border-pink-100/80 rounded-tl-md shadow-sm'
                                            }`}
                                    >
                                        {msg.from === 'mascot' ? renderText(msg.text) : msg.text}
                                    </div>
                                    <p className={`text-[10px] mt-1 ${msg.from === 'user' ? 'text-right' : 'text-left'} text-gray-300`}>
                                        {formatTime(msg.time)}
                                    </p>
                                </div>
                                {msg.from === 'user' && (
                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-lavender-300 to-pink-300 flex items-center justify-center flex-shrink-0 mt-1 shadow-sm">
                                        <span className="text-sm">👧</span>
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </AnimatePresence>

                    {/* Typing Indicator */}
                    {isTyping && (
                        <motion.div
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex items-center gap-2"
                        >
                            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-200 to-lavender-200 flex items-center justify-center shadow-sm">
                                <motion.span
                                    className="text-lg"
                                    animate={{ rotate: [0, 10, -10, 0] }}
                                    transition={{ duration: 0.8, repeat: Infinity }}
                                >
                                    😺
                                </motion.span>
                            </div>
                            <div className="bg-white border border-pink-100 px-4 py-3 rounded-2xl rounded-tl-md shadow-sm">
                                <div className="flex gap-1.5 items-center">
                                    <span className="text-xs text-gray-400 mr-1">सोच रही हूं</span>
                                    <motion.span
                                        className="w-2 h-2 bg-pink-300 rounded-full"
                                        animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 0.6, repeat: Infinity, delay: 0 }}
                                    />
                                    <motion.span
                                        className="w-2 h-2 bg-pink-400 rounded-full"
                                        animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.15 }}
                                    />
                                    <motion.span
                                        className="w-2 h-2 bg-pink-500 rounded-full"
                                        animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }}
                                        transition={{ duration: 0.6, repeat: Infinity, delay: 0.3 }}
                                    />
                                </div>
                            </div>
                        </motion.div>
                    )}
                    <div ref={chatEndRef} />
                </div>
            </motion.div>

            {/* Quick Action Buttons */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="flex gap-2 overflow-x-auto pb-2 mb-2 scrollbar-hide flex-shrink-0"
            >
                {quickOptions.map((option, i) => (
                    <motion.button
                        key={option.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.35 + i * 0.05 }}
                        whileHover={{ scale: 1.05, y: -1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => sendMessage(option.msg)}
                        disabled={isTyping}
                        className="bg-gradient-to-r from-pink-50 to-lavender-50 border border-pink-200 px-3 py-2 rounded-2xl text-xs font-semibold text-gray-600 whitespace-nowrap shadow-sm hover:shadow-md hover:border-pink-300 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                        {option.label}
                    </motion.button>
                ))}
            </motion.div>

            {/* Input Area */}
            <motion.form
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                onSubmit={handleSubmit}
                className="flex gap-2 flex-shrink-0"
            >
                <div className="flex-1 relative">
                    <input
                        ref={inputRef}
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="अपनी बात लिखो... (Hindi/English) ✍️"
                        disabled={isTyping}
                        className="w-full px-4 py-3.5 pr-12 rounded-2xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none bg-white/90 backdrop-blur-sm text-sm placeholder-gray-300 shadow-sm transition-all disabled:opacity-50 disabled:bg-gray-50"
                    />
                    <motion.span
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-lg"
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 3, repeat: Infinity, repeatDelay: 5 }}
                    >
                        💭
                    </motion.span>
                </div>
                <motion.button
                    type="submit"
                    disabled={!inputText.trim() || isTyping}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.9 }}
                    className="px-5 py-3.5 bg-gradient-to-r from-pink-400 to-lavender-400 text-white rounded-2xl font-semibold shadow-lg shadow-pink-200/50 hover:shadow-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none flex items-center gap-1.5"
                >
                    <span>भेजो</span>
                    <motion.span
                        animate={inputText.trim() ? { x: [0, 3, 0] } : {}}
                        transition={{ duration: 0.8, repeat: Infinity }}
                    >
                        ✈️
                    </motion.span>
                </motion.button>
            </motion.form>
        </div>
    );
}
