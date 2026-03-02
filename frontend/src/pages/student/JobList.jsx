import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, Loader2, X } from 'lucide-react';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import JobCard from '../../components/student/JobCard';
import { useJobs } from '../../hooks/useJobs';
import { useApplications, useApplyJob } from '../../hooks/useApplications';
import { useStudentProfile } from '../../hooks/useProfile';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const SALARY_RANGES = [
    { label: 'Any Salary', min: 0 },
    { label: '> ₹3 LPA', min: 300000 },
    { label: '> ₹5 LPA', min: 500000 },
    { label: '> ₹8 LPA', min: 800000 },
    { label: '> ₹12 LPA', min: 1200000 },
    { label: '> ₹20 LPA', min: 2000000 },
];

const JobList = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [locationFilter, setLocationFilter] = useState('');
    const [salaryMin, setSalaryMin] = useState(0);
    const [showFilters, setShowFilters] = useState(false);
    const { data: jobs, isLoading: jobsLoading } = useJobs(searchTerm);
    const { data: applications } = useApplications();
    const { data: profile } = useStudentProfile();
    const applyMutation = useApplyJob();

    // Unique locations for the dropdown
    const locations = useMemo(() => {
        if (!jobs) return [];
        const unique = [...new Set(jobs.map(j => j.location).filter(Boolean))];
        return unique.sort();
    }, [jobs]);

    // Client-side filtering for location and salary
    const filteredJobs = useMemo(() => {
        if (!jobs) return [];
        return jobs.filter(job => {
            const matchesLocation = !locationFilter || job.location?.toLowerCase().includes(locationFilter.toLowerCase());
            const matchesSalary = !salaryMin || (job.salary && Number(job.salary) >= salaryMin);
            return matchesLocation && matchesSalary;
        });
    }, [jobs, locationFilter, salaryMin]);

    const activeFilters = (locationFilter ? 1 : 0) + (salaryMin > 0 ? 1 : 0);

    const clearFilters = () => {
        setLocationFilter('');
        setSalaryMin(0);
    };

    const handleApply = (jobId) => {
        applyMutation.mutate(jobId);
    };

    if (jobsLoading) {
        return (
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-6">
                    <Skeleton baseColor="#1e293b" highlightColor="#334155" height={40} width={200} className="mb-2" />
                    <Skeleton baseColor="#1e293b" highlightColor="#334155" height={20} width={150} />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {Array.from({ length: 6 }).map((_, i) => (
                        <div key={i} className="glass rounded-xl p-5">
                            <div className="flex justify-between mb-4">
                                <Skeleton baseColor="#1e293b" highlightColor="#334155" circle width={48} height={48} />
                                <Skeleton baseColor="#1e293b" highlightColor="#334155" height={24} width={80} className="rounded-full" />
                            </div>
                            <Skeleton baseColor="#1e293b" highlightColor="#334155" height={28} width="80%" className="mb-2" />
                            <Skeleton baseColor="#1e293b" highlightColor="#334155" height={20} width="60%" className="mb-4" />
                            <div className="space-y-2 mb-6">
                                <Skeleton baseColor="#1e293b" highlightColor="#334155" height={16} width="40%" />
                                <Skeleton baseColor="#1e293b" highlightColor="#334155" height={16} width="50%" />
                            </div>
                            <div className="flex gap-2 mt-auto">
                                <Skeleton baseColor="#1e293b" highlightColor="#334155" height={36} className="flex-1 rounded-lg" />
                                <Skeleton baseColor="#1e293b" highlightColor="#334155" height={36} className="flex-1 rounded-lg" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-3xl font-bold gradient-text">Browse Jobs</h1>
                    <p className="text-gray-400 text-sm mt-1">
                        {filteredJobs.length} {filteredJobs.length === 1 ? 'opportunity' : 'opportunities'} available
                    </p>
                </div>

                <div className="flex gap-2 flex-wrap">
                    <div className="w-full md:w-64">
                        <Input
                            icon={Search}
                            placeholder="Search by title..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <Button
                        variant={showFilters ? 'primary' : 'secondary'}
                        icon={SlidersHorizontal}
                        onClick={() => setShowFilters(v => !v)}
                    >
                        Filters {activeFilters > 0 && (
                            <span className="ml-1 px-1.5 py-0.5 rounded-full bg-white text-primary-600 text-xs font-bold">
                                {activeFilters}
                            </span>
                        )}
                    </Button>
                </div>
            </div>

            {/* Filter Panel */}
            {showFilters && (
                <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="glass rounded-xl p-5 mb-6 flex flex-col md:flex-row gap-4 items-start md:items-end"
                >
                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-300 mb-2">Location</label>
                        <select
                            value={locationFilter}
                            onChange={(e) => setLocationFilter(e.target.value)}
                            className="w-full px-4 py-2.5 glass text-white rounded-lg border border-white/10 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all outline-none bg-transparent"
                        >
                            <option value="" className="bg-gray-900">All Locations</option>
                            {locations.map(loc => (
                                <option key={loc} value={loc} className="bg-gray-900">{loc}</option>
                            ))}
                        </select>
                    </div>

                    <div className="flex-1">
                        <label className="block text-sm font-medium text-gray-300 mb-2">Minimum Salary</label>
                        <select
                            value={salaryMin}
                            onChange={(e) => setSalaryMin(Number(e.target.value))}
                            className="w-full px-4 py-2.5 glass text-white rounded-lg border border-white/10 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all outline-none bg-transparent"
                        >
                            {SALARY_RANGES.map(range => (
                                <option key={range.min} value={range.min} className="bg-gray-900">{range.label}</option>
                            ))}
                        </select>
                    </div>

                    {activeFilters > 0 && (
                        <Button variant="ghost" size="sm" icon={X} onClick={clearFilters}>
                            Clear Filters
                        </Button>
                    )}
                </motion.div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredJobs.length === 0 ? (
                    <div className="col-span-full text-center py-16 glass rounded-xl">
                        <p className="text-gray-400 text-lg mb-2">No jobs match your filters.</p>
                        {activeFilters > 0 && (
                            <Button variant="ghost" size="sm" onClick={clearFilters}>Clear Filters</Button>
                        )}
                    </div>
                ) : (
                    filteredJobs.map((job) => (
                        <motion.div
                            key={job.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.2 }}
                        >
                            <JobCard
                                job={{
                                    ...job,
                                    companyName: job.companyName || job.company?.name,
                                    applied: applications?.some(app => app.job?.id === job.id)
                                }}
                                studentSkills={profile?.skills}
                                onApply={handleApply}
                            />
                        </motion.div>
                    ))
                )}
            </div>
        </div>
    );
};

export default JobList;
