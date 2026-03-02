import { useState, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { useJob, useUpdateJob } from '../../hooks/useJobs';

const EditJob = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data: job, isLoading } = useJob(id);
    const updateJobMutation = useUpdateJob();

    // Track only user-made overrides; base values come from job data
    const [overrides, setOverrides] = useState({});

    // Derive form values: base from job, user edits layered on top
    const formData = useMemo(() => ({
        title: job?.title || '',
        description: job?.description || '',
        location: job?.location || '',
        salary: job?.salary || '',
        requirements: job?.requirements || '',
        deadline: job?.deadline ? new Date(job.deadline).toISOString().split('T')[0] : '',
        ...overrides,
    }), [job, overrides]);

    const handleChange = (e) => {
        setOverrides(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        await updateJobMutation.mutateAsync({
            jobId: Number(id),
            data: {
                ...formData,
                salary: formData.salary ? Number(formData.salary) : undefined,
                deadline: formData.deadline ? new Date(formData.deadline).toISOString() : undefined,
            },
        });
        navigate('/company/dashboard');
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-primary-400" />
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <Button
                variant="ghost"
                className="mb-6"
                icon={ArrowLeft}
                onClick={() => navigate('/company/dashboard')}
            >
                Back to Dashboard
            </Button>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <Card className="p-8">
                    <h1 className="text-2xl font-bold text-white mb-1">Edit Job Posting</h1>
                    <p className="text-gray-400 mb-6 text-sm">Update the details for <span className="text-primary-400 font-medium">{job?.title}</span></p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Job Title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                                placeholder="e.g. Software Engineer"
                            />
                            <Input
                                label="Location"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                required
                                placeholder="e.g. Bangalore, Remote"
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Salary (₹ per annum)"
                                name="salary"
                                value={formData.salary}
                                onChange={handleChange}
                                type="number"
                                placeholder="e.g. 1200000"
                            />
                            <Input
                                label="Application Deadline"
                                type="date"
                                name="deadline"
                                value={formData.deadline}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-300">Description</label>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                required
                                rows={4}
                                className="w-full px-4 py-3 glass text-white placeholder-gray-400 rounded-lg border border-white/10 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-300 resize-none"
                                placeholder="Describe the role and responsibilities..."
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-300">Requirements</label>
                            <textarea
                                name="requirements"
                                value={formData.requirements}
                                onChange={handleChange}
                                rows={4}
                                className="w-full px-4 py-3 glass text-white placeholder-gray-400 rounded-lg border border-white/10 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-300 resize-none"
                                placeholder="List technical skills and qualifications..."
                            />
                        </div>

                        <div className="flex justify-end gap-4 pt-4">
                            <Button
                                type="button"
                                variant="ghost"
                                onClick={() => navigate('/company/dashboard')}
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                loading={updateJobMutation.isPending}
                                icon={Save}
                            >
                                Save Changes
                            </Button>
                        </div>
                    </form>
                </Card>
            </motion.div>
        </div>
    );
};

export default EditJob;
