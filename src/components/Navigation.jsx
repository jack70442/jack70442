
import React, { useState } from 'react';
import { Map, Users, Calendar, Wind, Menu, X, Sparkles, UserCheck, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { colors } from '../data';

const Navigation = ({ activeTab, setActiveTab, isMember, toggleMember }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { id: 'home', label: '首頁', icon: Wind },
        { id: 'map', label: '尋找空間', icon: Map },
        { id: 'teachers', label: '流動師資', icon: Users },
        { id: 'booking', label: '預約服務', icon: Calendar },
    ];

    return (
        <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-20 items-center">
                    <div className="flex items-center cursor-pointer" onClick={() => setActiveTab('home')}>
                        <motion.div
                            whileHover={{ rotate: 180 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Sparkles className={`h-8 w-8 text-${colors.primary} mr-2 opacity-80`} />
                        </motion.div>
                        <div className="flex flex-col">
                            <span className={`font-serif font-bold text-xl md:text-2xl text-${colors.textDark} tracking-wider`}>
                                Taipei BMS Map
                            </span>
                            <span className="text-[10px] md:text-xs text-stone-400 tracking-widest uppercase">全台身心靈地圖</span>
                        </div>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden md:flex space-x-8 items-center">
                        {navItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => setActiveTab(item.id)}
                                className={`relative flex items-center text-sm font-medium transition-all duration-300 hover:text-${colors.primary} ${activeTab === item.id
                                        ? `text-${colors.primary}`
                                        : `text-${colors.textLight}`
                                    }`}
                            >
                                <item.icon className="h-4 w-4 mr-2 opacity-70" />
                                {item.label}
                                {activeTab === item.id && (
                                    <motion.div
                                        layoutId="underline"
                                        className={`absolute -bottom-1 left-0 right-0 h-0.5 bg-${colors.primary}`}
                                    />
                                )}
                            </button>
                        ))}

                        {/* Portaly Link Button */}
                        <motion.a
                            href="https://portaly.cc/TaiperBMSmap"
                            target="_blank"
                            rel="noopener noreferrer"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`flex items-center px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border border-stone-200 text-stone-600 hover:text-${colors.primary} hover:border-${colors.primary} hover:bg-${colors.primaryLight}`}
                        >
                            <ExternalLink className="h-4 w-4 mr-2" />
                            Portaly 完整名單
                        </motion.a>

                        <motion.button
                            onClick={toggleMember}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className={`flex items-center px-6 py-2.5 rounded-full text-sm font-bold transition-all duration-300 shadow-sm ${isMember
                                    ? `bg-gradient-to-r from-${colors.secondary} to-orange-400 text-white hover:shadow-md`
                                    : `bg-${colors.bgLight} text-${colors.textLight} hover:bg-stone-100`
                                }`}
                        >
                            <UserCheck className="h-4 w-4 mr-2" />
                            {isMember ? '已登入：VIP' : '訪客模式'}
                        </motion.button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className={`text-${colors.textLight} hover:text-${colors.textDark} focus:outline-none`}
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-stone-100 overflow-hidden"
                    >
                        <div className="px-4 pt-4 pb-6 space-y-2">
                            {navItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => {
                                        setActiveTab(item.id);
                                        setIsMenuOpen(false);
                                    }}
                                    className={`flex items-center w-full px-4 py-3 rounded-xl text-base font-medium transition-colors ${activeTab === item.id
                                            ? `text-${colors.primary} bg-${colors.primaryLight}`
                                            : `text-${colors.textLight} hover:bg-${colors.bgLight}`
                                        }`}
                                >
                                    <item.icon className="h-5 w-5 mr-4 opacity-70" />
                                    {item.label}
                                </button>
                            ))}

                            <a
                                href="https://portaly.cc/TaiperBMSmap"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`flex items-center w-full px-4 py-3 rounded-xl text-base font-medium transition-colors text-stone-600 hover:bg-stone-50`}
                            >
                                <ExternalLink className="h-5 w-5 mr-4 opacity-70" />
                                前往 Portaly 完整名單
                            </a>

                            <button
                                onClick={() => {
                                    toggleMember();
                                    setIsMenuOpen(false);
                                }}
                                className={`flex items-center w-full px-4 py-3 rounded-xl text-base font-medium transition-colors mt-4 ${isMember
                                        ? `text-orange-700 bg-orange-50`
                                        : `text-${colors.textLight} bg-${colors.bgLight}`
                                    }`}
                            >
                                <UserCheck className="h-5 w-5 mr-4 opacity-70" />
                                {isMember ? 'VIP 狀態：已啟用' : '切換為 VIP 視角'}
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navigation;
