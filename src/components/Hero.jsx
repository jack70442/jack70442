
import React from 'react';
import { Globe, ExternalLink } from 'lucide-react';
import { motion } from 'framer-motion';
import { colors } from '../data';

const Hero = ({ setActiveTab }) => (
    <div className="relative bg-stone-50 overflow-hidden">
        {/* Background Pattern/Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-stone-50 to-orange-50 opacity-60 z-0"></div>
        <motion.div
            animate={{
                scale: [1, 1.1, 0.9, 1],
                translate: [0, 30, -20, 0]
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 right-0 -mb-32 -mr-32 w-96 h-96 bg-teal-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        ></motion.div>
        <motion.div
            animate={{
                scale: [1, 1.2, 0.8, 1],
                translate: [0, -30, 20, 0]
            }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute top-0 right-0 -mt-32 -mr-32 w-96 h-96 bg-orange-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"
        ></motion.div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="pt-16 pb-24 sm:pt-24 sm:pb-32 lg:flex lg:justify-between lg:items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="lg:w-1/2 sm:text-center lg:text-left"
                >
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-bold mb-6 tracking-wide uppercase">
                        <Globe className="w-3 h-3 mr-1" />
                        Portaly x SoulMap 連動企劃
                    </div>
                    <h1 className={`text-4xl tracking-tight font-serif font-extrabold text-${colors.textDark} sm:text-5xl md:text-6xl lg:leading-tight`}>
                        <span className="block">連結全台 30+</span>{' '}
                        <span className={`block text-${colors.primary}`}>身心靈療癒空間</span>
                    </h1>
                    <p className={`mt-6 text-lg text-${colors.textLight} sm:max-w-xl sm:mx-auto lg:mx-0 leading-relaxed`}>
                        一張卡，通行全台。我們與 <strong>Taipei BMS Map</strong> 深度串聯，讓靈魂自由流動。體驗 the MEDIAN 的光影、鑫喜文創的聚落能量。
                    </p>
                    <div className="mt-10 sm:flex sm:justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-5">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setActiveTab('map')}
                            className={`w-full sm:w-auto flex items-center justify-center px-8 py-4 border border-transparent text-base font-medium rounded-full text-white bg-${colors.primary} hover:bg-${colors.primaryHover} md:text-lg transition-all duration-300 shadow-sm hover:shadow-md`}
                        >
                            探索合作空間
                        </motion.button>
                        <motion.a
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            href="https://portaly.cc/TaiperBMSmap"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`w-full sm:w-auto flex items-center justify-center px-8 py-4 border border-${colors.primaryLight} text-base font-medium rounded-full text-${colors.primary} bg-white hover:bg-${colors.primaryLight} md:text-lg transition-all duration-300 shadow-sm hover:shadow-md`}
                        >
                            <ExternalLink className="w-5 h-5 mr-2" />
                            查看完整名單
                        </motion.a>
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mt-16 lg:mt-0 lg:w-1/2 relative lg:pl-10"
                >
                    <motion.div
                        whileHover={{ rotate: 0 }}
                        className="relative rounded-3xl overflow-hidden shadow-2xl transform rotate-2 transition-transform duration-500 ease-in-out"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 to-transparent z-10"></div>
                        <img
                            className="w-full h-full object-cover"
                            src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=1000&q=80"
                            alt="Yoga and connection"
                            style={{ minHeight: '400px', maxHeight: '600px' }}
                        />
                        <div className="absolute bottom-6 left-6 right-6 text-white z-20">
                            <p className="font-serif text-lg italic opacity-90">"在這裡，每一個空間都是回家的路。"</p>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    </div>
);

export default Hero;
