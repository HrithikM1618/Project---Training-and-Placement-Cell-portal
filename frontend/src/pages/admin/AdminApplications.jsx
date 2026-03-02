import { useState, useMemo } from 'react';
import { Search, MapPin, FileText, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useAllApplications, useUpdateApplicationStatus } from '../../hooks/useAdmin';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const AdminApplications = () => {
    const [appSearch, setAppSearch] = useState('');
    const { data: allApplications, isLoading } = useAllApplications();
    const updateAppStatusMutation = useUpdateApplicationStatus();

    const filteredApps = useMemo(() => {
        if (!allApplications) return [];
        return allApplications.filter(app =>
            app.student?.name?.toLowerCase().includes(appSearch.toLowerCase()) ||
            app.job?.title?.toLowerCase().includes(appSearch.toLowerCase()) ||
            app.job?.company?.name?.toLowerCase().includes(appSearch.toLowerCase())
        );
    }, [allApplications, appSearch]);

    const getStatusStyle = (status) => {
        switch (status) {
            case 'ACCEPTED':
            case 'OFFER_ACCEPTED':
                return 'bg-green-500/20 text-green-400';
            case 'REJECTED':
                return 'bg-red-500/20 text-red-400';
            case 'APPLIED':
                return 'bg-blue-500/20 text-blue-400';
            default:
                return 'bg-gray-500/20 text-gray-400';
        }
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Applications Management</h1>
                <p className="text-gray-400">Review and manage student job applications across the platform</p>
            </div>

            <Card className="overflow-hidden">
                <div className="p-6 border-b border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-primary-500/10 border border-primary-500/20">
                            <FileText className="w-6 h-6 text-primary-400" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white">All Applications</h2>
                            <p className="text-sm text-gray-400 mt-0.5">
                                {filteredApps.length} total applications found
                            </p>
                        </div>
                    </div>
                    <div className="w-full md:w-80">
                        <Input
                            icon={Search}
                            placeholder="Search by student, job, or company..."
                            value={appSearch}
                            onChange={(e) => setAppSearch(e.target.value)}
                        />
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-white/5 text-gray-400 text-sm">
                            <tr>
                                <th className="px-6 py-4 font-medium text-white/70">Student</th>
                                <th className="px-6 py-4 font-medium text-white/70">Job Title</th>
                                <th className="px-6 py-4 font-medium text-white/70">Company</th>
                                <th className="px-6 py-4 font-medium text-white/70">Match Score</th>
                                <th className="px-6 py-4 font-medium text-white/70">Status</th>
                                <th className="px-6 py-4 font-medium text-right text-white/70">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/10">
                            {isLoading ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-12 text-center text-gray-400">
                                        <div className="flex justify-center flex-col items-center gap-4">
                                            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
                                            Loading applications...
                                        </div>
                                    </td>
                                </tr>
                            ) : filteredApps?.map((app) => (
                                <tr key={app.id} className="hover:bg-white/5 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="text-white font-medium group-hover:text-primary-400 transition-colors">
                                            {app.student?.name}
                                        </div>
                                        <div className="text-xs text-gray-500 mt-0.5">{app.student?.email}</div>
                                    </td>
                                    <td className="px-6 py-4 text-gray-300 font-medium">{app.job?.title}</td>
                                    <td className="px-6 py-4 text-gray-400 italic">
                                        <span className="flex items-center gap-1.5">
                                            {app.job?.company?.name || '—'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden min-w-[60px]">
                                                <div
                                                    className="h-full bg-gradient-to-r from-primary-600 to-primary-400"
                                                    style={{ width: `${app.aiMatchScore || 0}%` }}
                                                />
                                            </div>
                                            <span className="text-xs font-mono text-gray-400">{Math.round(app.aiMatchScore || 0)}%</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${getStatusStyle(app.status)}`}>
                                            {app.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        {app.status === 'APPLIED' ? (
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    size="xs"
                                                    variant="primary"
                                                    icon={CheckCircle}
                                                    className="rounded-full px-4"
                                                    onClick={() => updateAppStatusMutation.mutate({ applicationId: app.id, status: 'ACCEPTED' })}
                                                    loading={updateAppStatusMutation.isLoading && updateAppStatusMutation.variables?.applicationId === app.id}
                                                >
                                                    Accept
                                                </Button>
                                                <Button
                                                    size="xs"
                                                    variant="danger"
                                                    icon={Clock}
                                                    className="rounded-full px-4"
                                                    onClick={() => updateAppStatusMutation.mutate({ applicationId: app.id, status: 'REJECTED' })}
                                                    loading={updateAppStatusMutation.isLoading && updateAppStatusMutation.variables?.applicationId === app.id}
                                                >
                                                    Reject
                                                </Button>
                                            </div>
                                        ) : (
                                            <span className="text-xs text-gray-500 font-medium italic">Handled</span>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {!isLoading && filteredApps.length === 0 && (
                        <div className="text-center py-20">
                            <XCircle className="w-12 h-12 text-white/5 mx-auto mb-4" />
                            <p className="text-gray-400 font-medium">No applications found matching your criteria</p>
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );
};

export default AdminApplications;
