import { motion } from 'framer-motion';
import { Target } from 'lucide-react';

const ProbabilityChart = ({ score, category }) => {
    // Determine colors based on category
    let colorClass, strokeClass;
    if (category === 'High Match') {
        colorClass = 'text-green-400';
        strokeClass = 'stroke-green-400';
    } else if (category === 'Moderate Match') {
        colorClass = 'text-yellow-400';
        strokeClass = 'stroke-yellow-400';
    } else {
        colorClass = 'text-red-400';
        strokeClass = 'stroke-red-400';
    }

    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
        <div className="flex flex-col items-center justify-center p-6 glass rounded-2xl relative overflow-hidden h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-primary-900/10 to-transparent"></div>

            <h3 className="text-lg font-semibold text-white mb-6 flex items-center gap-2 z-10">
                <Target className={`w-5 h-5 ${colorClass}`} />
                Probability of Selection
            </h3>

            <div className="relative flex items-center justify-center z-10">
                {/* Background Circle */}
                <svg className="transform -rotate-90 w-32 h-32">
                    <circle
                        cx="64"
                        cy="64"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-gray-800"
                    />
                    {/* Animated Progress Circle */}
                    <motion.circle
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        cx="64"
                        cy="64"
                        r={radius}
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={circumference}
                        className={strokeClass}
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute flex flex-col items-center justify-center">
                    <span className="text-3xl font-bold text-white leading-none">
                        {Math.round(score)}%
                    </span>
                </div>
            </div>

            <div className={`mt-6 px-4 py-1.5 rounded-full text-sm font-semibold border ${category === 'High Match' ? 'bg-green-500/20 border-green-500/30 text-green-400' : category === 'Moderate Match' ? 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400' : 'bg-red-500/20 border-red-500/30 text-red-400'} z-10`}>
                {category}
            </div>
        </div>
    );
};

export default ProbabilityChart;
