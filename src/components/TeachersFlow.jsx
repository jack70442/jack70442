
import React from 'react';
import { MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { TEACHERS, colors } from '../data';

const TeachersFlow = () => (
    <div className="bg-white py-20 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 -mb-48 -mr-48 w-96 h-96 bg-orange-50 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="lg:text-center mb-16 max-w-2xl mx-auto">
                <h2 className={`text-base text-${colors.primary} font-semibold tracking-widest uppercase`}>師資流動</h2>
                <p className={`mt-3 text-3xl leading-8 font-serif font-bold tracking-tight text-${colors.textDark} sm:text-4xl`}>
                    名師跨域駐點．知識無界限
                </p>
                <p className={`mt-6 text-xl text-${colors.textLight} leading-relaxed`}>
                    透過我們的共生網絡，優秀的老師不再受限於單一教室。您可以在不同的空間預約同一位老師，感受不同的場域能量。
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {TEACHERS.map((teacher, idx) => (
                    <motion.div
                        key={idx}
                        whileHover={{ y: -5 }}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-100 hover:border-teal-100 group"
                    >
                        <div className="flex items-center mb-6">
                            <div className={`h-16 w-16 rounded-full bg-${colors.primaryLight} flex items-center justify-center text-${colors.primary} font-serif font-bold text-2xl shadow-inner group-hover:scale-110 transition-transform`}>
                                {teacher.name[0]}
                            </div>
                            <div className="ml-5">
                                <h3 className={`text-xl font-serif font-bold text-${colors.textDark} group-hover:text-${colors.primary} transition-colors`}>{teacher.name} 老師</h3>
                                <p className={`text-sm text-${colors.primary} font-medium mt-1`}>{teacher.specialty}</p>
                            </div>
                        </div>
                        <div className="space-y-3">
                            <p className={`text-xs text-${colors.textLight} uppercase tracking-wider font-semibold pl-1`}>本月駐點空間：</p>
                            {teacher.spaces.map((s, i) => (
                                <div key={i} className="flex items-center text-stone-700 bg-stone-50 p-3 rounded-xl shadow-sm transition-colors group-hover:bg-teal-50/50">
                                    <MapPin className={`h-4 w-4 text-${colors.primary} opacity-60 mr-3`} />
                                    <span className="font-medium">{s}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    </div>
);

export default TeachersFlow;
