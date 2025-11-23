
import React, { useState } from 'react';
import { Heart, Users, Calendar, Sparkles, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SPACES, SERVICES, colors } from '../data';

const PricingAndBooking = ({ isMember, toggleMember }) => {
    const [selectedSpaceId, setSelectedSpaceId] = useState(null);

    return (
        <div className={`bg-${colors.bgLight} py-20 min-h-screen relative overflow-hidden`}>
            <div className="absolute top-1/3 left-0 -ml-32 w-64 h-64 bg-teal-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

                {/* Membership Promo Section */}
                <AnimatePresence>
                    {!isMember && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className={`bg-gradient-to-r from-${colors.primary} to-teal-700 rounded-3xl shadow-xl overflow-hidden mb-16 relative`}
                        >
                            <div className="absolute inset-0 bg-pattern-dots opacity-10"></div>
                            <div className="px-8 py-12 md:p-16 text-center md:text-left md:flex md:items-center md:justify-between relative z-10">
                                <div>
                                    <h2 className="text-3xl font-serif font-extrabold tracking-tight text-white sm:text-4xl">
                                        加入 BMS VIP，開啟靈魂旅程
                                    </h2>
                                    <p className="mt-4 text-lg text-teal-100 max-w-2xl leading-relaxed">
                                        解鎖全台 30+ 空間 VIP 專屬優惠價。跨店消費累積點數，享受更實惠的身心靈服務。
                                    </p>
                                </div>
                                <div className="mt-10 md:mt-0 flex-shrink-0">
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={toggleMember}
                                        className={`bg-white border border-transparent rounded-full py-4 px-10 text-base font-bold text-${colors.primary} hover:bg-teal-50 shadow-lg transition-all duration-300`}
                                    >
                                        模擬加入 VIP
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <div className="text-center mb-16 max-w-2xl mx-auto">
                    <h2 className={`text-3xl font-serif font-extrabold text-${colors.textDark} sm:text-4xl`}>預約服務</h2>
                    <p className={`mt-4 text-lg text-${colors.textLight} leading-relaxed`}>選擇您感興趣的空間，查看專屬課程與優惠</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Space Selection List */}
                    <div className="lg:col-span-1 space-y-6">
                        <h3 className={`font-bold text-${colors.textDark} text-lg mb-6 px-2 flex items-center`}><span className={`bg-${colors.primary} text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-2`}>1</span> 選擇空間</h3>
                        <div className="bg-white rounded-3xl shadow-sm overflow-hidden border border-stone-100">
                            {SPACES.map((space) => (
                                <motion.div
                                    key={space.id}
                                    whileHover={{ backgroundColor: 'rgba(240, 253, 250, 0.5)' }}
                                    onClick={() => setSelectedSpaceId(space.id)}
                                    className={`p-5 cursor-pointer border-b border-stone-100 transition-all duration-300 flex items-center justify-between ${selectedSpaceId === space.id ? `bg-teal-50/80 border-l-4 border-l-${colors.primary}` : 'border-l-4 border-l-transparent'
                                        }`}
                                >
                                    <div>
                                        <p className={`font-medium text-lg text-${colors.textDark}`}>{space.name}</p>
                                        <p className={`text-sm text-${colors.textLight} mt-1`}>{space.city} {space.district}</p>
                                    </div>
                                    {selectedSpaceId === space.id && <Heart className={`h-6 w-6 text-${colors.primary} fill-current`} />}
                                </motion.div>
                            ))}
                        </div>

                        {/* CTA to Portaly if space not found */}
                        <div className="bg-orange-50 rounded-2xl p-5 border border-orange-100 text-center">
                            <p className="text-sm text-stone-600 mb-3">沒看到想找的空間？</p>
                            <a
                                href="https://portaly.cc/TaiperBMSmap"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`inline-block text-orange-600 font-bold hover:text-orange-700 text-sm`}
                            >
                                前往 Portaly 查看完整清單 &rarr;
                            </a>
                        </div>
                    </div>

                    {/* Service List with Price Comparison */}
                    <div className="lg:col-span-2">
                        <h3 className={`font-bold text-${colors.textDark} text-lg mb-6 px-2 flex items-center`}><span className={`bg-${colors.primary} text-white w-6 h-6 rounded-full flex items-center justify-center text-sm mr-2`}>2</span> 選擇課程與方案</h3>
                        <AnimatePresence mode="wait">
                            {selectedSpaceId ? (
                                <motion.div
                                    key={selectedSpaceId}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: -20 }}
                                    transition={{ duration: 0.3 }}
                                    className="bg-white rounded-3xl shadow-sm overflow-hidden border border-stone-100"
                                >
                                    <div className={`p-8 bg-gradient-to-r from-${colors.primaryLight} to-white border-b border-teal-100`}>
                                        <h4 className={`text-2xl font-serif font-bold text-${colors.textDark}`}>
                                            {SPACES.find(s => s.id === selectedSpaceId).name}
                                        </h4>
                                        <p className={`text-base text-${colors.textLight} mt-2 leading-relaxed`}>
                                            {SPACES.find(s => s.id === selectedSpaceId).description}
                                        </p>
                                    </div>

                                    <div className="divide-y divide-stone-100">
                                        {SERVICES.filter(s => s.spaceId === selectedSpaceId).map((service) => (
                                            <div key={service.id} className="p-8 hover:bg-stone-50/50 transition-colors flex flex-col md:flex-row md:items-center justify-between">
                                                <div className="mb-6 md:mb-0 md:mr-6 flex-1">
                                                    <h5 className={`text-xl font-medium text-${colors.textDark} flex items-center flex-wrap gap-2`}>
                                                        {service.name}
                                                        {isMember && <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-orange-100 text-orange-800 shadow-sm">VIP 優惠中</span>}
                                                    </h5>
                                                    <p className={`text-sm text-${colors.textLight} mt-2 flex items-center`}>
                                                        <Users className="h-4 w-4 mr-1 opacity-60" /> 授課老師：依課表排定
                                                    </p>
                                                </div>

                                                <div className="flex items-center justify-end space-x-8">
                                                    <div className="text-right">
                                                        <p className={`text-xs text-${colors.textLight} mb-1`}>一般價格</p>
                                                        <p className={`font-medium text-lg ${isMember ? 'text-stone-400 line-through' : `text-${colors.textDark}`}`}>
                                                            NT$ {service.price}
                                                        </p>
                                                    </div>

                                                    <div className="text-right border-l pl-8 border-stone-200 relative">
                                                        <p className={`text-xs text-${colors.secondary} font-bold mb-1`}>VIP 價格</p>
                                                        <p className={`text-2xl font-bold ${isMember ? 'text-orange-500' : 'text-stone-400'}`}>
                                                            NT$ {service.memberPrice}
                                                        </p>
                                                        {isMember && <Sparkles className="h-5 w-5 text-orange-400 absolute -top-2 -right-4 animate-pulse" />}
                                                    </div>

                                                    <motion.button
                                                        whileHover={{ scale: 1.05 }}
                                                        whileTap={{ scale: 0.95 }}
                                                        className={`bg-${colors.primary} text-white px-6 py-3 rounded-full hover:bg-${colors.primaryHover} shadow-sm hover:shadow-md font-medium`}
                                                    >
                                                        預約
                                                    </motion.button>
                                                </div>
                                            </div>
                                        ))}
                                        {SERVICES.filter(s => s.spaceId === selectedSpaceId).length === 0 && (
                                            <div className={`p-12 text-center text-${colors.textLight}`}>
                                                <Calendar className="h-12 w-12 mx-auto mb-4 opacity-30" />
                                                <p className="text-lg">目前此空間暫無線上課程資訊，請洽詢現場。</p>
                                            </div>
                                        )}
                                    </div>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="empty"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-96 bg-white rounded-3xl shadow-sm border-2 border-dashed border-stone-200 flex items-center justify-center text-stone-400 flex-col p-10 text-center"
                                >
                                    <MapPin className="h-16 w-16 mb-6 opacity-30 text-teal-500 animate-bounce" />
                                    <p className="text-xl font-medium text-stone-500">請先從左側列表選擇一個空間</p>
                                    <p className="mt-2">探索他們提供的獨特療癒服務</p>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PricingAndBooking;
