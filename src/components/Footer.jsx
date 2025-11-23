
import React from 'react';
import { Sparkles, ExternalLink, ArrowRight } from 'lucide-react';
import { colors } from '../data';

const Footer = () => (
    <footer className="bg-stone-900 text-stone-300 py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 to-transparent opacity-50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            <div>
                <h3 className="text-2xl font-serif font-bold mb-6 text-white flex items-center">
                    <Sparkles className={`h-6 w-6 text-${colors.primary} mr-2 opacity-80`} />
                    Taipei BMS Map
                </h3>
                <p className="text-stone-400 leading-relaxed mb-6">
                    致力於串聯全台身心靈療癒資源，打造共生共好的靈性生態圈。讓每一次的相遇，都成為滋養靈魂的養分。
                </p>
                <a
                    href="https://portaly.cc/TaiperBMSmap"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-teal-400 hover:text-teal-300 border-b border-teal-400 pb-0.5"
                >
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Visit our Portaly Page
                </a>
            </div>
            <div>
                <h4 className="font-bold text-white text-lg mb-6">合作夥伴</h4>
                <ul className="space-y-4">
                    {['空間加盟申請', '師資進駐合作', '企業方案'].map((item) => (
                        <li key={item}>
                            <a href="#" className="hover:text-teal-400 transition-colors flex items-center">
                                <ArrowRight className="h-4 w-4 mr-2 opacity-50" />
                                {item}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
            <div>
                <h4 className="font-bold text-white text-lg mb-6">聯絡我們</h4>
                <p className="text-stone-400 mb-6">有任何問題或合作意向，歡迎隨時與我們聯繫。</p>
                <a href="mailto:hello@soulmap.tw" className="text-teal-400 hover:text-teal-300 transition-colors font-medium text-lg">hello@soulmap.tw</a>
                <div className="flex space-x-4 mt-8">
                    {/* Social icons placeholders */}
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="w-10 h-10 bg-stone-800 rounded-full hover:bg-teal-600 transition-colors cursor-pointer"></div>
                    ))}
                </div>
            </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-16 border-t border-stone-800 pt-8 text-center text-stone-500 text-sm relative z-10">
            &copy; 2023 SoulMap Taiwan x Taipei BMS Map. All rights reserved.
        </div>
    </footer>
);

export default Footer;
