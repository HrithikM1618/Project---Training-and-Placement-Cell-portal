import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from '../../lib/axios';
import { motion } from 'framer-motion';
import { Briefcase, Send, Users, Check, X, Loader2 } from 'lucide-react';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import toast from 'react-hot-toast';

const AlumniDashboard = () => {
    const queryClient = useQueryClient();
    const [referralForm, setReferralForm] = useState({
        companyName: '',
        jobTitle: '',
        description: '',
        applicationLink: ''
    });

    const { data: myReferrals, isLoading: loadingReferrals } = useQuery({
        queryKey: ['my-referrals'],
        queryFn: async () => {
            const res = await axios.get('/alumni/referrals/me');
            return res.data;
        }
    });

    const { data: mentorshipRequests, isLoading: loadingRequests } = useQuery({
        queryKey: ['my-mentorship-requests'],
        queryFn: async () => {
            const res = await axios.get('/alumni/mentorship-requests/me/alumni');
            return res.data;
        }
    });

    const postReferralMutation = useMutation({
        mutationFn: async (data) => {
            const res = await axios.post('/alumni/referrals', data);
            return res.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['my-referrals']);
            setReferralForm({ companyName: '', jobTitle: '', description: '', applicationLink: '' });
            toast.success('Referral posted successfully!');
        }
    });

    const updateMentorshipStatusMutation = useMutation({
        mutationFn: async ({ id, status }) => {
            const res = await axios.patch(`/alumni/mentorship-requests/${id}/status`, { status });
            return res.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(['my-mentorship-requests']);
            toast.success('Mentorship status updated');
        }
    });

    const handlePostReferral = (e) => {
        e.preventDefault();
        postReferralMutation.mutate(referralForm);
    };

    if (loadingReferrals || loadingRequests) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-primary-400" />
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <h1 className="text-3xl font-bold text-white mb-2">Alumni Dashboard</h1>
                <p className="text-gray-400">Manage your referrals and mentorship requests</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Post Referral Section */}
                <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
                    <Card className="p-6">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-primary-500/20 rounded-lg">
                                <Briefcase className="w-6 h-6 text-primary-400" />
                            </div>
                            <h2 className="text-xl font-bold text-white">Post a Referral</h2>
                        </div>
                        <form onSubmit={handlePostReferral} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Company Name</label>
                                <input
                                    type="text"
                                    required
                                    className="input-field"
                                    value={referralForm.companyName}
                                    onChange={e => setReferralForm({ ...referralForm, companyName: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Job Title</label>
                                <input
                                    type="text"
                                    required
                                    className="input-field"
                                    value={referralForm.jobTitle}
                                    onChange={e => setReferralForm({ ...referralForm, jobTitle: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Description</label>
                                <textarea
                                    required
                                    rows={3}
                                    className="input-field py-2"
                                    value={referralForm.description}
                                    onChange={e => setReferralForm({ ...referralForm, description: e.target.value })}
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Application Link</label>
                                <input
                                    type="url"
                                    required
                                    className="input-field"
                                    value={referralForm.applicationLink}
                                    onChange={e => setReferralForm({ ...referralForm, applicationLink: e.target.value })}
                                />
                            </div>
                            <Button type="submit" variant="primary" icon={Send} className="w-full" isLoading={postReferralMutation.isPending}>
                                Post Referral
                            </Button>
                        </form>
                    </Card>
                </motion.div>

                {/* Mentorship Requests Section */}
                <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
                    <Card className="p-6 h-full flex flex-col">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-3 bg-secondary-500/20 rounded-lg">
                                <Users className="w-6 h-6 text-secondary-400" />
                            </div>
                            <h2 className="text-xl font-bold text-white">Mentorship Requests</h2>
                        </div>
                        <div className="flex-1 space-y-4 overflow-y-auto max-h-[500px] pr-2 custom-scrollbar">
                            {mentorshipRequests?.length === 0 ? (
                                <p className="text-gray-400 text-center py-8">No requests yet.</p>
                            ) : (
                                mentorshipRequests?.map(request => (
                                    <div key={request.id} className="p-4 bg-gray-800/50 rounded-xl border border-gray-700/50">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <h3 className="text-white font-medium">{request.student.name}</h3>
                                                <p className="text-sm text-gray-400">{request.student.email}</p>
                                            </div>
                                            <span className={`text-xs px-2 py-1 rounded-full ${request.status === 'PENDING' ? 'bg-yellow-500/20 text-yellow-500' :
                                                request.status === 'ACCEPTED' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'
                                                }`}>
                                                {request.status}
                                            </span>
                                        </div>
                                        <p className="text-gray-300 text-sm mt-2 p-3 bg-gray-900/50 rounded-lg italic">&quot;{request.message}&quot;</p>

                                        {request.status === 'PENDING' && (
                                            <div className="flex gap-2 mt-4">
                                                <Button
                                                    size="sm"
                                                    className="flex-1"
                                                    icon={Check}
                                                    onClick={() => updateMentorshipStatusMutation.mutate({ id: request.id, status: 'ACCEPTED' })}
                                                    isLoading={updateMentorshipStatusMutation.isPending}
                                                >
                                                    Accept
                                                </Button>
                                                <Button
                                                    size="sm"
                                                    variant="danger"
                                                    className="flex-1"
                                                    icon={X}
                                                    onClick={() => updateMentorshipStatusMutation.mutate({ id: request.id, status: 'REJECTED' })}
                                                    isLoading={updateMentorshipStatusMutation.isPending}
                                                >
                                                    Reject
                                                </Button>
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </Card>
                </motion.div>

                {/* My Referrals */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2">
                    <Card className="p-6">
                        <h2 className="text-xl font-bold text-white mb-6">My Posted Referrals</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {myReferrals?.length === 0 ? (
                                <p className="text-gray-400 col-span-full">You haven&apos;t posted any referrals yet.</p>
                            ) : (
                                myReferrals?.map(ref => (
                                    <div key={ref.id} className="p-4 bg-gray-800/50 rounded-xl border border-gray-700/50 flex flex-col h-full">
                                        <h3 className="text-lg font-bold text-white">{ref.jobTitle}</h3>
                                        <p className="text-primary-400 font-medium">{ref.companyName}</p>
                                        <p className="text-gray-400 text-sm mt-2 line-clamp-2 flex-grow">{ref.description}</p>
                                        <a
                                            href={ref.applicationLink}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="mt-4 text-sm text-secondary-400 hover:text-secondary-300 transition-colors inline-block"
                                        >
                                            View Application Link &rarr;
                                        </a>
                                    </div>
                                ))
                            )}
                        </div>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
};

export default AlumniDashboard;
