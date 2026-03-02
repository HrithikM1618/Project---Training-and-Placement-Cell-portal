import { useQuery } from '@tanstack/react-query';
import { Sparkles, CheckCircle2, AlertTriangle, Lightbulb, ArrowRight } from 'lucide-react';
import axios from '../../lib/axios';
import Card from '../ui/Card';

const ResumeOptimizer = ({ applicationId }) => {
    const { data: analysis, isLoading } = useQuery({
        queryKey: ['match-analysis', applicationId],
        queryFn: async () => {
            const res = await axios.get(`/ai/application/${applicationId}/analysis`);
            return res.data;
        }
    });

    if (isLoading) return <div className="animate-pulse space-y-4">
        <div className="h-10 bg-white/5 rounded-lg w-1/3"></div>
        <div className="h-40 bg-white/5 rounded-xl"></div>
    </div>;

    if (!analysis) return null;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3 mb-2">
                <Sparkles className="w-6 h-6 text-primary-400" />
                <h2 className="text-xl font-bold text-white tracking-tight">AI Resume Optimizer</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Match Score & Analysis */}
                <Card className="p-6 bg-gradient-to-br from-primary-500/10 to-transparent border-primary-500/20">
                    <div className="text-center mb-6">
                        <p className="text-gray-400 text-sm uppercase tracking-wider font-semibold mb-2">Overall Match</p>
                        <div className="text-5xl font-extrabold text-primary-400 mb-2">{analysis.score}%</div>
                        <div className="w-full bg-white/10 rounded-full h-2 max-w-[200px] mx-auto overflow-hidden">
                            <div
                                className="bg-primary-500 h-full transition-all duration-1000"
                                style={{ width: `${analysis.score}%` }}
                            />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <h3 className="text-sm font-bold text-gray-300 flex items-center gap-2">
                            <CheckCircle2 className="w-4 h-4 text-green-400" />
                            Core Strengths
                        </h3>
                        <div className="flex flex-wrap gap-2">
                            {(analysis.strengths || []).slice(0, 8).map(s => (
                                <span key={s} className="px-3 py-1 bg-green-500/10 text-green-400 text-xs rounded-full border border-green-500/20">
                                    {s}
                                </span>
                            ))}
                        </div>
                    </div>
                </Card>

                {/* Gaps & Recommendations */}
                <Card className="p-6 bg-gradient-to-br from-amber-500/10 to-transparent border-amber-500/20">
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-sm font-bold text-gray-300 flex items-center gap-2 mb-3">
                                <AlertTriangle className="w-4 h-4 text-amber-400" />
                                Critical Gaps
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {(analysis.gaps || []).map(g => (
                                    <span key={g} className="px-3 py-1 bg-amber-500/10 text-amber-400 text-xs rounded-full border border-amber-500/20">
                                        {g}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="pt-4 border-t border-white/5">
                            <h3 className="text-sm font-bold text-gray-300 flex items-center gap-2 mb-3">
                                <Lightbulb className="w-4 h-4 text-primary-400" />
                                Quick Tips
                            </h3>
                            <div className="space-y-3">
                                {(analysis.suggestions || []).map((s, idx) => (
                                    <div key={idx} className="flex gap-3 text-sm text-gray-400 leading-relaxed">
                                        <ArrowRight className="w-4 h-4 text-primary-500 mt-0.5 shrink-0" />
                                        <span>{s}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

export default ResumeOptimizer;
