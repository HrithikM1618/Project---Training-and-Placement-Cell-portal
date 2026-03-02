import React from 'react';
import { motion } from 'framer-motion';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { Brain, TrendingUp, AlertTriangle, CheckCircle2, ArrowRight, Lightbulb, Zap } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import axios from '../../lib/axios';
import Card from '../../components/ui/Card';
import useAuthStore from '../../store/authStore';

const SkillGapAnalytics = () => {
    const { user } = useAuthStore();

    const { data: analysis, isLoading } = useQuery({
        queryKey: ['skill-gap', user.id],
        queryFn: async () => {
            const response = await axios.get(`/skills/analysis/${user.id}`);
            return response.data;
        }
    });

    if (isLoading) {
        return (
            <div className="min-h-[400px] flex items-center justify-center">
                <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    const { radarData = [], topGaps = [] } = analysis || {};

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <header className="mb-12">
                <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-purple-600 rounded-2xl shadow-lg shadow-purple-900/40">
                        <Brain className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl font-black text-white italic tracking-tight uppercase">Skill Matrix</h1>
                        <p className="text-gray-400 font-medium">Market alignment and growth trajectory</p>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Radar Chart Section */}
                <Card className="lg:col-span-2 p-8 bg-slate-900 border-white/5 relative overflow-hidden h-full">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <TrendingUp className="w-32 h-32 text-primary-400" />
                    </div>

                    <h2 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                        <Zap className="w-5 h-5 text-amber-400" /> Market Alignment Radar
                    </h2>

                    <div className="h-[400px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                                <PolarGrid stroke="rgba(255,255,255,0.1)" />
                                <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: 12, fontWeight: 600 }} />
                                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                                <Radar
                                    name="Your Skills"
                                    dataKey="A"
                                    stroke="#a855f7"
                                    fill="#a855f7"
                                    fillOpacity={0.4}
                                />
                                <Tooltip
                                    contentStyle={{ background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                    itemStyle={{ color: '#a855f7' }}
                                />
                            </RadarChart>
                        </ResponsiveContainer>
                    </div>

                    <div className="mt-8 p-4 bg-white/5 rounded-2xl border border-white/10 flex items-start gap-3">
                        <Lightbulb className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                        <p className="text-sm text-gray-400 leading-relaxed font-medium">
                            This chart compares your skills against the top 8 most demanded technologies in the current job market.
                            The closer your shape is to the edges, the higher your alignment.
                        </p>
                    </div>
                </Card>

                {/* Gaps & Recommendations */}
                <div className="space-y-6">
                    <Card className="p-8 bg-red-600/5 border-red-500/20">
                        <h2 className="text-xs font-black uppercase tracking-widest text-red-400 mb-6 flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4" /> Top Skill Gaps
                        </h2>
                        <ul className="space-y-4">
                            {topGaps.map((gap, i) => (
                                <li key={i} className="flex items-center justify-between p-4 bg-black/40 rounded-xl border border-white/5 group hover:border-red-500/30 transition-all">
                                    <span className="text-white font-bold uppercase text-xs tracking-wider">{gap}</span>
                                    <div className="flex items-center gap-2 text-red-400 text-[10px] font-black uppercase">
                                        Critical Gap <ArrowRight className="w-3 h-3" />
                                    </div>
                                </li>
                            ))}
                            {topGaps.length === 0 && (
                                <div className="text-center py-4">
                                    <CheckCircle2 className="w-8 h-8 text-green-400 mx-auto mb-2" />
                                    <p className="text-xs text-gray-400 font-bold uppercase italic">Full Alignment Achieved!</p>
                                </div>
                            )}
                        </ul>
                    </Card>

                    <Card className="p-8 bg-primary-600/5 border-primary-500/20">
                        <h2 className="text-xs font-black uppercase tracking-widest text-primary-400 mb-6">Execution Strategy</h2>
                        <div className="space-y-4 text-sm text-gray-400 font-medium">
                            <p>1. Target the identified gaps by starting small projects.</p>
                            <p>2. Get skill endorsements via the Alumni Network.</p>
                            <p>3. Use the Resume Optimizer to highlight any relevant academic coursework.</p>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
};

export default SkillGapAnalytics;
