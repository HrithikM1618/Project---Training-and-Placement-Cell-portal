import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Users, Search, Send, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useRecommendedMentors, useRequestMentorship, useStudentMentorshipRequests } from '../../hooks/useMentorship';
import MentorCard from '../../components/alumni/MentorCard';
import Button from '../../components/ui/Button';

const MentorshipHub = () => {
    const { data: mentors, isLoading: mentorsLoading } = useRecommendedMentors();
    const { data: requests, isLoading: requestsLoading } = useStudentMentorshipRequests();
    const requestMutation = useRequestMentorship();
    const [selectedMentor, setSelectedMentor] = useState(null);
    const [message, setMessage] = useState('');
    const [view, setView] = useState('discover'); // 'discover' or 'requests'

    if (mentorsLoading || requestsLoading) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-primary-400" />
            </div>
        );
    }

    const handleConnectClick = (mentor) => {
        setSelectedMentor(mentor);
        const firstName = mentor?.name ? mentor.name.split(' ')[0] : 'there';
        const company = mentor?.currentCompany || 'your company';
        setMessage(`Hi ${firstName},\n\nI'm very interested in your experience at ${company}. I would love to connect and learn from your journey.\n\nBest,`);
    };

    const handleSendRequest = () => {
        if (!selectedMentor || !message.trim()) return;
        requestMutation.mutate(
            { alumniId: selectedMentor.id, message },
            {
                onSuccess: () => {
                    setSelectedMentor(null);
                    setMessage('');
                }
            }
        );
    };

    // Filter out mentors we've already requested/connected with
    const requestedMentorIds = new Set(requests?.map(req => req.alumni.id) || []);
    const availableMentors = mentors?.filter(m => !requestedMentorIds.has(m.id)) || [];

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                        <Users className="w-8 h-8 text-primary-400" />
                        Mentorship Hub
                    </h1>
                    <p className="text-gray-400">Connect with alumni who share your career goals.</p>
                </div>

                <div className="flex bg-gray-900/50 p-1 rounded-xl border border-white/10">
                    <button
                        onClick={() => setView('discover')}
                        className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${view === 'discover'
                            ? 'bg-primary-600 text-white shadow-lg'
                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        Discover Mentors
                    </button>
                    <button
                        onClick={() => setView('requests')}
                        className={`px-6 py-2 rounded-lg text-sm font-medium transition-colors ${view === 'requests'
                            ? 'bg-primary-600 text-white shadow-lg'
                            : 'text-gray-400 hover:text-white hover:bg-white/5'
                            }`}
                    >
                        My Connections ({requests?.length || 0})
                    </button>
                </div>
            </div>

            {view === 'discover' && (
                <div className="space-y-6">
                    {availableMentors.length === 0 ? (
                        <div className="text-center py-16 glass rounded-2xl border-white/5">
                            <Users className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-white mb-2">No Mentors Available</h3>
                            <p className="text-gray-400">Check back later for new recommendations.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {availableMentors.map(mentor => (
                                <MentorCard
                                    key={mentor.id}
                                    mentor={mentor}
                                    onConnect={handleConnectClick}
                                />
                            ))}
                        </div>
                    )}
                </div>
            )}

            {view === 'requests' && (
                <div className="space-y-4">
                    {(!requests || requests.length === 0) ? (
                        <div className="text-center py-16 glass rounded-2xl border-white/5">
                            <Clock className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-white mb-2">No Connections Yet</h3>
                            <p className="text-gray-400">Head over to Discover to find mentors.</p>
                        </div>
                    ) : (
                        requests.map(req => (
                            <motion.div
                                key={req.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="glass p-6 rounded-2xl border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary-500/20 to-secondary-500/20 flex items-center justify-center border border-primary-500/30">
                                        <Users className="w-6 h-6 text-primary-400" />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-white mb-0.5">{req.alumni.name}</h4>
                                        <p className="text-sm text-gray-400 mb-2">Sent via Mentorship Hub</p>
                                        <div className="glass px-4 py-3 rounded-xl border-white/5 text-sm text-gray-300 italic">
                                            &quot;{req.message}&quot;
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 px-4 py-2 rounded-full border bg-white/5 whitespace-nowrap">
                                    {req.status === 'PENDING' && <><Clock className="w-4 h-4 text-yellow-400" /><span className="text-yellow-400 text-sm font-semibold">Pending</span></>}
                                    {req.status === 'ACCEPTED' && <><CheckCircle className="w-4 h-4 text-green-400" /><span className="text-green-400 text-sm font-semibold">Accepted</span></>}
                                    {req.status === 'REJECTED' && <><XCircle className="w-4 h-4 text-red-400" /><span className="text-red-400 text-sm font-semibold">Declined</span></>}
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>
            )}

            {/* Connection Modal */}
            <AnimatePresence>
                {selectedMentor && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="bg-gray-900 border border-white/10 rounded-2xl p-6 w-full max-w-md shadow-2xl"
                        >
                            <h3 className="text-xl font-bold text-white mb-4">
                                Connect with {selectedMentor.name}
                            </h3>
                            <div className="mb-6">
                                <label className="block text-sm font-medium text-gray-400 mb-2">
                                    Add a personal note
                                </label>
                                <textarea
                                    rows="5"
                                    className="w-full bg-gray-800 border-white/10 text-white rounded-xl focus:ring-primary-500 focus:border-primary-500"
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Write a message to introduce yourself..."
                                />
                            </div>
                            <div className="flex gap-3 justify-end">
                                <Button
                                    variant="ghost"
                                    onClick={() => setSelectedMentor(null)}
                                    disabled={requestMutation.isPending}
                                >
                                    Cancel
                                </Button>
                                <Button
                                    icon={Send}
                                    onClick={handleSendRequest}
                                    loading={requestMutation.isPending}
                                    disabled={!message.trim()}
                                >
                                    Send Request
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default MentorshipHub;
