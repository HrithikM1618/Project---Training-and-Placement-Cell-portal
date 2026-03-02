import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Search, Sparkles, CheckCircle2, AlertCircle, TrendingUp, ArrowRight, Loader2, Target, Zap } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import axios from '../../lib/axios';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import useAuthStore from '../../store/authStore';
import toast from 'react-hot-toast';

const AtsChecker = () => {
    const { user } = useAuthStore();
    const [selectedJobId, setSelectedJobId] = useState('');
    const [isScanning, setIsScanning] = useState(false);
    const [atsResult, setAtsResult] = useState(null);

    // Fetch jobs to compare against
    const { data: jobs, isLoading: jobsLoading } = useQuery({
        queryKey: ['ats-jobs'],
        queryFn: async () => {
            const response = await axios.get('/student/jobs');
            return response.data;
        }
    });

    const handleAtsCheck = async () => {
        if (!selectedJobId) {
            toast.error('Please select a job to compare against');
            return;
        }

        setIsScanning(true);
        try {
            const response = await axios.get('/ats/check', {
                params: {
                    jobId: selectedJobId,
                    studentId: user.id
                }
            });
            setAtsResult(response.data);
            toast.success('ATS Analysis complete!');
        } catch (error) {
            toast.error('An error occurred during analysis');
        } finally {
            setIsScanning(false);
        }
    };

    const getScoreColor = (score) => {
        if (score >= 80) return 'text-green-400';
        if (score >= 50) return 'text-yellow-400';
        return 'text-red-400';
    };

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-12">
                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-primary-600 rounded-2xl shadow-lg shadow-primary-900/40">
                        <Target className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-black text-white italic tracking-tight uppercase">ATS Intelligence</h1>
                        <p className="text-gray-400 font-medium">Optimize your resume for the algorithms</p>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Configuration Panel */}
                <div className="space-y-6">
                    <Card className="p-6 bg-slate-900/50 border-white/5">
                        <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                            <Search className="w-5 h-5 text-primary-400" />
                            Target Alignment
                        </h3>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-xs font-black uppercase tracking-widest text-gray-500 mb-2">Select Target Job</label>
                                <select
                                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-primary-500/50 focus:ring-0 transition-all font-medium"
                                    value={selectedJobId}
                                    onChange={(e) => setSelectedJobId(e.target.value)}
                                >
                                    <option value="">Choose a job posting...</option>
                                    {jobs?.map(job => (
                                        <option key={job.id} value={job.id}>{job.title} - {job.companyName}</option>
                                    ))}
                                </select>
                            </div>

                            <div className="p-4 bg-primary-500/5 border border-primary-500/10 rounded-2xl">
                                <p className="text-xs text-primary-300 leading-relaxed font-medium">
                                    Our AI will compare your current profile (Skills, Experience, and Resume Text) against the selected job requirements.
                                </p>
                            </div>

                            <Button
                                variant="primary"
                                className="w-full py-4 rounded-xl font-black uppercase tracking-widest text-xs"
                                onClick={handleAtsCheck}
                                disabled={isScanning || jobsLoading}
                                icon={isScanning ? Loader2 : Zap}
                            >
                                {isScanning ? 'Scanning Intel...' : 'Execute Analysis'}
                            </Button>
                        </div>
                    </Card>

                    <Card className="p-6 bg-gradient-to-br from-slate-900 to-indigo-950/20 border-white/5">
                        <h3 className="text-sm font-black uppercase tracking-widest text-slate-500 mb-4 italic">Optimization Tips</h3>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li className="flex gap-3">
                                <TrendingUp className="w-5 h-5 text-blue-400 shrink-0" />
                                <span>Always include quantified achievements (e.g., "Increased sales by 20%").</span>
                            </li>
                            <li className="flex gap-3">
                                <FileText className="w-5 h-5 text-purple-400 shrink-0" />
                                <span>Use standard headings like "Work Experience" and "Education".</span>
                            </li>
                        </ul>
                    </Card>
                </div>

                {/* Results Panel */}
                <div className="lg:col-span-2">
                    <AnimatePresence mode="wait">
                        {!atsResult ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="h-full flex flex-col items-center justify-center p-20 border-2 border-dashed border-white/5 rounded-[3rem] text-center"
                            >
                                <Target className="w-16 h-16 text-slate-800 mb-6" />
                                <h3 className="text-xl font-bold text-slate-500 mb-2">No Intel Discovered</h3>
                                <p className="text-slate-600 max-w-sm">Select a job from the sidebar and execute the scan to see your compatibility score.</p>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-6"
                            >
                                {/* Score Card */}
                                <Card className="p-10 bg-slate-900 border-primary-500/20 shadow-2xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-8 opacity-5">
                                        <TrendingUp className="w-40 h-40 text-primary-400" />
                                    </div>

                                    <div className="flex flex-col md:flex-row items-center gap-10">
                                        <div className="relative w-40 h-40 flex items-center justify-center">
                                            <svg className="w-40 h-40 transform -rotate-90">
                                                <circle
                                                    cx="80" cy="80" r="70"
                                                    stroke="currentColor" strokeWidth="12" fill="transparent"
                                                    className="text-slate-800"
                                                />
                                                <motion.circle
                                                    cx="80" cy="80" r="70"
                                                    stroke="currentColor" strokeWidth="12" fill="transparent"
                                                    strokeDasharray={440}
                                                    initial={{ strokeDashoffset: 440 }}
                                                    animate={{ strokeDashoffset: 440 - (440 * atsResult.atsScore) / 100 }}
                                                    transition={{ duration: 1.5, ease: "easeOut" }}
                                                    className={getScoreColor(atsResult.atsScore)}
                                                />
                                            </svg>
                                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                <span className={`text-4xl font-black italic tracking-tighter ${getScoreColor(atsResult.atsScore)}`}>
                                                    {atsResult.atsScore}%
                                                </span>
                                                <span className="text-[10px] font-black uppercase text-slate-500">Compatibility</span>
                                            </div>
                                        </div>

                                        <div className="flex-1">
                                            <h2 className="text-2xl font-black text-white italic uppercase tracking-tight mb-4 flex items-center gap-2">
                                                <Sparkles className="w-6 h-6 text-primary-400" />
                                                AI Diagnosis
                                            </h2>
                                            <p className="text-gray-300 font-medium leading-relaxed mb-6">
                                                {atsResult.recommendations}
                                            </p>
                                            <div className="flex gap-4">
                                                <div className="bg-white/5 rounded-2xl p-4 flex-1">
                                                    <span className="text-xs font-black uppercase text-slate-500 block mb-1">Keywords Matched</span>
                                                    <span className="text-xl font-bold text-green-400">{atsResult.matchingKeywords.length}</span>
                                                </div>
                                                <div className="bg-white/5 rounded-2xl p-4 flex-1">
                                                    <span className="text-xs font-black uppercase text-slate-500 block mb-1">Items Missing</span>
                                                    <span className="text-xl font-bold text-red-400">{atsResult.missingKeywords.length}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Card>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Matched Keywords */}
                                    <Card className="p-8 bg-slate-900 border-green-500/10 h-full">
                                        <h3 className="text-xs font-black uppercase tracking-widest text-green-400 mb-6 flex items-center gap-2">
                                            <CheckCircle2 className="w-4 h-4" /> Strong Signals
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {atsResult.matchingKeywords.map((tag, i) => (
                                                <span key={i} className="px-3 py-1.5 bg-green-500/10 text-green-400 rounded-lg text-xs font-bold border border-green-500/20">
                                                    {tag}
                                                </span>
                                            ))}
                                            {atsResult.matchingKeywords.length === 0 && <p className="text-gray-500 text-sm italic">No significant matches found.</p>}
                                        </div>
                                    </Card>

                                    {/* Missing Keywords */}
                                    <Card className="p-8 bg-slate-900 border-red-500/10 h-full">
                                        <h3 className="text-xs font-black uppercase tracking-widest text-red-400 mb-6 flex items-center gap-2">
                                            <TrendingUp className="w-4 h-4" /> Optimization Gap
                                        </h3>
                                        <div className="flex flex-wrap gap-2">
                                            {atsResult.missingKeywords.map((tag, i) => (
                                                <span key={i} className="px-3 py-1.5 bg-red-500/10 text-red-400 rounded-lg text-xs font-bold border border-red-500/20">
                                                    {tag}
                                                </span>
                                            ))}
                                            {atsResult.missingKeywords.length === 0 && <p className="text-gray-500 text-sm italic">You've covered all detected keywords!</p>}
                                        </div>
                                    </Card>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default AtsChecker;
