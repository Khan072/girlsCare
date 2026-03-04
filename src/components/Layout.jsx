import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import FloatingHearts from './FloatingHearts';

const navItems = [
    { path: '/', label: 'Home', emoji: '🏠' },
    { path: '/mood', label: 'Mood', emoji: '😊' },
    { path: '/period', label: 'Period', emoji: '📅' },
    { path: '/pamper', label: 'Pamper', emoji: '🧖' },
    { path: '/safety', label: 'Safety', emoji: '🆘' },
    { path: '/outfits', label: 'Outfits', emoji: '👗' },
    { path: '/quotes', label: 'Quotes', emoji: '💬' },
    { path: '/friend', label: 'Friend', emoji: '🐱' },
];

const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 },
};

const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.4,
};

export default function Layout() {
    const location = useLocation();

    return (
        <div className="min-h-screen font-outfit relative">
            <FloatingHearts />

            {/* Desktop Sidebar */}
            <aside className="hidden md:flex fixed left-0 top-0 h-full w-20 lg:w-56 bg-white/60 backdrop-blur-xl border-r border-pink-100 flex-col items-center py-6 z-40 shadow-lg shadow-pink-50/50">
                <div className="mb-8">
                    <h1 className="hidden lg:block text-xl font-bold bg-gradient-to-r from-pink-500 to-lavender-500 bg-clip-text text-transparent">
                        GirlCode
                    </h1>
                    <span className="lg:hidden text-2xl">💝</span>
                </div>
                <nav className="flex flex-col gap-1 w-full px-2">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-all duration-300 group ${isActive
                                    ? 'bg-gradient-to-r from-pink-100 to-lavender-100 shadow-md text-pink-600 font-semibold'
                                    : 'hover:bg-pink-50 text-gray-500 hover:text-pink-500'
                                }`
                            }
                        >
                            <span className="text-xl group-hover:scale-110 transition-transform">{item.emoji}</span>
                            <span className="hidden lg:block text-sm">{item.label}</span>
                        </NavLink>
                    ))}
                </nav>
            </aside>

            {/* Main Content */}
            <main className="md:ml-20 lg:ml-56 relative z-10">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial="initial"
                        animate="in"
                        exit="out"
                        variants={pageVariants}
                        transition={pageTransition}
                    >
                        <Outlet />
                    </motion.div>
                </AnimatePresence>
            </main>

            {/* Mobile Bottom Nav */}
            <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-xl border-t border-pink-100 z-50 shadow-lg">
                <div className="flex justify-around items-center py-2 px-1">
                    {navItems.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                `flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl transition-all ${isActive
                                    ? 'text-pink-500 scale-110'
                                    : 'text-gray-400 hover:text-pink-400'
                                }`
                            }
                        >
                            <span className="text-lg">{item.emoji}</span>
                            <span className="text-[10px] font-medium">{item.label}</span>
                        </NavLink>
                    ))}
                </div>
            </nav>
        </div>
    );
}
