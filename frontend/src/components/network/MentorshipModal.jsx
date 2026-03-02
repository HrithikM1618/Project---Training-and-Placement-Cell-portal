import { useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import axios from '../../lib/axios';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { X, Send } from 'lucide-react';
import Button from '../ui/Button';
import toast from 'react-hot-toast';

const MentorshipModal = ({ isOpen, onClose, alumniId, alumniName }) => {
    const [message, setMessage] = useState('');

    const requestMentorshipMutation = useMutation({
        mutationFn: async (data) => {
            const res = await axios.post(`/alumni/mentorship-requests/${alumniId}`, data);
            return res.data;
        },
        onSuccess: () => {
            toast.success('Mentorship request sent successfully!');
            setMessage('');
            onClose();
        },
        onError: (err) => {
            toast.error(err.response?.data?.message || 'Failed to send request');
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        requestMentorshipMutation.mutate({ message });
    };

    return (
        <Transition appear show={isOpen} as={Fragment}>
            <Dialog as="div" className="relative z-50" onClose={onClose}>
                <Transition.Child
                    as={Fragment}
                    enter="ease-out duration-300"
                    enterFrom="opacity-0"
                    enterTo="opacity-100"
                    leave="ease-in duration-200"
                    leaveFrom="opacity-100"
                    leaveTo="opacity-0"
                >
                    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" />
                </Transition.Child>

                <div className="fixed inset-0 overflow-y-auto">
                    <div className="flex min-h-full items-center justify-center p-4 text-center">
                        <Transition.Child
                            as={Fragment}
                            enter="ease-out duration-300"
                            enterFrom="opacity-0 scale-95"
                            enterTo="opacity-100 scale-100"
                            leave="ease-in duration-200"
                            leaveFrom="opacity-100 scale-100"
                            leaveTo="opacity-0 scale-95"
                        >
                            <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-gray-900 border border-gray-800 p-6 text-left align-middle shadow-xl transition-all">
                                <Dialog.Title
                                    as="h3"
                                    className="text-xl font-bold leading-6 text-white mb-4 flex justify-between items-center"
                                >
                                    <span>Request Mentorship</span>
                                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                                        <X className="w-5 h-5" />
                                    </button>
                                </Dialog.Title>

                                <p className="text-sm text-gray-400 mb-6">
                                    Send a short message to {alumniName} explaining why you&apos;d like them to be your mentor or what guidance you are seeking.
                                </p>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">
                                            Your Message <span className="text-red-500">*</span>
                                        </label>
                                        <textarea
                                            required
                                            rows={4}
                                            className="input-field py-2"
                                            placeholder="I am really interested in your career path in..."
                                            value={message}
                                            onChange={(e) => setMessage(e.target.value)}
                                        />
                                    </div>

                                    <div className="mt-6 flex justify-end gap-3">
                                        <Button type="button" variant="secondary" onClick={onClose}>
                                            Cancel
                                        </Button>
                                        <Button
                                            type="submit"
                                            variant="primary"
                                            icon={Send}
                                            isLoading={requestMentorshipMutation.isPending}
                                            disabled={!message.trim()}
                                        >
                                            Send Request
                                        </Button>
                                    </div>
                                </form>
                            </Dialog.Panel>
                        </Transition.Child>
                    </div>
                </div>
            </Dialog>
        </Transition>
    );
};

export default MentorshipModal;
