import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ============ Web Audio API Sound Effects ============
let audioCtx = null;
function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
}

// Punch hit sound — short percussive thud
function playPunchSound(intensity = 'light') {
    try {
        const ctx = getAudioCtx();
        const t = ctx.currentTime;

        // Main hit oscillator
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        const freqMap = { light: 200, medium: 150, heavy: 100 };
        const volMap = { light: 0.3, medium: 0.5, heavy: 0.7 };

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freqMap[intensity] || 200, t);
        osc.frequency.exponentialRampToValueAtTime(60, t + 0.15);
        gain.gain.setValueAtTime(volMap[intensity] || 0.3, t);
        gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
        osc.start(t);
        osc.stop(t + 0.2);

        // Noise burst for impact texture
        const bufferSize = ctx.sampleRate * 0.08;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * 0.4;
        const noise = ctx.createBufferSource();
        const noiseGain = ctx.createGain();
        noise.buffer = noiseBuffer;
        noise.connect(noiseGain);
        noiseGain.connect(ctx.destination);
        noiseGain.gain.setValueAtTime(volMap[intensity] * 0.5, t);
        noiseGain.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
        noise.start(t);
        noise.stop(t + 0.1);
    } catch (e) { /* audio not supported */ }
}

// Cartoon "ouch" reaction sound — descending wobble
function playReactionSound(intensity = 'light') {
    try {
        const ctx = getAudioCtx();
        const t = ctx.currentTime;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        if (intensity === 'heavy') {
            // Defeated / dizzy spiral sound
            osc.type = 'sine';
            osc.frequency.setValueAtTime(600, t + 0.1);
            osc.frequency.exponentialRampToValueAtTime(200, t + 0.4);
            osc.frequency.exponentialRampToValueAtTime(80, t + 0.7);
            gain.gain.setValueAtTime(0.25, t + 0.1);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.8);
            osc.start(t + 0.1);
            osc.stop(t + 0.8);
        } else if (intensity === 'medium') {
            // Wobbly "ow" sound
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(500, t + 0.08);
            osc.frequency.setValueAtTime(400, t + 0.15);
            osc.frequency.setValueAtTime(500, t + 0.22);
            osc.frequency.setValueAtTime(350, t + 0.3);
            gain.gain.setValueAtTime(0.2, t + 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
            osc.start(t + 0.08);
            osc.stop(t + 0.45);
        } else {
            // Light "boing" reaction
            osc.type = 'sine';
            osc.frequency.setValueAtTime(800, t + 0.06);
            osc.frequency.exponentialRampToValueAtTime(400, t + 0.2);
            gain.gain.setValueAtTime(0.15, t + 0.06);
            gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);
            osc.start(t + 0.06);
            osc.stop(t + 0.3);
        }
    } catch (e) { /* audio not supported */ }
}

// K.O. / victory fanfare (after 20+ punches)
function playKOSound() {
    try {
        const ctx = getAudioCtx();
        const t = ctx.currentTime;
        const notes = [523, 659, 784, 1047]; // C5, E5, G5, C6
        notes.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.type = 'square';
            osc.frequency.setValueAtTime(freq, t + i * 0.12);
            gain.gain.setValueAtTime(0.15, t + i * 0.12);
            gain.gain.exponentialRampToValueAtTime(0.001, t + i * 0.12 + 0.2);
            osc.start(t + i * 0.12);
            osc.stop(t + i * 0.12 + 0.2);
        });
    } catch (e) { /* audio not supported */ }
}

// ============ Famous Hindi Dialogue Sounds ============
const funnyDialogues = {
    light: [
        "Arey Baba!",
        "Oho! Dard hua!",
        "Arey yaar!",
        "Oye hoye!",
        "Uff! Laggi!",
        "Hai Rabba!",
        "Arey arey arey!",
        "Kya kar rahe ho!",
        "Haye! Maar dala!",
        "Oye! Kya hai ye!",
    ],
    medium: [
        "Bachao! Bachao!",
        "Oye Amma!",
        "Leave me! Chhodo mujhe!",
        "Mummy! Help!",
        "Arey Baba re Baba!",
        "Hai hai! Bohot dard!",
        "Ruko! Time out yaar!",
        "Help karo koi!",
        "Ye kya ho raha hai!",
        "Oye! Bahut hua!",
        "Maaf karo! Sorry baba!",
        "Taubah taubah!",
    ],
    heavy: [
        "Bachao! Koi Bachao!",
        "Amma! Bachao! Maar diya!",
        "Chhod do mujhe please!",
        "Main haar gaya! Bas karo!",
        "Oye Amma! Maar daala re!",
        "Ya Allah! Bachao!",
        "Abba! Help me!",
        "Nahi nahi! Aur nahi!",
        "Main mar jaunga! Ruko!",
        "Baap re Baap! Bohot hua!",
        "Police! Police bulao!",
        "Koi toh rokho isko!",
    ],
};

// Play a random famous Hindi dialogue using SpeechSynthesis
function playDialogueSound(level = 'light') {
    try {
        if (!('speechSynthesis' in window)) return;

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const dialogues = funnyDialogues[level] || funnyDialogues.light;
        const text = dialogues[Math.floor(Math.random() * dialogues.length)];

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'hi-IN';
        utterance.rate = level === 'heavy' ? 1.4 : level === 'medium' ? 1.2 : 1.0;
        utterance.pitch = level === 'heavy' ? 1.8 : level === 'medium' ? 1.5 : 1.2;
        utterance.volume = 1;

        // Try to use a Hindi voice if available
        const voices = window.speechSynthesis.getVoices();
        const hindiVoice = voices.find(v => v.lang.startsWith('hi')) || voices.find(v => v.lang.startsWith('en'));
        if (hindiVoice) utterance.voice = hindiVoice;

        window.speechSynthesis.speak(utterance);

        return text; // Return the dialogue text to show in speech bubble
    } catch (e) { /* speech not supported */ }
    return null;
}

// Reaction messages at different punch levels
const reactions = {
    light: [
        { text: "Arey Baba! 😵", emoji: "😵" },
        { text: "Oho! Dard hua! 🤭", emoji: "🤭" },
        { text: "Oye hoye! Kya hai ye! 💪", emoji: "😏" },
        { text: "Arre yaar! Laggi! 😤", emoji: "😤" },
        { text: "Hai Rabba! 😅", emoji: "😅" },
        { text: "Arey arey arey! 😲", emoji: "😲" },
        { text: "Uff! Ye kya tha! 🫣", emoji: "🫣" },
    ],
    medium: [
        { text: "Bachao! Bachao! 😵‍💫", emoji: "😵‍💫" },
        { text: "Oye Amma! Help! ⭐", emoji: "🌟" },
        { text: "Leave me! Chhodo! 🙏", emoji: "🥴" },
        { text: "Mummy! Bohot dard! 😭", emoji: "😭" },
        { text: "Ruko ruko! Time out! ⏰", emoji: "🫠" },
        { text: "Help karo koi! 😰", emoji: "😰" },
        { text: "Taubah taubah! 🥺", emoji: "🥺" },
        { text: "Maaf karo! Sorry! 😫", emoji: "😫" },
    ],
    heavy: [
        { text: "Bachao! Koi Bachao! 👀", emoji: "😵" },
        { text: "Amma! Maar daala re! 🏆", emoji: "💀" },
        { text: "Main haar gaya! Bas! 🏳️", emoji: "🥊" },
        { text: "Ya Allah! Bachao! 💖", emoji: "💝" },
        { text: "Chhod do please! 😇", emoji: "😇" },
        { text: "Baap re! Bohot hua! 😵", emoji: "😵" },
        { text: "Police bulao! 🚨", emoji: "🚨" },
        { text: "Koi toh rokho isko! 🆘", emoji: "🆘" },
    ],
};

// Supportive messages after lots of punching
const supportMessages = [
    "Hey, you okay? I'm here for you 💕",
    "Periods are tough, you're tougher! 💪",
    "Take a deep breath, you got this 🌸",
    "You're doing amazing, queen! 👑",
    "Sab theek ho jayega! 🤗",
];

// Particle burst component
function PunchParticles({ show }) {
    if (!show) return null;
    const particles = Array.from({ length: 8 }, (_, i) => ({
        id: i,
        angle: (i * 45) * (Math.PI / 180),
        emoji: ['💥', '⭐', '✨', '💫', '🌟', '⚡', '💢', '🔥'][i],
    }));

    return (
        <AnimatePresence>
            {particles.map((p) => (
                <motion.span
                    key={p.id}
                    className="absolute text-lg md:text-xl pointer-events-none select-none"
                    style={{ left: '50%', top: '50%' }}
                    initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
                    animate={{
                        opacity: 0,
                        x: Math.cos(p.angle) * 80,
                        y: Math.sin(p.angle) * 80,
                        scale: 0.3,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                >
                    {p.emoji}
                </motion.span>
            ))}
        </AnimatePresence>
    );
}

// SVG Cartoon Face
function CartoonFace({ state, punchCount }) {
    const isHurt = state === 'hurt';
    const isDizzy = punchCount > 10;
    const isDefeated = punchCount > 20;

    // Eye styles based on state
    const getEyes = () => {
        if (isDefeated) {
            return (
                <>
                    {/* X eyes */}
                    <g transform="translate(62, 65)">
                        <line x1="-6" y1="-6" x2="6" y2="6" stroke="#e74c3c" strokeWidth="3" strokeLinecap="round" />
                        <line x1="6" y1="-6" x2="-6" y2="6" stroke="#e74c3c" strokeWidth="3" strokeLinecap="round" />
                    </g>
                    <g transform="translate(98, 65)">
                        <line x1="-6" y1="-6" x2="6" y2="6" stroke="#e74c3c" strokeWidth="3" strokeLinecap="round" />
                        <line x1="6" y1="-6" x2="-6" y2="6" stroke="#e74c3c" strokeWidth="3" strokeLinecap="round" />
                    </g>
                </>
            );
        }
        if (isDizzy && isHurt) {
            return (
                <>
                    {/* Spiral/dizzy eyes */}
                    <motion.circle cx="62" cy="65" r="8" fill="none" stroke="#9b59b6" strokeWidth="2.5"
                        animate={{ rotate: 360 }} transition={{ duration: 0.5, repeat: 2 }} />
                    <motion.circle cx="98" cy="65" r="8" fill="none" stroke="#9b59b6" strokeWidth="2.5"
                        animate={{ rotate: -360 }} transition={{ duration: 0.5, repeat: 2 }} />
                    <circle cx="62" cy="65" r="3" fill="#9b59b6" />
                    <circle cx="98" cy="65" r="3" fill="#9b59b6" />
                </>
            );
        }
        if (isHurt) {
            return (
                <>
                    {/* Squeezed shut eyes */}
                    <motion.path d="M55,65 Q62,60 69,65" fill="none" stroke="#e67e22" strokeWidth="3" strokeLinecap="round"
                        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.15 }} />
                    <motion.path d="M91,65 Q98,60 105,65" fill="none" stroke="#e67e22" strokeWidth="3" strokeLinecap="round"
                        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.15 }} />
                </>
            );
        }
        // Happy eyes
        return (
            <>
                <circle cx="62" cy="65" r="6" fill="#2c3e50">
                    <animate attributeName="r" values="6;5;6" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle cx="62" cy="63" r="2" fill="white" />
                <circle cx="98" cy="65" r="6" fill="#2c3e50">
                    <animate attributeName="r" values="6;5;6" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle cx="98" cy="63" r="2" fill="white" />
            </>
        );
    };

    // Mouth based on state
    const getMouth = () => {
        if (isDefeated) {
            return <path d="M65,92 Q80,82 95,92" fill="none" stroke="#e74c3c" strokeWidth="3" strokeLinecap="round" />;
        }
        if (isHurt) {
            return (
                <motion.ellipse cx="80" cy="90" rx="8" ry="10" fill="#e74c3c"
                    animate={{ ry: [10, 6, 10], rx: [8, 10, 8] }}
                    transition={{ duration: 0.3, repeat: 1 }}
                />
            );
        }
        // Happy smile
        return (
            <path d="M65,85 Q80,100 95,85" fill="none" stroke="#e74c3c" strokeWidth="3" strokeLinecap="round">
                <animate attributeName="d" values="M65,85 Q80,100 95,85;M65,87 Q80,98 95,87;M65,85 Q80,100 95,85" dur="4s" repeatCount="indefinite" />
            </path>
        );
    };

    return (
        <svg viewBox="0 0 160 160" className="w-full h-full" style={{ maxWidth: '160px', maxHeight: '160px' }}>
            {/* Body */}
            <motion.ellipse cx="80" cy="140" rx="30" ry="16" fill="#FFB6C1"
                animate={isHurt ? { rx: [30, 35, 28, 30], ry: [16, 12, 18, 16] } : {}}
                transition={{ duration: 0.4 }}
            />

            {/* Head */}
            <motion.circle cx="80" cy="75" r="48" fill="#FFDAB9"
                stroke="#FFB6C1" strokeWidth="3"
                animate={isHurt ? {
                    cx: [80, 85, 75, 82, 78, 80],
                    cy: [75, 72, 78, 74, 76, 75],
                    r: [48, 44, 50, 46, 48]
                } : {}}
                transition={{ duration: 0.5 }}
            />

            {/* Blush cheeks */}
            <circle cx="50" cy="82" r="8" fill="#FF9999" opacity={isHurt ? "0.8" : "0.4"}>
                <animate attributeName="opacity" values={isHurt ? "0.8;1;0.8" : "0.3;0.5;0.3"} dur="2s" repeatCount="indefinite" />
            </circle>
            <circle cx="110" cy="82" r="8" fill="#FF9999" opacity={isHurt ? "0.8" : "0.4"}>
                <animate attributeName="opacity" values={isHurt ? "0.8;1;0.8" : "0.3;0.5;0.3"} dur="2s" repeatCount="indefinite" />
            </circle>

            {/* Eyebrows */}
            {!isDefeated && (
                <>
                    <motion.path
                        d={isHurt ? "M52,52 Q62,48 72,54" : "M52,54 Q62,50 72,54"}
                        fill="none" stroke="#8B7355" strokeWidth="2.5" strokeLinecap="round"
                        animate={isHurt ? { d: ["M52,52 Q62,48 72,54", "M52,50 Q62,44 72,52"] } : {}}
                        transition={{ duration: 0.3 }}
                    />
                    <motion.path
                        d={isHurt ? "M88,54 Q98,48 108,52" : "M88,54 Q98,50 108,54"}
                        fill="none" stroke="#8B7355" strokeWidth="2.5" strokeLinecap="round"
                        animate={isHurt ? { d: ["M88,54 Q98,48 108,52", "M88,52 Q98,44 108,50"] } : {}}
                        transition={{ duration: 0.3 }}
                    />
                </>
            )}

            {/* Eyes */}
            {getEyes()}

            {/* Mouth */}
            {getMouth()}

            {/* Dizzy stars floating around head */}
            {isDizzy && isHurt && (
                <>
                    <motion.text x="35" y="35" fontSize="14" animate={{ rotate: 360 }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                        style={{ transformOrigin: '80px 75px' }}>⭐</motion.text>
                    <motion.text x="115" y="40" fontSize="12" animate={{ rotate: -360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        style={{ transformOrigin: '80px 75px' }}>💫</motion.text>
                    <motion.text x="75" y="20" fontSize="13" animate={{ rotate: 360 }}
                        transition={{ duration: 1.8, repeat: Infinity, ease: 'linear', delay: 0.5 }}
                        style={{ transformOrigin: '80px 75px' }}>✨</motion.text>
                </>
            )}

            {/* Band-aid after many punches */}
            {punchCount > 15 && (
                <g transform="translate(100, 45) rotate(25)">
                    <rect x="-12" y="-5" width="24" height="10" rx="3" fill="#F5DEB3" stroke="#DEB887" strokeWidth="1" />
                    <circle cx="0" cy="0" r="2" fill="#DEB887" />
                </g>
            )}

            {/* Bump / lump after lots of punches */}
            {punchCount > 20 && (
                <circle cx="70" cy="30" r="8" fill="#FFDAB9" stroke="#FFB6C1" strokeWidth="2">
                    <animate attributeName="r" values="8;9;8" dur="1s" repeatCount="indefinite" />
                </circle>
            )}
        </svg>
    );
}

export default function PunchBuddy() {
    const [punchCount, setPunchCount] = useState(0);
    const [state, setState] = useState('idle'); // idle, hurt
    const [currentReaction, setCurrentReaction] = useState(null);
    const [showParticles, setShowParticles] = useState(false);
    const [showSupport, setShowSupport] = useState(false);
    const timeoutRef = useRef(null);

    const getReactionLevel = useCallback((count) => {
        if (count > 15) return 'heavy';
        if (count > 7) return 'medium';
        return 'light';
    }, []);

    const handlePunch = useCallback(() => {
        const newCount = punchCount + 1;
        setPunchCount(newCount);
        setState('hurt');
        setShowParticles(true);

        // Pick random reaction
        const level = getReactionLevel(newCount);
        const levelReactions = reactions[level];
        const reaction = levelReactions[Math.floor(Math.random() * levelReactions.length)];
        setCurrentReaction(reaction);

        // 🔊 Play sounds!
        playPunchSound(level);
        playReactionSound(level);
        playDialogueSound(level);
        if (newCount === 21) playKOSound();

        // Show support message after every 10 punches
        if (newCount % 10 === 0) {
            setTimeout(() => {
                setShowSupport(true);
                setTimeout(() => setShowSupport(false), 3000);
            }, 800);
        }

        // Clear previous timeout  
        if (timeoutRef.current) clearTimeout(timeoutRef.current);

        // Reset after delay
        timeoutRef.current = setTimeout(() => {
            setState('idle');
            setShowParticles(false);
            setCurrentReaction(null);
        }, 1200);
    }, [punchCount, getReactionLevel]);

    const resetBuddy = () => {
        setPunchCount(0);
        setState('idle');
        setCurrentReaction(null);
        setShowParticles(false);
        setShowSupport(false);
    };

    return (
        <div className="flex flex-col items-center select-none">
            {/* Punch counter */}
            <div className="flex items-center gap-2 mb-3">
                <motion.div
                    className="bg-gradient-to-r from-pink-100 to-purple-100 px-4 py-1.5 rounded-full text-sm font-bold text-pink-600 border border-pink-200 shadow-sm"
                    animate={punchCount > 0 ? { scale: [1, 1.15, 1] } : {}}
                    transition={{ duration: 0.3 }}
                >
                    👊 {punchCount} {punchCount === 1 ? 'punch' : 'punches'}
                </motion.div>
                {punchCount > 5 && (
                    <motion.button
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        onClick={resetBuddy}
                        className="text-xs text-gray-400 hover:text-pink-500 bg-white/60 px-2 py-1 rounded-full border border-gray-200 transition-colors"
                    >
                        Reset 🔄
                    </motion.button>
                )}
            </div>

            {/* Character area */}
            <div className="relative">
                {/* Speech bubble */}
                <AnimatePresence>
                    {currentReaction && (
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.7 }}
                            animate={{ opacity: 1, y: -10, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.5 }}
                            className="absolute -top-16 left-1/2 -translate-x-1/2 bg-white rounded-2xl px-4 py-2 shadow-lg border-2 border-pink-200 whitespace-nowrap z-10"
                        >
                            <p className="text-sm font-semibold text-gray-700">{currentReaction.text}</p>
                            {/* Speech bubble tail */}
                            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-b-2 border-r-2 border-pink-200 rotate-45" />
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Particles */}
                <PunchParticles show={showParticles} />

                {/* The cartoon character - tap target */}
                <motion.div
                    className="cursor-pointer w-40 h-40 md:w-48 md:h-48 flex items-center justify-center"
                    whileTap={{ scale: 0.85 }}
                    animate={state === 'idle' ? { y: [0, -6, 0] } : {
                        rotate: [0, -8, 8, -5, 5, -2, 0],
                        x: [0, -5, 5, -3, 3, 0],
                    }}
                    transition={state === 'idle' ? {
                        duration: 2.5, repeat: Infinity, ease: 'easeInOut'
                    } : {
                        duration: 0.5
                    }}
                    onClick={handlePunch}
                    role="button"
                    aria-label="Punch the cartoon character"
                    tabIndex={0}
                >
                    <CartoonFace state={state} punchCount={punchCount} />
                </motion.div>
            </div>

            {/* Idle instruction */}
            {state === 'idle' && punchCount === 0 && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-sm text-gray-400 mt-2 text-center"
                >
                    Tap me when you're angry! 👊
                </motion.p>
            )}

            {/* Motivational tip after lots of punching */}
            {state === 'idle' && punchCount > 0 && punchCount < 10 && (
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: [0, 1] }}
                    className="text-xs text-gray-400 mt-2"
                >
                    Keep going if you need to! 🥊
                </motion.p>
            )}

            {/* Support message */}
            <AnimatePresence>
                {showSupport && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="mt-3 bg-gradient-to-r from-pink-100 to-purple-100 px-5 py-3 rounded-2xl border border-pink-200 text-center shadow-md"
                    >
                        <p className="text-sm font-medium text-pink-700">
                            {supportMessages[Math.floor(Math.random() * supportMessages.length)]}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Defeated state */}
            {punchCount > 20 && state === 'idle' && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-3 text-center"
                >
                    <p className="text-sm text-pink-500 font-medium">
                        You won! 🏆 Feel better now?
                    </p>
                    <button
                        onClick={resetBuddy}
                        className="mt-1 text-xs text-pink-400 hover:text-pink-600 underline transition-colors"
                    >
                        Revive buddy for another round? 💕
                    </button>
                </motion.div>
            )}
        </div>
    );
}
