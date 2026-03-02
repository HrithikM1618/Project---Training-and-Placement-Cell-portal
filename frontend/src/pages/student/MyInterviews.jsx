import { motion } from 'framer-motion';
import { Calendar, Video, Clock, CheckCircle, XCircle, AlertCircle, ExternalLink, Sparkles, Bot, Loader2 } from 'lucide-react';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import { useInterviews } from '../../hooks/useInterviews';
import { formatDistanceToNow, format, isPast, isFuture } from 'date-fns';
import toast from 'react-hot-toast';
import { useState, Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import AiPrepChat from '../../components/student/AiPrepChat';
import AiPrepHints from '../../components/student/AiPrepHints';

const statusConfig = {
    SCHEDULED: { Icon: Clock, color: 'text-blue-400', bgColor: 'bg-blue-500/10', label: 'Scheduled' },
    COMPLETED: { Icon: CheckCircle, color: 'text-green-400', bgColor: 'bg-green-500/10', label: 'Completed' },
    CANCELLED: { Icon: XCircle, color: 'text-red-400', bgColor: 'bg-red-500/10', label: 'Cancelled' },
};

const MyInterviews = () => {
    const { interviews = [], isLoading, cancelInterview } = useInterviews();
    const [selectedInterview, setSelectedInterview] = useState(null);
    const [isCoachOpen, setIsCoachOpen] = useState(false);
    const [coachStep, setCoachStep] = useState('HINTS'); // 'HINTS' or 'CHAT'

    const handleCancel = (id) => {
        if (window.confirm('Cancel this interview?')) {
            cancelInterview(id);
            toast.success('Interview cancelled');
        }
    };

    const handleAddToCalendar = (interview) => {
        const date = new Date(interview.scheduledAt);
        const end = new Date(date.getTime() + 60 * 60 * 1000);
        const formatIcs = (d) => d.toISOString().replace(/-|:|\.\d+/g, '');

        const ics = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'BEGIN:VEVENT',
            `DTSTART:${formatIcs(date)}`,
            `DTEND:${formatIcs(end)}`,
            `SUMMARY:Interview: ${interview.application?.job?.title}`,
            `DESCRIPTION:Meeting Link: ${interview.meetLink}`,
            `LOCATION:${interview.meetLink}`,
            'END:VEVENT',
            'END:VCALENDAR'
        ].join('\n');

        const blob = new Blob([ics], { type: 'text/calendar' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `interview_${interview.id}.ics`;
        link.click();
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <div className="w-8 h-8 border-2 border-primary-400 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    const InterviewCard = ({ interview }) => {
        const dt = new Date(interview.scheduledAt);
        const cfg = statusConfig[interview.status];
        const isUpcoming = isFuture(dt) && interview.status === 'SCHEDULED';
        const job = interview.application?.job;

        return (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <Card className="p-6 relative overflow-hidden">
                    {isUpcoming && (
                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary-500 to-secondary-500 rounded-l-xl" />
                    )}
                    <div className="flex items-start justify-between mb-4">
                        <div>
                            <h3 className="font-bold text-white text-lg">{job?.title ?? 'Interview'}</h3>
                            <p className="text-gray-400 text-sm">{job?.company?.companyName ?? ''}</p>
                        </div>
                        <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${cfg.bgColor} ${cfg.color}`}>
                            <cfg.Icon className="w-3.5 h-3.5" /> {cfg.label}
                        </span>
                    </div>

                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-gray-300">
                            <Calendar className="w-4 h-4 text-primary-400" />
                            <span className="font-medium">{format(dt, 'EEEE, dd MMMM yyyy')}</span>
                        </div>
                        <div className="flex items-center gap-2 text-gray-300">
                            <Clock className="w-4 h-4 text-primary-400" />
                            <span>{format(dt, 'hh:mm a')}</span>
                            {isUpcoming && (
                                <span className="text-xs text-primary-400 ml-2">
                                    ({formatDistanceToNow(dt, { addSuffix: true })})
                                </span>
                            )}
                        </div>
                        {interview.meetLink && (
                            <a
                                href={interview.meetLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors text-sm"
                            >
                                <Video className="w-4 h-4" />
                                Join Meeting <ExternalLink className="w-3 h-3" />
                            </a>
                        )}
                        {interview.notes && (
                            <div className="flex items-start gap-2 text-gray-400 text-sm">
                                <AlertCircle className="w-4 h-4 text-yellow-400 mt-0.5 flex-shrink-0" />
                                <span>{interview.notes}</span>
                            </div>
                        )}
                    </div>
                    {isUpcoming && (
                        <div className="mt-4 pt-4 border-t border-white/10 flex flex-wrap gap-2">
                            <Button
                                variant="primary"
                                size="sm"
                                onClick={() => {
                                    setSelectedInterview(interview);
                                    setIsCoachOpen(true);
                                }}
                                icon={Sparkles}
                            >
                                AI Coach
                            </Button>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleAddToCalendar(interview)}
                                icon={ExternalLink}
                            >
                                Add to Cal
                            </Button>
                            <Button
                                variant="danger"
                                size="sm"
                                onClick={() => handleCancel(interview.id)}
                                icon={XCircle}
                            >
                                Cancel
                            </Button>
                        </div>
                    )}
                </Card>
            </motion.div>
        );
    };

    const upcoming = interviews.filter(i => i.status === 'SCHEDULED' && isFuture(new Date(i.scheduledAt)));
    const past = interviews.filter(i => i.status !== 'SCHEDULED' || isPast(new Date(i.scheduledAt)));

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8 flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold text-white mb-2">My Interviews</h1>
                    <p className="text-gray-400">Manage your scheduled interviews and get AI coaching</p>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    {upcoming.length > 0 && (
                        <section className="mb-10">
                            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                                <Clock className="w-5 h-5 text-primary-400" /> Upcoming Interviews
                            </h2>
                            <div className="space-y-4">
                                {upcoming.map(i => <InterviewCard key={i.id} interview={i} />)}
                            </div>
                        </section>
                    )}

                    {past.length > 0 && (
                        <section>
                            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-gray-400" /> Past Interviews
                            </h2>
                            <div className="space-y-4">
                                {past.map(i => <InterviewCard key={i.id} interview={i} />)}
                            </div>
                        </section>
                    )}

                    {interviews.length === 0 && (
                        <Card className="p-12 text-center">
                            <Calendar className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                            <h3 className="text-xl font-semibold text-white mb-2">No interviews yet</h3>
                            <p className="text-gray-400">When a company schedules an interview, it will appear here.</p>
                        </Card>
                    )}
                </div>

                <div className="space-y-6">
                    <Card className="p-6 border-primary-500/20 bg-primary-500/5">
                        <div className="flex items-center gap-3 mb-4">
                            <Bot className="w-6 h-6 text-primary-400" />
                            <h3 className="font-bold text-white">Advanced AI Coach</h3>
                        </div>
                        <p className="text-sm text-gray-400 mb-4">Prepare better with our AI-driven interview coaching platform.</p>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li className="flex gap-2">
                                <Sparkles className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                                <span>Personalized technical questions.</span>
                            </li>
                            <li className="flex gap-2">
                                <Sparkles className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
                                <span>Behavioral prep based on role.</span>
                            </li>
                        </ul>
                    </Card>
                </div>
            </div>

            {/* AI Coach Modal */}
            <Transition appear show={isCoachOpen} as={Fragment}>
                <Dialog as="div" className="relative z-50" onClose={() => {
                    setIsCoachOpen(false);
                    setCoachStep('HINTS');
                }}>
                    <Transition.Child as={Fragment}>
                        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" />
                    </Transition.Child>
                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4">
                            <Dialog.Panel className="w-full max-w-4xl transform transition-all">
                                {coachStep === 'HINTS' ? (
                                    <AiPrepHints
                                        interviewId={selectedInterview?.id}
                                        onStartChat={() => setCoachStep('CHAT')}
                                    />
                                ) : (
                                    <div className="max-w-2xl mx-auto">
                                        <AiPrepChat interviewId={selectedInterview?.id} />
                                    </div>
                                )}
                            </Dialog.Panel>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </div>
    );
};

export default MyInterviews;
