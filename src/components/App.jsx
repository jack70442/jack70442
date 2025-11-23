
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from './Navigation';
import Hero from './Hero';
import SpacesMap from './SpacesMap';
import TeachersFlow from './TeachersFlow';
import PricingAndBooking from './PricingAndBooking';
import Footer from './Footer';
import Safelist from './Safelist';
import { colors } from '../data';

const App = () => {
    const [activeTab, setActiveTab] = useState('home');
    const [isMember, setIsMember] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [activeTab]);

    return (
        <div className={`min-h-screen bg-${colors.bgLight} text-${colors.textDark}`}>
            <Safelist />
            <Navigation
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                isMember={isMember}
                toggleMember={() => setIsMember(!isMember)}
            />

            <main>
                <AnimatePresence mode="wait">
                    {activeTab === 'home' && (
                        <motion.div
                            key="home"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5 }}
                        >
                            <Hero setActiveTab={setActiveTab} />
                            <SpacesMap setActiveTab={setActiveTab} />
                            <TeachersFlow />
                        </motion.div>
                    )}

                    {activeTab === 'map' && (
                        <motion.div
                            key="map"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.5 }}
                        >
                            <SpacesMap setActiveTab={setActiveTab} />
                        </motion.div>
                    )}

                    {activeTab === 'booking' && (
                        <motion.div
                            key="booking"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.5 }}
                        >
                            <PricingAndBooking
                                isMember={isMember}
                                toggleMember={() => setIsMember(!isMember)}
                            />
                        </motion.div>
                    )}

                    {activeTab === 'teachers' && (
                        <motion.div
                            key="teachers"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.5 }}
                            className={`pt-8 min-h-screen bg-${colors.bgLight} relative overflow-hidden`}
                        >
                            <div className="absolute top-0 left-1/2 -ml-48 w-96 h-96 bg-teal-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
                            <TeachersFlow />
                            <div className="max-w-7xl mx-auto px-4 py-20 text-center relative z-10">
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setActiveTab('booking')}
                                    className={`bg-${colors.primary} text-white px-12 py-5 rounded-full text-xl font-bold shadow-lg hover:bg-${colors.primaryHover} hover:shadow-xl transition-all duration-300`}
                                >
                                    預約這些老師的課程
                                </motion.button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </main>

            <Footer />
        </div >
    );
};

export default App;
