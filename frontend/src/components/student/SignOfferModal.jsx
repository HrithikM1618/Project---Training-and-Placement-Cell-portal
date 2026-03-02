import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { X, CheckCircle, PenTool } from 'lucide-react';
import axios from '../../lib/axios';
import Button from '../ui/Button';
import toast from 'react-hot-toast';

const SignOfferModal = ({ isOpen, onClose, offer }) => {
    const queryClient = useQueryClient();
    const [signature, setSignature] = useState('');

    const acceptOfferMutation = useMutation({
        mutationFn: async () => {
            const res = await axios.patch(`/offers/${offer.id}/accept`, { signature });
            return res.data;
        },
        onSuccess: () => {
            toast.success('Offer logically signed and accepted! Congratulations!');
            queryClient.invalidateQueries(['student-applications']);
            queryClient.invalidateQueries(['student-offers']);
            setSignature('');
            onClose();
        },
        onError: (err) => {
            toast.error(err.response?.data?.message || 'Failed to accept offer');
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!signature || signature.trim().length === 0) {
            toast.error("Please provide your digital signature to accept");
            return;
        }

        acceptOfferMutation.mutate();
    };

    if (!offer) return null;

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
                            <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-2xl bg-gray-900 border border-gray-800 p-6 text-left align-middle shadow-xl transition-all">
                                <Dialog.Title
                                    as="h3"
                                    className="text-xl font-bold leading-6 text-white mb-4 flex justify-between items-center"
                                >
                                    <div className="flex items-center gap-2">
                                        <PenTool className="w-5 h-5 text-emerald-400" />
                                        Digitally Sign Offer
                                    </div>
                                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                                        <X className="w-5 h-5" />
                                    </button>
                                </Dialog.Title>

                                <div className="mb-6 bg-emerald-500/10 p-4 rounded-xl border border-emerald-500/20 text-sm text-emerald-300">
                                    By typing your full legal name below, you officially accept the offer parameters presented by {offer.company?.companyProfile?.companyName || 'the company'} and agree to join on {new Date(offer.joiningDate).toLocaleDateString()}.
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">
                                            Digital Signature (Full legal name)
                                        </label>
                                        <input
                                            type="text"
                                            required
                                            className="input-field font-serif italic text-lg tracking-wide bg-gray-800"
                                            value={signature}
                                            onChange={(e) => setSignature(e.target.value)}
                                            placeholder="Your Signature"
                                            autoComplete="off"
                                        />
                                    </div>

                                    <div className="mt-8 flex justify-end gap-3">
                                        <Button type="button" variant="secondary" onClick={onClose}>
                                            Cancel
                                        </Button>
                                        <Button
                                            type="submit"
                                            variant="success"
                                            icon={CheckCircle}
                                            isLoading={acceptOfferMutation.isPending}
                                            disabled={!signature.trim()}
                                        >
                                            Sign & Accept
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

export default SignOfferModal;
