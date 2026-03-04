import { motion } from 'framer-motion';

const expressions = ['😺', '😸', '😻', '🐱', '😽'];

export default function Mascot({ message, size = 'md' }) {
    const sizeClasses = {
        sm: 'text-4xl',
        md: 'text-6xl',
        lg: 'text-8xl',
    };

    const randomExpression = expressions[Math.floor(Math.random() * expressions.length)];

    return (
        <div className="flex flex-col items-center gap-2">
            <motion.div
                className={`${sizeClasses[size]} select-none cursor-pointer`}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                whileHover={{ scale: 1.2, rotate: [0, -10, 10, 0] }}
                whileTap={{ scale: 0.9 }}
            >
                {randomExpression}
            </motion.div>
            {message && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-2xl shadow-md border border-pink-100 text-sm md:text-base text-center max-w-xs"
                >
                    <span className="text-pink-600 font-medium">{message}</span>
                </motion.div>
            )}
        </div>
    );
}
