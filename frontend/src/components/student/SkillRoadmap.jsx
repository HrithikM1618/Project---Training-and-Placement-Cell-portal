import { motion } from 'framer-motion';
import { CheckCircle2, ChevronRight, BrainCircuit, XCircle } from 'lucide-react';

const SkillRoadmap = ({ matchedSkills, missingSkills, roadmapSteps }) => {
    return (
        <div className="flex flex-col h-full bg-gray-900/50 backdrop-blur-md rounded-2xl border border-white/5 overflow-hidden">
            <div className="p-5 border-b border-white/5 bg-white/[0.02]">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                    <BrainCircuit className="w-5 h-5 text-primary-400" />
                    Your Personalized Roadmap
                </h3>
            </div>

            <div className="p-5 flex-1 overflow-y-auto space-y-6">

                {/* Matched vs Missing Summary */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="glass p-3 rounded-xl border-green-500/20">
                        <p className="text-xs text-green-400 font-semibold uppercase tracking-wider mb-2 flex items-center gap-1">
                            <CheckCircle2 className="w-3.5 h-3.5" /> Matched Skills
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            {matchedSkills.length > 0 ? matchedSkills.map((skill, i) => (
                                <span key={i} className="text-xs px-2 py-1 rounded bg-green-500/10 text-green-300">
                                    {skill}
                                </span>
                            )) : <span className="text-sm text-gray-500">None found</span>}
                        </div>
                    </div>

                    <div className="glass p-3 rounded-xl border-red-500/20">
                        <p className="text-xs text-red-400 font-semibold uppercase tracking-wider mb-2 flex items-center gap-1">
                            <XCircle className="w-3.5 h-3.5" /> Missing Skills
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                            {missingSkills.length > 0 ? missingSkills.map((skill, i) => (
                                <span key={i} className="text-xs px-2 py-1 rounded bg-red-500/10 text-red-300">
                                    {skill}
                                </span>
                            )) : <span className="text-sm text-gray-500">None missing!</span>}
                        </div>
                    </div>
                </div>

                {/* RoadMap Timeline */}
                <div>
                    <p className="text-sm text-gray-400 font-medium mb-4">Action Plan to 80% Match:</p>
                    <div className="space-y-4">
                        {roadmapSteps.map((step, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 }}
                                className="flex items-start gap-3"
                            >
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-500/20 text-primary-400 flex items-center justify-center text-xs font-bold border border-primary-500/30 mt-0.5">
                                    {index + 1}
                                </div>
                                <div className="flex-1 glass p-3 rounded-xl hover:bg-white/5 transition-colors border-l-2 border-l-primary-500">
                                    <p className="text-sm text-gray-200">{step}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default SkillRoadmap;
