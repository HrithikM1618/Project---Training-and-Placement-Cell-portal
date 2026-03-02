import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
    ArrowLeft, MapPin, DollarSign, Calendar, Building2,
    BookOpen, Loader2, CheckCircle, Clock, Users, FileSearch, MessageSquare
} from 'lucide-react';
import { useJob, useJobPrediction } from '../../hooks/useJobs';
import { useApplications, useApplyJob } from '../../hooks/useApplications';
import { useAtsScore } from '../../hooks/useAtsScore';
import { useChatStore } from '../../store/chatStore';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import ProbabilityChart from '../../components/student/ProbabilityChart';
import SkillRoadmap from '../../components/student/SkillRoadmap';
import AtsScoreModal from '../../components/student/AtsScoreModal';

const InfoRow = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3">
        <div className="p-2 rounded-lg bg-white/5 mt-0.5">
            <Icon className="w-4 h-4 text-primary-400" />
        </div>
        <div>
            <p className="text-xs text-gray-500 uppercase tracking-wide">{label}</p>
            <p className="text-white font-medium">{value || 'Not specified'}</p>
        </div>
    </div>
);

const JobDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: job, isLoading, isError } = useJob(id);
    const { data: prediction, isLoading: predictionLoading } = useJobPrediction(id);
    const { data: applications } = useApplications();
    const applyMutation = useApplyJob();
    const { openChat } = useChatStore();

    const [isAtsModalOpen, setIsAtsModalOpen] = useState(false);
    const { data: atsData, isLoading: atsLoading, refetch: fetchAtsScore } = useAtsScore(id);

    const handleOpenAtsModal = () => {
        setIsAtsModalOpen(true);
        fetchAtsScore();
    };

    const alreadyApplied = applications?.some(app => app.job?.id === Number(id));
    const isDeadlinePast = job?.deadline && new Date(job.deadline) < new Date();

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-primary-400" />
            </div>
        );
    }

    if (isError || !job) {
        return (
            <div className="min-h-screen flex items-center justify-center text-center">
                <div>
                    <h2 className="text-2xl font-bold text-white mb-2">Job Not Found</h2>
                    <p className="text-gray-400 mb-6">This job posting may have been removed.</p>
                    <Button icon={ArrowLeft} onClick={() => navigate('/student/jobs')}>Back to Jobs</Button>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Button
                variant="ghost"
                className="mb-6"
                icon={ArrowLeft}
                onClick={() => navigate('/student/jobs')}
            >
                Back to Jobs
            </Button>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6"
            >
                {/* Header */}
                <Card className="p-8">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                        <div className="flex items-start gap-4">
                            <div className="p-4 rounded-xl bg-gradient-to-br from-primary-600/20 to-secondary-600/20 border border-white/10">
                                <Building2 className="w-8 h-8 text-primary-400" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-white mb-1">{job.title}</h1>
                                <p className="text-lg text-primary-400 font-medium">{job.companyName || 'Company'}</p>
                                <div className="flex items-center gap-2 mt-2">
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${job.status === 'OPEN'
                                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                                        : 'bg-red-500/20 text-red-400 border border-red-500/30'
                                        }`}>
                                        {job.status}
                                    </span>
                                    {alreadyApplied && (
                                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-400 border border-blue-500/30 flex items-center gap-1">
                                            <CheckCircle className="w-3 h-3" /> Applied
                                        </span>
                                    )}
                                </div>
                            </div>
                        </div>

                        <div className="flex-shrink-0 flex flex-col sm:flex-row gap-3">
                            {job?.companyId && (
                                <Button
                                    className="w-full sm:w-auto"
                                    variant="outline"
                                    icon={MessageSquare}
                                    onClick={() => openChat({ id: job.companyId, name: job.companyName, role: 'COMPANY' })}
                                >
                                    Message
                                </Button>
                            )}
                            <Button
                                className="w-full sm:w-auto"
                                variant="outline"
                                icon={FileSearch}
                                onClick={handleOpenAtsModal}
                            >
                                ATS Check
                            </Button>
                            <Button
                                className="w-full sm:w-auto"
                                variant={alreadyApplied || isDeadlinePast ? 'secondary' : 'primary'}
                                disabled={alreadyApplied || isDeadlinePast || job.status !== 'OPEN'}
                                loading={applyMutation.isPending}
                                icon={alreadyApplied ? CheckCircle : Users}
                                onClick={() => !alreadyApplied && applyMutation.mutate(Number(id))}
                            >
                                {alreadyApplied ? 'Already Applied' : isDeadlinePast ? 'Deadline Passed' : 'Apply Now'}
                            </Button>
                        </div>
                    </div>
                </Card>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card className="p-6 space-y-5">
                        <h2 className="text-base font-semibold text-white border-b border-white/10 pb-3">
                            Job Details
                        </h2>
                        <InfoRow icon={MapPin} label="Location" value={job.location} />
                        <InfoRow
                            icon={DollarSign}
                            label="Salary"
                            value={job.salary ? `₹${Number(job.salary).toLocaleString()} per annum` : null}
                        />
                        <InfoRow
                            icon={Calendar}
                            label="Application Deadline"
                            value={job.deadline ? new Date(job.deadline).toLocaleDateString('en-IN', {
                                day: 'numeric', month: 'long', year: 'numeric'
                            }) : null}
                        />
                        <InfoRow
                            icon={Clock}
                            label="Posted On"
                            value={job.createdAt ? new Date(job.createdAt).toLocaleDateString('en-IN', {
                                day: 'numeric', month: 'long', year: 'numeric'
                            }) : null}
                        />
                        {job.allowedCourses?.length > 0 && (
                            <InfoRow
                                icon={BookOpen}
                                label="Eligible Courses"
                                value={job.allowedCourses.join(', ')}
                            />
                        )}
                    </Card>

                    <Card className="p-6">
                        <h2 className="text-base font-semibold text-white border-b border-white/10 pb-3 mb-4">
                            Requirements
                        </h2>
                        <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                            {job.requirements || 'No specific requirements listed.'}
                        </p>
                    </Card>
                </div>

                {/* Description */}
                <Card className="p-6">
                    <h2 className="text-base font-semibold text-white border-b border-white/10 pb-3 mb-4">
                        Job Description
                    </h2>
                    <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap">
                        {job.description || 'No description provided.'}
                    </p>
                </Card>

                {/* AI Predictive Analytics */}
                {!alreadyApplied && job.status === 'OPEN' && !predictionLoading && prediction && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    >
                        <div className="md:col-span-1 h-72">
                            <ProbabilityChart
                                score={prediction.probabilityScore}
                                category={prediction.category}
                            />
                        </div>
                        <div className="md:col-span-2 h-72">
                            <SkillRoadmap
                                matchedSkills={prediction.matchedSkills || []}
                                missingSkills={prediction.missingSkills || []}
                                roadmapSteps={prediction.skillRoadmap || []}
                            />
                        </div>
                    </motion.div>
                )}

                {/* Bottom Apply CTA */}
                {!alreadyApplied && job.status === 'OPEN' && !isDeadlinePast && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="flex justify-center gap-4"
                    >
                        <Button
                            size="lg"
                            variant="outline"
                            icon={FileSearch}
                            onClick={handleOpenAtsModal}
                        >
                            Check ATS Score
                        </Button>
                        <Button
                            size="lg"
                            icon={Users}
                            loading={applyMutation.isPending}
                            onClick={() => applyMutation.mutate(Number(id))}
                        >
                            Apply for this Position
                        </Button>
                    </motion.div>
                )}
            </motion.div>

            {/* Modals */}
            <AtsScoreModal
                isOpen={isAtsModalOpen}
                onClose={() => setIsAtsModalOpen(false)}
                atsData={atsData}
                isLoading={atsLoading}
            />
        </div>
    );
};

export default JobDetail;
