import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save } from 'lucide-react';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import { useCreateJob } from '../../hooks/useJobs';

const CreateJob = () => {
    const navigate = useNavigate();
    const createJobMutation = useCreateJob();
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        location: '',
        salary: '',
        requirements: '',
        deadline: '',
        status: 'OPEN'
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        await createJobMutation.mutateAsync({
            ...formData,
            // Ensure deadline is ISO string if needed, currently just passing string
            deadline: new Date(formData.deadline).toISOString()
        });
        navigate('/company/dashboard');
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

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
                    <h1 className="text-2xl font-bold text-white mb-6">Post a New Job</h1>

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
                                label="Salary Range"
                                name="salary"
                                value={formData.salary}
                                onChange={handleChange} // Backend expects BigDecimal, but Input returns string. 
                                // However, the backend DTO might need adjustment or frontend needs to parse.
                                // Job.java has BigDecimal salary.
                                // Let's assume input is number for now or update backend later if needed.
                                // Actually text is fine if backend handles it, but BigDecimal usually needs number.
                                // I'll leave as text for now, assuming user enters number.
                                type="number"
                                required
                                placeholder="e.g. 1200000"
                            />
                            <Input
                                label="Application Deadline"
                                type="date"
                                name="deadline"
                                value={formData.deadline}
                                onChange={handleChange}
                                required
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
                                className="w-full px-4 py-3 glass text-white placeholder-gray-400 rounded-lg border border-white/10 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-300"
                                placeholder="Describe the role and responsibilities..."
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="block text-sm font-medium text-gray-300">Requirements</label>
                            <textarea
                                name="requirements"
                                value={formData.requirements}
                                onChange={handleChange}
                                required
                                rows={4}
                                className="w-full px-4 py-3 glass text-white placeholder-gray-400 rounded-lg border border-white/10 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all duration-300"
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
                                loading={createJobMutation.isPending}
                                icon={Save}
                            >
                                Post Job
                            </Button>
                        </div>
                    </form>
                </Card>
            </motion.div>
        </div>
    );
};

export default CreateJob;
