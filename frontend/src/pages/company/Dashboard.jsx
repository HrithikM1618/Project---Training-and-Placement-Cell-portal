import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Loader2, Briefcase, Building2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import CompanyJobCard from '../../components/company/CompanyJobCard';
import { useCompanyJobs, useDeleteJob, useUpdateJobStatus } from '../../hooks/useJobs';


const CompanyDashboard = () => {
    const navigate = useNavigate();
    const { data: jobs, isLoading } = useCompanyJobs();
    const deleteJobMutation = useDeleteJob();
    const updateStatusMutation = useUpdateJobStatus();

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-primary-400" />
            </div>
        );
    }

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this job posting? This action cannot be undone.')) {
            deleteJobMutation.mutate(id);
        }
    };

    const handleToggleStatus = (job) => {
        const newStatus = job.status === 'OPEN' ? 'CLOSED' : 'OPEN';
        updateStatusMutation.mutate({ jobId: job.id, status: newStatus });
    };

    const handleEdit = (id) => {
        navigate(`/company/jobs/${id}/edit`);
    };

    const openJobs = jobs?.filter(j => j.status === 'OPEN').length || 0;
    const closedJobs = jobs?.filter(j => j.status !== 'OPEN').length || 0;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                >
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-2">
                        <Building2 className="w-8 h-8 text-secondary-400" />
                        Admin Dashboard
                    </h1>
                    <p className="text-gray-400">Manage your job postings and applications</p>
                </motion.div>

                <Button
                    icon={Plus}
                    onClick={() => navigate('/company/jobs/create')}
                >
                    Post New Job
                </Button>
            </div>

            {/* Stats row */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8"
            >
                {[
                    { label: 'Total Jobs', value: jobs?.length || 0, color: 'from-purple-500 to-pink-500' },
                    { label: 'Active Jobs', value: openJobs, color: 'from-green-500 to-emerald-500' },
                    { label: 'Closed Jobs', value: closedJobs, color: 'from-gray-500 to-slate-500' },
                ].map((stat) => (
                    <div key={stat.label} className="glass p-4 rounded-xl relative overflow-hidden">
                        <div className={`absolute top-0 right-0 p-3 opacity-10 bg-gradient-to-br ${stat.color} rounded-bl-2xl`}>
                            <Briefcase className="w-8 h-8 text-white" />
                        </div>
                        <p className="text-gray-400 text-sm">{stat.label}</p>
                        <h3 className="text-3xl font-bold text-white mt-1">{stat.value}</h3>
                    </div>
                ))}
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {jobs?.length === 0 ? (
                    <div className="col-span-full text-center py-12 glass rounded-xl">
                        <h3 className="text-xl font-medium text-white mb-2">No jobs posted yet</h3>
                        <p className="text-gray-400 mb-6">Create your first job posting to start hiring</p>
                        <Button
                            variant="secondary"
                            icon={Plus}
                            onClick={() => navigate('/company/jobs/create')}
                        >
                            Post Job
                        </Button>
                    </div>
                ) : (
                    jobs?.map((job) => (
                        <motion.div
                            key={job.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3 }}
                        >
                            <CompanyJobCard
                                job={job}
                                onViewApplications={(id) => navigate(`/company/jobs/${id}/applications`)}
                                onDelete={handleDelete}
                                onToggleStatus={handleToggleStatus}
                                onEdit={handleEdit}
                            />
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

export default CompanyDashboard;
