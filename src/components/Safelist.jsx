
import React from 'react';

const Safelist = () => {
    return (
        <div className="hidden">
            <div className="text-teal-600 bg-teal-600 border-teal-600 hover:text-teal-600 hover:bg-teal-600 hover:border-teal-600"></div>
            <div className="text-teal-50 bg-teal-50 border-teal-50 hover:text-teal-50 hover:bg-teal-50 hover:border-teal-50"></div>
            <div className="text-teal-700 bg-teal-700 border-teal-700 hover:text-teal-700 hover:bg-teal-700 hover:border-teal-700"></div>
            <div className="text-orange-300 bg-orange-300 border-orange-300 hover:text-orange-300 hover:bg-orange-300 hover:border-orange-300"></div>
            <div className="text-stone-50 bg-stone-50 border-stone-50 hover:text-stone-50 hover:bg-stone-50 hover:border-stone-50"></div>
            <div className="text-stone-800 bg-stone-800 border-stone-800 hover:text-stone-800 hover:bg-stone-800 hover:border-stone-800"></div>
            <div className="text-stone-500 bg-stone-500 border-stone-500 hover:text-stone-500 hover:bg-stone-500 hover:border-stone-500"></div>

            {/* Gradients and others */}
            <div className="from-orange-300 to-orange-400"></div>
            <div className="group-hover:text-teal-600 group-hover:bg-teal-50"></div>
            <div className="border-b-2 border-teal-600"></div>
            <div className="text-teal-600 opacity-80"></div>
        </div>
    );
};

export default Safelist;
