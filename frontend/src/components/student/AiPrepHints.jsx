import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle2, AlertCircle, Lightbulb, ChevronRight, Loader2, Bot } from 'lucide-react';
import axios from '../../lib/axios';
import Card from '../ui/Card';
import Button from '../ui/Button';

const AiPrepHints = ({ interviewId, onStartChat }) => {
    const [hints, setHints] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchHints = async () => {
            try {
                const response = await axios.get(`/ai/interview/${interviewId}/prep`);
                setHints(response.data);
            } catch (err) {
                setError('Failed to load preparation hints');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        if (interviewId) fetchHints();
    }, [interviewId]);

    if (loading) {
        return (
            <div className="p-12 text-center flex flex-col items-center gap-4 bg-slate-900/50 rounded-3xl border border-white/5">
                <Loader2 className="w-8 h-8 text-primary-400 animate-spin" />
                <p className="text-gray-400 font-medium">Analyzing job description and your profile...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="p-8 text-center bg-red-500/10 rounded-3xl border border-red-500/20">
                <AlertCircle className="w-8 h-8 text-red-400 mx-auto mb-3" />
                <p className="text-red-400 font-medium">{error}</p>
                <Button variant="ghost" size="sm" className="mt-4" onClick={() => window.location.reload()}>Try Again</Button>
            </div>
        );
    }

    const sections = [
        { title: 'Technical Focus', items: hints.technicalQuestions, icon: CheckCircle2, color: 'text-blue-400', bgColor: 'bg-blue-500/10' },
        { title: 'Behavioral Skills', items: hints.behavioralQuestions, icon: Bot, color: 'text-purple-400', bgColor: 'bg-purple-500/10' },
        { title: 'Pro Tips', items: hints.keyTips, icon: Lightbulb, color: 'text-amber-400', bgColor: 'bg-amber-500/10' },
    ];

    return (
        <Card className="p-8 bg-slate-900 border-primary-500/20 shadow-2xl overflow-hidden relative group">
            <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
                <Sparkles className="w-32 h-32 text-primary-400" />
            </div>

            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                    <div className="p-3 bg-primary-600 rounded-2xl">
                        <Bot className="w-6 h-6 text-white" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-white italic uppercase tracking-tight">AI Prep Intelligence</h2>
                        <p className="text-gray-400 text-sm font-medium">{hints.roleContext}</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    {sections.map((section, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="space-y-4"
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <div className={`p-1.5 rounded-lg ${section.bgColor} ${section.color}`}>
                                    <section.icon className="w-4 h-4" />
                                </div>
                                <h3 className={`font-bold text-xs uppercase tracking-widest ${section.color}`}>{section.title}</h3>
                            </div>
                            <ul className="space-y-3">
                                {section.items.map((item, i) => (
                                    <li key={i} className="flex gap-2 text-sm text-gray-400 leading-relaxed group/item">
                                        <ChevronRight className="w-4 h-4 text-slate-600 mt-0.5 shrink-0 group-hover/item:text-primary-400 transition-colors" />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-2 text-xs text-slate-500 italic">
                        <AlertCircle className="w-4 h-4" />
                        Hints are generated based on job requirements and your current skill profile.
                    </div>
                    <Button
                        variant="primary"
                        size="lg"
                        className="w-full md:w-auto px-10 rounded-2xl group shadow-glow"
                        onClick={onStartChat}
                        icon={Sparkles}
                    >
                        Launch Interactive Coach
                    </Button>
                </div>
            </div>
        </Card>
    );
};

export default AiPrepHints;
