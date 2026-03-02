import { Users, Briefcase, FileText, CheckCircle, Trash2, Search, MapPin, Download, ArrowRight } from 'lucide-react';
import { useUsers, useSystemStats, useDeleteUser, useAnalytics, useAllJobs, useAdminDeleteJob, useAllApplications } from '../../hooks/useAdmin';
import axios from '../../lib/axios';
import AnalyticsData from '../../components/dashboard/AnalyticsData';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import { useState, useMemo } from 'react';

const StatCard = ({ label, value, icon: Icon, color }) => (
    <Card className="relative overflow-hidden">
        <div className={`absolute top-0 right-0 p-4 opacity-10 bg-gradient-to-br ${color} rounded-bl-3xl`}>
            <Icon className="w-16 h-16 text-white" />
        </div>
        <div className="relative z-10">
            <p className="text-gray-400 text-sm font-medium">{label}</p>
            <h3 className="text-4xl font-bold text-white mt-1">{value || 0}</h3>
        </div>
    </Card>
);

const AdminDashboard = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [jobSearch, setJobSearch] = useState('');
    const [appSearch, setAppSearch] = useState('');

    const { data: stats } = useSystemStats();
    const { data: users } = useUsers();
    const { data: allJobs } = useAllJobs();
    const { data: allApplications } = useAllApplications();
    const { data: analyticsData } = useAnalytics();

    const deleteUserMutation = useDeleteUser();
    const adminDeleteJobMutation = useAdminDeleteJob();

    const filteredUsers = useMemo(() => {
        if (!users) return [];
        return users.filter(user =>
            user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [users, searchTerm]);

    const filteredJobs = useMemo(() => {
        if (!allJobs) return [];
        return allJobs.filter(job =>
            job.title.toLowerCase().includes(jobSearch.toLowerCase()) ||
            job.companyName?.toLowerCase().includes(jobSearch.toLowerCase())
        );
    }, [allJobs, jobSearch]);

    const filteredApps = useMemo(() => {
        if (!allApplications) return [];
        return allApplications.filter(app =>
            app.student?.name?.toLowerCase().includes(appSearch.toLowerCase()) ||
            app.job?.title?.toLowerCase().includes(appSearch.toLowerCase()) ||
            app.job?.company?.name?.toLowerCase().includes(appSearch.toLowerCase())
        );
    }, [allApplications, appSearch]);

    const handleExport = async (type) => {
        try {
            const response = await axios.get(`/admin/export/${type}`, { responseType: 'blob' });
            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `${type}_export_${new Date().toISOString().split('T')[0]}.csv`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Export failed', error);
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">Admin Dashboard</h1>
                    <p className="text-gray-400">System overview and data management</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="ghost" size="sm" icon={Download} onClick={() => handleExport('students')}>Student CSV</Button>
                    <Button variant="ghost" size="sm" icon={Download} onClick={() => handleExport('jobs')}>Jobs CSV</Button>
                    <Button variant="ghost" size="sm" icon={Download} onClick={() => handleExport('applications')}>Apps CSV</Button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard label="Total Students" value={stats?.totalStudents} icon={Users} color="from-blue-500 to-cyan-500" />
                <StatCard label="Total Admins" value={stats?.totalCompanies} icon={Briefcase} color="from-purple-500 to-pink-500" />
                <StatCard label="Active Jobs" value={stats?.activeJobs} icon={FileText} color="from-amber-500 to-orange-500" />
                <StatCard label="Placements" value={stats?.placements} icon={CheckCircle} color="from-green-500 to-emerald-500" />
            </div>

            {/* Analytics Charts */}
            <div className="mb-8">
                <h2 className="text-xl font-bold text-white mb-4">Analytics Overview</h2>
                <AnalyticsData data={analyticsData} />
            </div>

            {/* Jobs Management */}
            <Card className="overflow-hidden mb-8">
                <div className="p-6 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-bold text-white">Jobs Management</h2>
                        <p className="text-sm text-gray-400 mt-0.5">All job postings across the platform</p>
                    </div>
                    <div className="w-full md:w-64">
                        <Input icon={Search} placeholder="Search jobs..." value={jobSearch} onChange={(e) => setJobSearch(e.target.value)} />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 text-gray-400 text-sm">
                            <tr>
                                <th className="px-6 py-4 font-medium">Job Title</th>
                                <th className="px-6 py-4 font-medium">Company</th>
                                <th className="px-6 py-4 font-medium">Location</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Deadline</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredJobs?.map((job) => (
                                <tr key={job.id} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 text-white font-medium">{job.title}</td>
                                    <td className="px-6 py-4 text-gray-400">{job.companyName || '—'}</td>
                                    <td className="px-6 py-4 text-gray-400">
                                        <span className="flex items-center gap-1">
                                            <MapPin className="w-3 h-3" />{job.location || '—'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${job.status === 'OPEN' ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400'}`}>
                                            {job.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-400">
                                        {job.deadline ? new Date(job.deadline).toLocaleDateString() : '—'}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Button
                                            size="sm"
                                            variant="danger"
                                            icon={Trash2}
                                            onClick={() => {
                                                if (window.confirm('Delete this job posting? This cannot be undone.')) {
                                                    adminDeleteJobMutation.mutate(job.id);
                                                }
                                            }}
                                        >
                                            Delete
                                        </Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {(!filteredJobs || filteredJobs.length === 0) && (
                        <div className="text-center py-12 text-gray-400">No jobs found matching your search.</div>
                    )}
                </div>
            </Card>

            {/* Recent Applications Preview */}
            <Card className="overflow-hidden mb-8">
                <div className="p-6 border-b border-white/10 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-white">Recent Applications</h2>
                        <p className="text-sm text-gray-400 mt-0.5">Quick overview of latest student activity</p>
                    </div>
                    <Button
                        variant="ghost"
                        size="sm"
                        icon={ArrowRight}
                        onClick={() => window.location.href = '/admin/applications'}
                    >
                        View All
                    </Button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 text-gray-400 text-sm">
                            <tr>
                                <th className="px-6 py-4 font-medium">Student</th>
                                <th className="px-6 py-4 font-medium">Job Title</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {allApplications?.slice(0, 5).map((app) => (
                                <tr key={app.id} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 text-white font-medium">{app.student?.name}</td>
                                    <td className="px-6 py-4 text-gray-400">{app.job?.title}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${app.status === 'ACCEPTED' || app.status === 'OFFER_ACCEPTED' ? 'bg-green-500/20 text-green-400' :
                                                app.status === 'REJECTED' ? 'bg-red-500/20 text-red-400' :
                                                    'bg-blue-500/20 text-blue-400'
                                            }`}>
                                            {app.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {(!allApplications || allApplications.length === 0) && (
                        <div className="text-center py-6 text-gray-400 italic">No recent applications found.</div>
                    )}
                </div>
            </Card>

            {/* User Management */}
            <Card className="overflow-hidden">
                <div className="p-6 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <h2 className="text-xl font-bold text-white">User Management</h2>
                    <div className="w-full md:w-64">
                        <Input icon={Search} placeholder="Search users..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 text-gray-400 text-sm">
                            <tr>
                                <th className="px-6 py-4 font-medium">Name</th>
                                <th className="px-6 py-4 font-medium">Email</th>
                                <th className="px-6 py-4 font-medium">Role</th>
                                <th className="px-6 py-4 font-medium">Joined Date</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {filteredUsers?.map((user) => (
                                <tr key={user.id} className="hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4 text-white font-medium">{user.name}</td>
                                    <td className="px-6 py-4 text-gray-400">{user.email}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded text-xs font-medium ${user.role === 'ADMIN' ? 'bg-red-500/20 text-red-400' :
                                            user.role === 'COMPANY' ? 'bg-purple-500/20 text-purple-400' :
                                                'bg-blue-500/20 text-blue-400'
                                            }`}>
                                            {user.role === 'COMPANY' ? 'ADMIN' : user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-gray-400">
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        {user.role !== 'ADMIN' && (
                                            <Button
                                                size="sm"
                                                variant="danger"
                                                icon={Trash2}
                                                onClick={() => {
                                                    if (window.confirm('Are you sure you want to delete this user?')) {
                                                        deleteUserMutation.mutate(user.id);
                                                    }
                                                }}
                                            >
                                                Delete
                                            </Button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {(!filteredUsers || filteredUsers.length === 0) && (
                        <div className="text-center py-12 text-gray-400">No users found matching your search.</div>
                    )}
                </div>
            </Card>
        </div>
    );
};

export default AdminDashboard;
