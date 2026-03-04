import { motion } from 'framer-motion';

const hearts = ['💖', '💕', '💗', '💝', '🌸', '✨', '💜', '🦋'];

export default function FloatingHearts() {
    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
            {hearts.map((heart, i) => (
                <motion.span
                    key={i}
                    className="absolute text-lg md:text-2xl select-none"
                    style={{
                        left: `${10 + i * 12}%`,
                        bottom: '-30px',
                    }}
                    animate={{
                        y: [0, -600, -1200],
                        x: [0, Math.sin(i) * 30, Math.cos(i) * 20],
                        opacity: [0, 1, 0],
                        rotate: [0, 15, -15, 0],
                    }}
                    transition={{
                        duration: 8 + i * 2,
                        repeat: Infinity,
                        delay: i * 1.5,
                        ease: 'easeInOut',
                    }}
                >
                    {heart}
                </motion.span>
            ))}
        </div>
    );
}
