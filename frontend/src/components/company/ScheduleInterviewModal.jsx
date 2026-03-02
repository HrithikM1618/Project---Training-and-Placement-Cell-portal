import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Link as LinkIcon, FileText } from 'lucide-react';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { useInterviews } from '../../hooks/useInterviews';
import toast from 'react-hot-toast';

const ScheduleInterviewModal = ({ isOpen, onClose, application }) => {
    const [scheduledAt, setScheduledAt] = useState('');
    const [meetLink, setMeetLink] = useState('');
    const [notes, setNotes] = useState('');
    const { scheduleInterview, isScheduling } = useInterviews();

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!scheduledAt) {
            toast.error('Please select a date and time');
            return;
        }

        try {
            // Need to format to LocalDateTime string (e.g., 2024-05-20T10:00:00)
            const formattedDate = new Date(scheduledAt).toISOString().slice(0, 16);

            await scheduleInterview({
                applicationId: application.id,
                scheduledAt: formattedDate,
                meetLink,
                notes
            });
            toast.success('Interview scheduled successfully!');
            onClose();
        } catch {
            toast.error('Failed to schedule interview');
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        onClick={onClose}
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative w-full max-w-md bg-gray-900 border border-white/10 shadow-2xl rounded-2xl overflow-hidden p-6"
                    >
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold text-white">Schedule Interview</h2>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="mb-6 bg-white/5 p-4 rounded-lg flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary-500/20 flex items-center justify-center font-bold text-primary-400">
                                {application?.student?.name?.charAt(0) || 'U'}
                            </div>
                            <div>
                                <p className="text-white font-medium">{application?.student?.name}</p>
                                <p className="text-gray-400 text-sm">{application?.student?.email}</p>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                                    Date & Time *
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                        <Calendar className="h-5 w-5 text-gray-500" />
                                    </div>
                                    <input
                                        type="datetime-local"
                                        required
                                        value={scheduledAt}
                                        onChange={(e) => setScheduledAt(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                                    Meeting Link / Location
                                </label>
                                <Input
                                    icon={LinkIcon}
                                    placeholder="e.g. Google Meet link or Office Address"
                                    value={meetLink}
                                    onChange={(e) => setMeetLink(e.target.value)}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1.5">
                                    Instructions for Candidate
                                </label>
                                <div className="relative">
                                    <div className="absolute top-3 left-3 pointer-events-none">
                                        <FileText className="h-5 w-5 text-gray-500" />
                                    </div>
                                    <textarea
                                        rows={3}
                                        placeholder="Add any specific instructions or preparation notes..."
                                        value={notes}
                                        onChange={(e) => setNotes(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2 bg-gray-800/50 border border-gray-700/50 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 transition-all resize-none"
                                    />
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <Button
                                    type="button"
                                    variant="ghost"
                                    onClick={onClose}
                                    className="flex-1"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    variant="primary"
                                    className="flex-1"
                                    isLoading={isScheduling}
                                >
                                    Schedule
                                </Button>
                            </div>
                        </form>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default ScheduleInterviewModal;
