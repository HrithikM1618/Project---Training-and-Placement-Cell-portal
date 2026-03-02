import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, XCircle, AlertCircle, FileSearch, Sparkles } from 'lucide-react';

const AtsScoreModal = ({ isOpen, onClose, atsData, isLoading }) => {
    if (!isOpen) return null;

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl relative"
                    >
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="mb-8 text-center pt-4">
                            <div className="mx-auto w-16 h-16 rounded-full bg-primary-500/20 flex items-center justify-center mb-4">
                                <FileSearch className="w-8 h-8 text-primary-400" />
                            </div>
                            <h2 className="text-2xl font-bold text-white mb-2">Resume ATS Analysis</h2>
                            <p className="text-gray-400">We compared your profile and parsed resume against this job posting.</p>
                        </div>

                        {isLoading ? (
                            <div className="py-12 flex flex-col items-center justify-center space-y-4">
                                <div className="w-12 h-12 border-4 border-primary-500/30 border-t-primary-500 rounded-full animate-spin" />
                                <p className="text-gray-400 animate-pulse">Running AI Keyword Analysis...</p>
                            </div>
                        ) : atsData ? (
                            <div className="space-y-8">
                                {/* Score Display */}
                                <div className="p-6 bg-gray-800/50 rounded-xl border border-gray-700/50 text-center relative overflow-hidden">
                                    <div className="absolute inset-0 bg-gradient-to-r from-primary-500/10 via-secondary-500/10 to-primary-500/10 opacity-50" />

                                    <h3 className="text-lg font-medium text-gray-300 mb-2 relative z-10">Overall Match Score</h3>
                                    <div className="flex items-center justify-center gap-4 relative z-10">
                                        <div className={`text-6xl font-bold ${atsData.atsScore >= 80 ? 'text-green-400' : atsData.atsScore >= 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                                            {atsData.atsScore}%
                                        </div>
                                    </div>
                                    <p className="mt-4 text-gray-300 font-medium relative z-10 flex items-center justify-center gap-2">
                                        <Sparkles className="w-5 h-5 text-secondary-400" />
                                        {atsData.recommendations}
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Matching Keywords */}
                                    <div className="bg-green-500/5 border border-green-500/20 rounded-xl p-5">
                                        <h4 className="text-green-400 font-bold mb-4 flex items-center gap-2">
                                            <CheckCircle2 className="w-5 h-5" />
                                            Matching Keywords ({atsData.matchingKeywords?.length || 0})
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {atsData.matchingKeywords?.map((kw, i) => (
                                                <span key={i} className="px-3 py-1 bg-green-500/10 text-green-300 text-sm rounded-full border border-green-500/20">
                                                    {kw}
                                                </span>
                                            ))}
                                            {(!atsData.matchingKeywords || atsData.matchingKeywords.length === 0) && (
                                                <p className="text-sm text-gray-500 italic">No exact keyword matches found.</p>
                                            )}
                                        </div>
                                    </div>

                                    {/* Missing Keywords */}
                                    <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-5">
                                        <h4 className="text-red-400 font-bold mb-4 flex items-center gap-2">
                                            <XCircle className="w-5 h-5" />
                                            Missing Keywords ({atsData.missingKeywords?.length || 0})
                                        </h4>
                                        <div className="flex flex-wrap gap-2">
                                            {atsData.missingKeywords?.map((kw, i) => (
                                                <span key={i} className="px-3 py-1 bg-red-500/10 text-red-300 text-sm rounded-full border border-red-500/20">
                                                    {kw}
                                                </span>
                                            ))}
                                            {(!atsData.missingKeywords || atsData.missingKeywords.length === 0) && (
                                                <p className="text-sm text-gray-500 italic">No missing keywords! Great job.</p>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex gap-3 text-sm text-blue-200">
                                    <AlertCircle className="w-5 h-5 text-blue-400 flex-shrink-0" />
                                    <p>
                                        <strong>Pro Tip:</strong> Ensure these keywords appear naturally in your resume bullets. An ATS looks for exact or close matches to the job description.
                                    </p>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-8 text-red-400">
                                Failed to load ATS Analysis. Please ensure your profile is complete.
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default AtsScoreModal;
