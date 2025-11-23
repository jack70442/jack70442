
import React, { useState } from 'react';
import { ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SPACES, colors } from '../data';
import SpaceCard from './SpaceCard';

const SpacesMap = ({ setActiveTab }) => {
    const [regionFilter, setRegionFilter] = useState('All');

    const filteredSpaces = regionFilter === 'All'
        ? SPACES
        : SPACES.filter(s => s.region === regionFilter);

    const regions = [
        { id: 'All', label: '全台顯示' },
        { id: 'North', label: '北部區域' },
        { id: 'Central', label: '中部區域' },
        { id: 'South', label: '南部區域' },
        { id: 'East', label: '東部區域' },
    ];

    return (
        <div className={`bg-${colors.bgLight} py-20 min-h-screen relative overflow-hidden`}>
            <div className="absolute top-0 left-0 -mt-32 -ml-32 w-96 h-96 bg-teal-50 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className={`text-base text-${colors.primary} font-semibold tracking-widest uppercase`}>Portaly 合作空間索引</h2>
                    <p className={`mt-3 text-3xl leading-8 font-serif font-bold tracking-tight text-${colors.textDark} sm:text-4xl`}>
                        尋找適合您的療癒場域
                    </p>
                    <p className={`mt-6 text-xl text-${colors.textLight} leading-relaxed`}>
                        目前已連結全台 30+ 具備獨特能量的身心靈空間。點擊下方按鈕可前往 Portaly 查看完整清單，或於此處預覽精選場域。
                    </p>
                    <div className="mt-8">
                        <a
                            href="https://portaly.cc/TaiperBMSmap"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center text-${colors.primary} hover:text-${colors.primaryHover} font-bold border-b-2 border-${colors.primaryLight} hover:border-${colors.primary} transition-all pb-1`}
                        >
                            瀏覽所有 30+ 空間 (Portaly) <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                    </div>
                </div>

                {/* Filter */}
                <div className="mt-12 flex justify-center flex-wrap gap-3">
                    {regions.map((r) => (
                        <motion.button
                            key={r.id}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setRegionFilter(r.id)}
                            className={`px-6 py-2.5 rounded-full text-sm md:text-base font-medium transition-all duration-300 shadow-sm ${regionFilter === r.id
                                    ? `bg-${colors.primary} text-white shadow-md`
                                    : `bg-white text-${colors.textLight} hover:bg-stone-50 hover:text-${colors.primary}`
                                }`}
                        >
                            {r.label}
                        </motion.button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div
                    layout
                    className="mt-16 grid gap-10 max-w-lg mx-auto lg:grid-cols-3 lg:max-w-none"
                >
                    <AnimatePresence>
                        {filteredSpaces.map((space) => (
                            <SpaceCard key={space.id} space={space} setActiveTab={setActiveTab} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    );
};

export default SpacesMap;
