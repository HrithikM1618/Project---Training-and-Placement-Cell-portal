import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, Search, Target, Award, BookOpen, ChevronRight, Info, Brain, Sparkles, TrendingUp, Filter } from 'lucide-react';
import axios from '../../lib/axios';
import Skeleton from 'react-loading-skeleton';

const CandidateRanking = () => {
    const [selectedJobId, setSelectedJobId] = useState(null);
    const [searchTerm, setSearchTerm] = useState('');

    // Fetch all jobs to select from
    const { data: jobs, isLoading: jobsLoading } = useQuery({
        queryKey: ['admin-jobs'],
        queryFn: async () => {
            const res = await axios.get('/jobs/admin/all');
            return res.data;
        }
    });

    // Fetch ranked candidates for selected job
    const { data: candidates, isLoading: rankingLoading } = useQuery({
        queryKey: ['candidate-ranking', selectedJobId],
        queryFn: async () => {
            if (!selectedJobId) return [];
            const res = await axios.get(`/ai/ranking/jobs/${selectedJobId}`);
            return res.data;
        },
        enabled: !!selectedJobId
    });

    const filteredCandidates = candidates?.filter(c =>
        c.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-slate-950 p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                <header className="mb-12">
                    <div className="flex items-center gap-4 mb-2">
                        <div className="p-2 bg-primary-600 rounded-lg">
                            <Brain className="w-6 h-6 text-white" />
                        </div>
                        <h1 className="text-3xl font-black text-white italic uppercase tracking-tighter">AI Candidate Ranking Hub</h1>
                    </div>
                    <p className="text-slate-400 font-medium">Data-driven prioritization for high-stakes recruitment</p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Job Selection Sidebar */}
                    <div className="lg:col-span-1 space-y-4">
                        <h2 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Select Active Campaign</h2>
                        {jobsLoading ? (
                            Array(5).fill(0).map((_, i) => <Skeleton key={i} height={60} className="mb-2 bg-slate-900" />)
                        ) : (
                            <div className="space-y-2 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                                {jobs?.map(job => (
                                    <button
                                        key={job.id}
                                        onClick={() => setSelectedJobId(job.id)}
                                        className={`w-full text-left p-4 rounded-2xl border transition-all ${selectedJobId === job.id
                                                ? 'bg-primary-600/10 border-primary-500 shadow-glow-sm scale-[1.02]'
                                                : 'bg-slate-900/50 border-slate-800 hover:border-slate-700'
                                            }`}
                                    >
                                        <div className="font-bold text-white truncate mb-1">{job.title}</div>
                                        <div className="text-[10px] text-slate-500 uppercase tracking-wider">{job.location}</div>
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Main Ranking View */}
                    <div className="lg:col-span-3 space-y-6">
                        {!selectedJobId ? (
                            <div className="h-[60vh] glass border-2 border-dashed border-slate-800 rounded-[2.5rem] flex flex-col items-center justify-center text-center p-12">
                                <Search className="w-16 h-16 text-slate-700 mb-4" />
                                <h3 className="text-2xl font-black text-slate-500 italic mb-2">Awaiting Intelligence Selection</h3>
                                <p className="text-slate-600 max-w-sm">Select a job posting from the left to engage the AI Ranking engine for that specific role.</p>
                            </div>
                        ) : (
                            <>
                                <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
                                    <div className="relative w-full md:w-96">
                                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                                        <input
                                            type="text"
                                            placeholder="Search ranked talent pool..."
                                            value={searchTerm}
                                            onChange={(e) => setSearchTerm(e.target.value)}
                                            className="w-full bg-slate-900/50 border-2 border-slate-800 rounded-2xl py-3 pl-12 pr-4 text-sm font-bold text-white focus:border-primary-500 transition-all outline-none"
                                        />
                                    </div>
                                    <div className="flex items-center gap-2 bg-slate-900/50 px-4 py-2 rounded-xl border border-slate-800">
                                        <Filter className="w-4 h-4 text-slate-500" />
                                        <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Sort: Highest Match</span>
                                    </div>
                                </div>

                                {rankingLoading ? (
                                    <div className="space-y-4">
                                        {Array(3).fill(0).map((_, i) => <Skeleton key={i} height={150} className="rounded-[2.5rem] bg-slate-900" />)}
                                    </div>
                                ) : (
                                    <div className="space-y-6">
                                        <AnimatePresence mode="popLayout">
                                            {filteredCandidates?.length === 0 ? (
                                                <div className="text-center py-20 text-slate-500 font-bold italic">No candidates matched the current search.</div>
                                            ) : (
                                                filteredCandidates?.map((candidate, idx) => (
                                                    <motion.div
                                                        key={candidate.applicationId}
                                                        layout
                                                        initial={{ opacity: 0, y: 20 }}
                                                        animate={{ opacity: 1, y: 0 }}
                                                        transition={{ delay: idx * 0.1 }}
                                                        className="group bg-slate-900 border border-slate-800 hover:border-primary-500/50 rounded-[2.5rem] p-8 transition-all hover:shadow-2xl hover:shadow-primary-900/10"
                                                    >
                                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                                                            {/* Hero Info */}
                                                            <div className="md:col-span-1 border-r border-slate-800/50 pr-8">
                                                                <div className="relative mb-4">
                                                                    <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-indigo-600 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-glow-sm">
                                                                        {candidate.studentName[0]}
                                                                    </div>
                                                                    <div className="absolute -bottom-2 -right-2 bg-slate-950 px-2 py-1 rounded-lg border border-slate-800 text-[10px] font-black italic text-primary-400">
                                                                        RANK #{idx + 1}
                                                                    </div>
                                                                </div>
                                                                <h3 className="text-xl font-black text-white italic mb-1">{candidate.studentName}</h3>
                                                                <p className="text-xs text-slate-500 font-bold mb-4">{candidate.email}</p>

                                                                <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-800">
                                                                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Overall Match</div>
                                                                    <div className="text-3xl font-black text-primary-400 italic leading-none">
                                                                        {candidate.totalRankedScore}%
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            {/* Score Matrix */}
                                                            <div className="md:col-span-2 space-y-6">
                                                                <div className="grid grid-cols-2 gap-4">
                                                                    <ScoreWidget label="Bio-Match" score={candidate.aiMatchScore} icon={Target} color="blue" />
                                                                    <ScoreWidget label="Assessments" score={candidate.assessmentScore} icon={Award} color="purple" />
                                                                    <ScoreWidget label="Academic" score={candidate.cgpa * 10} labelValue={`${candidate.cgpa}/10`} icon={BookOpen} color="indigo" />
                                                                    <ScoreWidget label="Social Proof" score={candidate.endorsementCount * 20} labelValue={`${candidate.endorsementCount} End.`} icon={Users} color="pink" />
                                                                </div>

                                                                <div className="bg-blue-900/10 border border-blue-500/20 p-5 rounded-2xl">
                                                                    <div className="flex items-center gap-2 mb-3">
                                                                        <Sparkles className="w-4 h-4 text-blue-400" />
                                                                        <h4 className="text-[10px] font-black text-blue-400 uppercase tracking-widest">AI Intelligence Insight</h4>
                                                                    </div>
                                                                    <p className="text-sm text-blue-100/70 font-medium leading-relaxed italic">
                                                                        "{candidate.justification}"
                                                                    </p>
                                                                </div>
                                                            </div>

                                                            {/* Actions & Strengths */}
                                                            <div className="md:col-span-1 flex flex-col justify-between">
                                                                <div>
                                                                    <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">Core Synergies</h4>
                                                                    <div className="flex flex-wrap gap-2">
                                                                        {candidate.topStrengths?.map((str, i) => (
                                                                            <span key={i} className="text-[10px] px-3 py-1 bg-slate-950 border border-slate-800 rounded-full text-slate-400 font-bold">
                                                                                {str}
                                                                            </span>
                                                                        ))}
                                                                    </div>
                                                                </div>

                                                                <button className="w-full mt-8 bg-white hover:bg-slate-200 text-slate-950 py-4 rounded-2xl font-black italic uppercase tracking-widest text-[10px] transition-all flex items-center justify-center gap-2 shadow-xl hover:shadow-white/10 group-hover:scale-[1.02]">
                                                                    Detailed Intel <ChevronRight className="w-4 h-4" />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </motion.div>
                                                ))
                                            )}
                                        </AnimatePresence>
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar { width: 4px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: #1e293b; border-radius: 10px; }
            `}</style>
        </div>
    );
};

const ScoreWidget = ({ label, score, icon: Icon, color, labelValue }) => {
    const colorClasses = {
        blue: 'text-blue-400 bg-blue-400',
        purple: 'text-purple-400 bg-purple-400',
        indigo: 'text-indigo-400 bg-indigo-400',
        pink: 'text-pink-400 bg-pink-400'
    };

    return (
        <div className="p-3 bg-slate-950/40 border border-slate-800 rounded-xl group/score">
            <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                    <Icon className={`w-3 h-3 ${colorClasses[color].split(' ')[0]}`} />
                    <span className="text-[9px] font-black text-slate-500 uppercase tracking-wider">{label}</span>
                </div>
                <span className={`text-[10px] font-black ${colorClasses[color].split(' ')[0]}`}>{labelValue || `${Math.round(score)}%`}</span>
            </div>
            <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${Math.min(score, 100)}%` }}
                    className={`h-full ${colorClasses[color].split(' ')[1]}`}
                />
            </div>
        </div>
    );
};

export default CandidateRanking;
