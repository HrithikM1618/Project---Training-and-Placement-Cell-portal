import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import useAuthStore from '../../store/authStore';
import { useJobs } from '../../hooks/useJobs';
import { useApplications, useApplyJob } from '../../hooks/useApplications';
import { useStudentProfile } from '../../hooks/useProfile';
import JobCard from '../../components/student/JobCard';
import ApplicationCard from '../../components/student/ApplicationCard';
import Button from '../../components/ui/Button';
import { Loader2, TrendingUp, Briefcase, CheckCircle, Clock, ArrowRight } from 'lucide-react';

const StudentDashboard = () => {
    const { user } = useAuthStore();
    const navigate = useNavigate();
    const { data: jobs, isLoading: jobsLoading } = useJobs();
    const { data: applications, isLoading: appsLoading } = useApplications();
    const { data: profile } = useStudentProfile();
    const applyMutation = useApplyJob();

    if (jobsLoading || appsLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-primary-400" />
            </div>
        );
    }

    // Calculate stats
    const stats = [
        {
            label: 'Jobs Applied',
            value: applications?.length || 0,
            icon: Briefcase,
            color: 'from-blue-500 to-cyan-500',
        },
        {
            label: 'Pending Review',
            value: applications?.filter(app => app.status === 'APPLIED' || app.status === 'UNDER_REVIEW').length || 0,
            icon: Clock,
            color: 'from-yellow-500 to-amber-500',
        },
        {
            label: 'Selected',
            value: applications?.filter(app => app.status === 'SELECTED' || app.status === 'ACCEPTED').length || 0,
            icon: CheckCircle,
            color: 'from-green-500 to-emerald-500',
        },
        {
            label: 'Active Roles',
            value: jobs?.filter(j => j.status === 'OPEN').length || 0,
            icon: TrendingUp,
            color: 'from-purple-500 to-pink-500',
        }
    ];

    const handleApply = (jobId) => {
        applyMutation.mutate(jobId);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Welcome Section */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8"
            >
                <h1 className="text-3xl font-bold text-white mb-2">
                    Welcome back, <span className="gradient-text">{user?.name || user?.email}</span>
                </h1>
                <p className="text-gray-400">Here&apos;s what&apos;s happening with your job search</p>
            </motion.div>

            {/* Career Readiness & Stats Section */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
                {/* Readiness Score Card */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    className="lg:col-span-1 glass p-6 rounded-[2rem] bg-gradient-to-br from-indigo-900/40 to-slate-900 border-2 border-primary-500/20 shadow-2xl relative overflow-hidden group"
                >
                    <div className="relative z-10 flex flex-col h-full justify-between">
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <TrendingUp className="w-5 h-5 text-primary-400" />
                                <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Readiness Score</h3>
                            </div>
                            <div className="flex items-end gap-2 mb-2">
                                <span className="text-6xl font-black italic text-white tracking-tighter">
                                    {Math.min(100, Math.round((applications?.length || 0) * 10 + (profile?.cgpa || 0) * 5 + (profile?.skills?.length || 0) * 2))}
                                </span>
                                <span className="text-xl font-black text-primary-400 mb-2">/100</span>
                            </div>
                            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden mb-4">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${Math.min(100, (applications?.length || 0) * 10 + (profile?.cgpa || 0) * 5 + (profile?.skills?.length || 0) * 2)}%` }}
                                    className="h-full bg-gradient-to-r from-primary-500 to-indigo-500 shadow-glow-sm"
                                />
                            </div>
                        </div>
                        <p className="text-[10px] font-bold text-slate-500 uppercase leading-relaxed">
                            Based on your {applications?.length || 0} applications, {profile?.skills?.length || 0} skills, and assessment metrics.
                        </p>
                    </div>
                    {/* Background decoration */}
                    <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary-600/10 blur-3xl rounded-full" />
                </motion.div>

                {/* Stats Grid */}
                <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + (index * 0.1) }}
                            className="glass p-6 rounded-2xl relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300 border border-white/5"
                        >
                            <div className={`absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity bg-gradient-to-br ${stat.color} rounded-bl-3xl`}>
                                <stat.icon className="w-12 h-12 text-white" />
                            </div>
                            <div className="relative z-10">
                                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
                                <h3 className="text-3xl font-black text-white mt-1 italic tracking-tighter">{stat.value}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Applications - Takes up 1 column */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-white">Recent Applications</h2>
                        <Button
                            size="sm"
                            variant="ghost"
                            icon={ArrowRight}
                            onClick={() => navigate('/student/applications')}
                        >
                            View All
                        </Button>
                    </div>
                    <div className="space-y-4">
                        {applications?.length === 0 ? (
                            <p className="text-gray-400">No applications yet.</p>
                        ) : (
                            applications?.slice(0, 5).map((app) => (
                                <ApplicationCard key={app.id} application={app} />
                            ))
                        )}
                    </div>
                </div>

                {/* Recommended Jobs - Takes up 2 columns */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold text-white">Recommended Jobs</h2>
                        <Button
                            size="sm"
                            variant="ghost"
                            icon={ArrowRight}
                            onClick={() => navigate('/student/jobs')}
                        >
                            Browse All
                        </Button>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {jobs?.length === 0 ? (
                            <p className="text-gray-400">No jobs available at the moment.</p>
                        ) : (
                            jobs?.slice(0, 4).map((job) => (
                                <JobCard
                                    key={job.id}
                                    job={{
                                        ...job,
                                        // Check if already applied
                                        applied: applications?.some(app => app.job?.id === job.id)
                                    }}
                                    studentSkills={profile?.skills}
                                    onApply={handleApply}
                                />
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
