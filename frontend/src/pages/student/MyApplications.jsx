import { useNavigate } from 'react-router-dom';
import { useApplications } from '../../hooks/useApplications';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import OfferLetterView from '../../components/student/OfferLetterView';
import ResumeOptimizer from '../../components/student/ResumeOptimizer';
import { useState, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { X, Clock, Eye, CheckCircle, XCircle, FileSignature, Briefcase, Sparkles, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const STATUS_CONFIG = {
    APPLIED: {
        label: 'Applied',
        icon: Clock,
        className: 'bg-blue-500/20 text-blue-400 border border-blue-500/30',
    },
    UNDER_REVIEW: {
        label: 'Under Review',
        icon: Eye,
        className: 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
    },
    ACCEPTED: {
        label: 'Accepted',
        icon: CheckCircle,
        className: 'bg-green-500/20 text-green-400 border border-green-500/30',
    },
    SELECTED: {
        label: 'Selected',
        icon: CheckCircle,
        className: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30',
    },
    REJECTED: {
        label: 'Rejected',
        icon: XCircle,
        className: 'bg-red-500/20 text-red-400 border border-red-500/30',
    },
    OFFERED: {
        label: 'Offer Received',
        icon: FileSignature,
        className: 'bg-purple-500/20 text-purple-400 border border-purple-500/30',
    },
    OFFER_ACCEPTED: {
        label: 'Offer Accepted',
        icon: CheckCircle,
        className: 'bg-teal-500/20 text-teal-400 border border-teal-500/30',
    },
    OFFER_REJECTED: {
        label: 'Offer Rejected',
        icon: XCircle,
        className: 'bg-rose-500/20 text-rose-400 border border-rose-500/30',
    },
};

const StatusBadge = ({ status }) => {
    const config = STATUS_CONFIG[status] || STATUS_CONFIG['APPLIED'];
    const Icon = config.icon;
    return (
        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${config.className}`}>
            <Icon className="w-3 h-3" />
            {config.label}
        </span>
    );
};

const MyApplications = () => {
    const navigate = useNavigate();
    const { data: applications, isLoading } = useApplications();
    const [selectedAppId, setSelectedAppId] = useState(null);
    const [isOfferModalOpen, setIsOfferModalOpen] = useState(false);
    const [analysisAppId, setAnalysisAppId] = useState(null);
    const [isAnalysisOpen, setIsAnalysisOpen] = useState(false);

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-primary-400" />
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-3xl font-bold text-white mb-2">My Applications</h1>
                <p className="text-gray-400">Track the status of all your job applications</p>
            </motion.div>

            {/* Summary Strip */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
            >
                {[
                    { label: 'Total', value: applications?.length || 0, color: 'from-purple-500 to-pink-500' },
                    { label: 'Under Review', value: applications?.filter(a => a.status === 'UNDER_REVIEW' || a.status === 'SHORTLISTED').length || 0, color: 'from-yellow-500 to-amber-500' },
                    { label: 'Accepted', value: applications?.filter(a => a.status === 'ACCEPTED' || a.status === 'SELECTED' || a.status.startsWith('OFFER')).length || 0, color: 'from-green-500 to-emerald-500' },
                    { label: 'Rejected', value: applications?.filter(a => a.status === 'REJECTED').length || 0, color: 'from-red-500 to-rose-500' },
                ].map(stat => (
                    <div key={stat.label} className="glass p-4 rounded-xl relative overflow-hidden">
                        <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-5`} />
                        <p className="text-gray-400 text-xs uppercase tracking-wide">{stat.label}</p>
                        <h3 className="text-3xl font-bold text-white mt-1">{stat.value}</h3>
                    </div>
                ))}
            </motion.div>

            {/* Applications List */}
            {applications?.length === 0 ? (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center py-20 glass rounded-xl"
                >
                    <Briefcase className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-white mb-2">No Applications Yet</h3>
                    <p className="text-gray-400 mb-6">Start applying for jobs to track your progress here</p>
                    <Button onClick={() => navigate('/student/jobs')}>Browse Jobs</Button>
                </motion.div>
            ) : (
                <Card className="overflow-hidden">
                    <div className="p-5 border-b border-white/10">
                        <h2 className="text-lg font-semibold text-white">All Applications ({applications?.length || 0})</h2>
                    </div>
                    <div className="divide-y divide-white/5">
                        {applications?.map((app, index) => (
                            <motion.div
                                key={app.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.04 }}
                                className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 hover:bg-white/3 transition-colors"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="p-2.5 rounded-lg bg-white/5 border border-white/10 flex-shrink-0">
                                        <Briefcase className="w-5 h-5 text-primary-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold text-white">
                                            {app.job?.title || 'Job'}
                                        </h3>
                                        <p className="text-sm text-gray-400">
                                            {app.job?.companyName || 'Company'}
                                            {app.job?.location && ` · ${app.job.location}`}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">
                                            {app.appliedAt || app.createdAt
                                                ? `Applied on ${new Date(app.appliedAt || app.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}`
                                                : 'Recently applied'
                                            }
                                        </p>
                                        <div className="flex flex-wrap gap-2 mt-4">
                                            {app.aiMatchScore != null && (
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    icon={Sparkles}
                                                    onClick={() => {
                                                        setAnalysisAppId(app.id);
                                                        setIsAnalysisOpen(true);
                                                    }}
                                                    className="text-primary-400 border border-primary-500/20 bg-primary-500/5 hover:bg-primary-500/10"
                                                >
                                                    AI Review
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 md:flex-shrink-0">
                                    <StatusBadge status={app.status} />
                                    {app.status.startsWith('OFFER') && (
                                        <Button
                                            size="sm"
                                            variant="primary"
                                            icon={FileSignature}
                                            className="bg-purple-600 hover:bg-purple-700 text-white"
                                            onClick={() => {
                                                setSelectedAppId(app.id);
                                                setIsOfferModalOpen(true);
                                            }}
                                        >
                                            View Offer
                                        </Button>
                                    )}
                                    <Button
                                        size="sm"
                                        variant="ghost"
                                        onClick={() => navigate(`/student/jobs/${app.job?.id}`)}
                                    >
                                        View Job
                                    </Button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </Card>
            )}

            {/* AI Analysis Modal */}
            <Transition appear show={isAnalysisOpen} as={Fragment}>
                <Dialog as="div" className="relative z-50" onClose={() => setIsAnalysisOpen(false)}>
                    <Transition.Child as={Fragment}>
                        <div className="fixed inset-0 bg-black/80 backdrop-blur-md" />
                    </Transition.Child>
                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4">
                            <Dialog.Panel className="w-full max-w-4xl transform transition-all">
                                <Card className="p-8 relative bg-gray-900 border-white/10 shadow-2xl overflow-hidden">
                                    <div className="absolute top-0 right-0 p-4 z-10">
                                        <button
                                            onClick={() => setIsAnalysisOpen(false)}
                                            className="p-2 text-gray-400 hover:text-white transition-colors bg-white/5 rounded-full"
                                        >
                                            <X className="w-5 h-5" />
                                        </button>
                                    </div>
                                    <ResumeOptimizer applicationId={analysisAppId} />
                                </Card>
                            </Dialog.Panel>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            {/* Offer Letter Modal */}
            <OfferLetterView
                isOpen={isOfferModalOpen}
                onClose={() => {
                    setIsOfferModalOpen(false);
                    setSelectedAppId(null);
                }}
                applicationId={selectedAppId}
            />
        </div>
    );
};

export default MyApplications;
