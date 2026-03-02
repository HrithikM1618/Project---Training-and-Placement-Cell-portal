import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, X, Clock, Loader2, Mail, User, FileText, Star, ExternalLink, Sparkles, MessageCircle, FileSignature } from 'lucide-react';
import axios from '../../lib/axios';
import { useChatStore } from '../../store/chatStore';
import { useAiRanking } from '../../hooks/useAiRanking';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import ScheduleInterviewModal from '../../components/company/ScheduleInterviewModal';
import GenerateOfferModal from '../../components/company/GenerateOfferModal';
import toast from 'react-hot-toast';
import { Info, Award, TrendingUp } from 'lucide-react';

const STATUS_STYLES = {
    APPLIED: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    UNDER_REVIEW: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    SELECTED: 'bg-green-500/20 text-green-400 border-green-500/30',
    ACCEPTED: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
    REJECTED: 'bg-red-500/20 text-red-400 border-red-500/30',
    OFFERED: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    OFFER_ACCEPTED: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
    OFFER_REJECTED: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
};

const JobApplications = () => {
    const { jobId } = useParams();
    const navigate = useNavigate();
    const queryClient = useQueryClient();
    const { openChat } = useChatStore();

    // Modal state
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedApp, setSelectedApp] = useState(null);
    const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
    const [selectedOfferApp, setSelectedOfferApp] = useState(null);

    const { data: applications, isLoading } = useQuery({
        queryKey: ['job-applications', jobId],
        queryFn: async () => {
            const response = await axios.get(`/applications/job/${jobId}`);
            return response.data;
        }
    });

    const { data: rankedData, refetch: runRanking, isFetching: isRanking } = useAiRanking(jobId);

    // Merge ranked data into applications if available
    const processedApplications = applications?.map(app => {
        const ranking = rankedData?.find(r => r.applicationId === app.id);
        if (ranking) {
            return {
                ...app,
                smartRank: ranking.totalRankedScore,
                justification: ranking.justification,
                endorsementCount: ranking.endorsementCount,
                topStrengths: ranking.topStrengths
            };
        }
        // Fallback to basic frontend rank if backend rank hasn't been run
        const aiMatch = app.aiMatchScore || 0;
        const assessment = app.assessmentScore || 0;
        const cgpa = app.student?.studentProfile?.cgpa ? (app.student.studentProfile.cgpa / 10) * 100 : 0;
        const rank = Math.round((aiMatch * 0.5) + (assessment * 0.3) + (cgpa * 0.2));
        return { ...app, smartRank: rank };
    }).sort((a, b) => b.smartRank - a.smartRank);

    const updateStatusMutation = useMutation({
        mutationFn: async ({ id, status }) => {
            await axios.put(`/applications/${id}/status`, { status });
        },
        onSuccess: (_, vars) => {
            queryClient.invalidateQueries(['job-applications', jobId]);
            toast.success(`Application marked as ${vars.status.toLowerCase().replace('_', ' ')}`);
        },
        onError: () => {
            toast.error('Failed to update status');
        }
    });


    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-primary-400" />
            </div>
        );
    }

    // Group by status using processed data
    const applied = processedApplications?.filter(a => a.status === 'APPLIED') || [];
    const underReview = processedApplications?.filter(a => a.status === 'UNDER_REVIEW' || a.status === 'SHORTLISTED') || [];
    const selected = processedApplications?.filter(a => a.status === 'SELECTED' || a.status === 'ACCEPTED' || a.status.startsWith('OFFER')) || [];
    const rejected = processedApplications?.filter(a => a.status === 'REJECTED') || [];

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Button variant="ghost" className="mb-6" icon={ArrowLeft} onClick={() => navigate('/company/dashboard')}>
                Back to Dashboard
            </Button>

            <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">
                        Applications
                        <span className="ml-2 text-xs font-bold uppercase tracking-widest bg-primary-500/20 text-primary-400 px-2 py-0.5 rounded border border-primary-500/20">
                            Shortlist Assistant
                        </span>
                    </h1>
                    <p className="text-gray-400 text-sm">Candidates prioritized by fit, skills, and performance</p>
                </div>
                <div className="flex gap-4">
                    <Button
                        variant="secondary"
                        size="sm"
                        className="glass shadow-glow-primary border-primary-500/30 text-primary-400"
                        icon={TrendingUp}
                        loading={isRanking}
                        onClick={() => runRanking()}
                    >
                        Run Smart Ranking
                    </Button>
                </div>
                {/* Summary badges */}
                <div className="flex gap-3 flex-wrap">
                    {[
                        { label: 'New', count: applied.length, color: 'bg-blue-500/20 text-blue-400' },
                        { label: 'Reviewing', count: underReview.length, color: 'bg-yellow-500/20 text-yellow-400' },
                        { label: 'Selected', count: selected.length, color: 'bg-green-500/20 text-green-400' },
                        { label: 'Rejected', count: rejected.length, color: 'bg-red-500/20 text-red-400' },
                    ].map(s => (
                        <span key={s.label} className={`px-3 py-1 rounded-full text-xs font-semibold ${s.color}`}>
                            {s.label}: {s.count}
                        </span>
                    ))}
                </div>
            </div>

            <div className="space-y-4">
                {processedApplications?.length === 0 ? (
                    <Card className="text-center py-12">
                        <User className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                        <p className="text-gray-400">No applications received yet.</p>
                    </Card>
                ) : (
                    processedApplications?.map((app, index) => (
                        <motion.div
                            key={app.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.04 }}
                        >
                            <Card className="overflow-hidden border-white/5 bg-white/3 hover:bg-white/5 transition-all">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    {/* Left: Candidate info */}
                                    <div className="flex items-start gap-4">
                                        <div className="relative">
                                            <div className="p-3 rounded-full bg-gradient-to-br from-primary-600/20 to-secondary-600/20 border border-white/10 flex-shrink-0">
                                                <User className="w-6 h-6 text-primary-400" />
                                            </div>
                                            {index < 3 && (
                                                <div className="absolute -top-1 -right-1 bg-amber-500 rounded-full p-1 border-2 border-gray-900 shadow-xl">
                                                    <Star className="w-2.5 h-2.5 text-white" fill="white" />
                                                </div>
                                            )}
                                        </div>
                                        <div className="min-w-0">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h3 className="font-semibold text-white text-lg leading-tight">
                                                    {app.student?.name}
                                                </h3>
                                                <div className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${app.smartRank > 80 ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' : 'bg-white/5 text-gray-400 border-white/10'
                                                    }`}>
                                                    Smart Rank: {app.smartRank}
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-2 text-gray-400 text-sm mt-1">
                                                <Mail className="w-3 h-3 flex-shrink-0" />
                                                <span className="truncate">{app.student?.email}</span>
                                            </div>

                                            {/* Student profile details */}
                                            <div className="flex flex-wrap items-center gap-3 mt-2">
                                                {app.student?.studentProfile?.cgpa && (
                                                    <span className="flex items-center gap-1 text-xs text-amber-400">
                                                        <Star className="w-3 h-3" />
                                                        CGPA: {app.student.studentProfile.cgpa}
                                                    </span>
                                                )}
                                                {app.student?.studentProfile?.education && (
                                                    <span className="text-xs text-gray-400">
                                                        🎓 {app.student.studentProfile.education}
                                                    </span>
                                                )}
                                                {app.student?.studentProfile?.resumeUrl && (
                                                    <a
                                                        href={app.student.studentProfile.resumeUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="flex items-center gap-1 text-xs text-primary-400 hover:text-primary-300 transition-colors"
                                                    >
                                                        <FileText className="w-3 h-3" />
                                                        Resume <ExternalLink className="w-2.5 h-2.5" />
                                                    </a>
                                                )}
                                            </div>

                                            <div className="flex items-center gap-1.5 mt-3 bg-gradient-to-r from-primary-500/10 to-secondary-500/10 px-3 py-2 rounded-xl border border-white/5 w-fit">
                                                <Sparkles className="w-4 h-4 text-primary-400" />
                                                <span className="text-sm font-medium text-gray-200">
                                                    Score: {app.smartRank}%
                                                </span>
                                                {app.justification && (
                                                    <div className="group relative ml-2">
                                                        <Info className="w-4 h-4 text-gray-500 cursor-help" />
                                                        <div className="absolute bottom-full left-0 mb-2 w-64 p-3 bg-gray-900 border border-white/10 rounded-xl shadow-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                                                            <p className="text-xs text-primary-400 font-bold mb-1 italic group-hover:block">AI Reasoning:</p>
                                                            <p className="text-xs text-gray-300 leading-relaxed">{app.justification}</p>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>

                                            {/* Endorsement badge */}
                                            {app.endorsementCount > 0 && (
                                                <div className="flex items-center gap-1.5 mt-2 px-2 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-500 w-fit">
                                                    <Award className="w-3 h-3" />
                                                    <span className="text-[10px] font-bold uppercase tracking-wider">{app.endorsementCount} Alumni Endorsements</span>
                                                </div>
                                            )}

                                            {/* Skills chips */}
                                            {app.student?.studentProfile?.skills && (
                                                <div className="flex flex-wrap gap-1.5 mt-3">
                                                    {app.student.studentProfile.skills.split(',').slice(0, 5).map(skill => (
                                                        <span
                                                            key={skill}
                                                            className="px-2 py-0.5 rounded text-[10px] bg-white/5 border border-white/10 text-gray-400"
                                                        >
                                                            {skill.trim()}
                                                        </span>
                                                    ))}
                                                </div>
                                            )}

                                            <p className="text-[10px] text-gray-500 mt-3">
                                                Applied on {new Date(app.appliedAt).toLocaleDateString('en-IN', {
                                                    day: 'numeric', month: 'short', year: 'numeric'
                                                })}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Right: Status + Actions */}
                                    <div className="flex items-center gap-3 flex-shrink-0 flex-wrap">
                                        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${STATUS_STYLES[app.status] || STATUS_STYLES['APPLIED']}`}>
                                            {app.status.replace('_', ' ')}
                                        </span>

                                        <div className="flex gap-2 flex-wrap">
                                            {app.status === 'APPLIED' && (
                                                <Button
                                                    size="sm"
                                                    variant="secondary"
                                                    icon={Clock}
                                                    onClick={() => updateStatusMutation.mutate({ id: app.id, status: 'SHORTLISTED' })}
                                                    disabled={updateStatusMutation.isPending}
                                                >
                                                    Shortlist
                                                </Button>
                                            )}
                                            {(app.status === 'APPLIED' || app.status === 'SHORTLISTED' || app.status === 'UNDER_REVIEW') && (
                                                <>
                                                    <Button
                                                        size="sm"
                                                        variant="success"
                                                        icon={Check}
                                                        onClick={() => updateStatusMutation.mutate({ id: app.id, status: 'ACCEPTED' })}
                                                        disabled={updateStatusMutation.isPending}
                                                    >
                                                        Accept
                                                    </Button>
                                                    <Button
                                                        size="sm"
                                                        variant="danger"
                                                        icon={X}
                                                        onClick={() => updateStatusMutation.mutate({ id: app.id, status: 'REJECTED' })}
                                                        disabled={updateStatusMutation.isPending}
                                                    >
                                                        Reject
                                                    </Button>
                                                </>
                                            )}

                                            {/* Schedule Interview button */}
                                            {(app.status === 'SHORTLISTED' || app.status === 'UNDER_REVIEW' || app.status === 'ACCEPTED' || app.status === 'SELECTED') && (
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    className="border border-white/20"
                                                    onClick={() => {
                                                        setSelectedApp(app);
                                                        setIsModalOpen(true);
                                                    }}
                                                >
                                                    Schedule Interview
                                                </Button>
                                            )}

                                            {/* Message Student Button */}
                                            <Button
                                                size="sm"
                                                variant="outline"
                                                icon={MessageCircle}
                                                onClick={() => openChat({ id: app.student.id, name: app.student.name, role: 'STUDENT' })}
                                            >
                                                Message
                                            </Button>
                                        </div>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))
                )}
            </div>

            {/* Render the Modal */}
            <ScheduleInterviewModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setSelectedApp(null);
                }}
                application={selectedApp}
            />

            <GenerateOfferModal
                isOpen={isOfferModalOpen}
                onClose={() => {
                    setIsOfferModalOpen(false);
                    setSelectedOfferApp(null);
                }}
                application={selectedOfferApp}
            />
        </div>
    );
};

export default JobApplications;
