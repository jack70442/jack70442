
import React from 'react';
import { MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { colors } from '../data';

const SpaceCard = ({ space, setActiveTab }) => (
    <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9 }}
        whileHover={{ y: -5 }}
        className="group flex flex-col rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden bg-white h-full"
    >
        <div className="relative h-56 overflow-hidden">
            <motion.img
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.7 }}
                className="w-full h-full object-cover"
                src={space.image}
                alt={space.name}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/50 to-transparent opacity-60"></div>
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs font-bold text-stone-600 uppercase tracking-wider shadow-sm">
                {space.type}
            </div>
            <div className="absolute bottom-4 left-4 text-white">
                <div className="flex items-center text-sm font-medium mb-1 opacity-90">
                    <MapPin className="h-4 w-4 mr-1" />
                    {space.city} {space.district}
                </div>
            </div>
        </div>
        <div className="flex-1 p-6 flex flex-col justify-between">
            <div className="flex-1">
                <a href="#" className="block">
                    <p className={`text-xl font-serif font-bold text-${colors.textDark} group-hover:text-${colors.primary} transition-colors`}>{space.name}</p>
                    <p className={`mt-3 text-base text-${colors.textLight} leading-relaxed line-clamp-3`}>{space.description}</p>
                </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
                {space.features.map((feature, idx) => (
                    <span key={idx} className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-${colors.primaryLight} text-${colors.primary}`}>
                        {feature}
                    </span>
                ))}
            </div>
            <div className="mt-8">
                <button
                    onClick={() => setActiveTab('booking')}
                    className={`w-full bg-${colors.bgLight} text-${colors.textLight} hover:bg-stone-100 hover:text-${colors.primary} border border-stone-200 font-medium py-3 px-4 rounded-full flex items-center justify-center transition-all duration-300`}
                >
                    查看課程與價格
                    <ArrowRight className="ml-2 h-4 w-4 opacity-70" />
                </button>
            </div>
        </div>
    </motion.div>
);

export default SpaceCard;
