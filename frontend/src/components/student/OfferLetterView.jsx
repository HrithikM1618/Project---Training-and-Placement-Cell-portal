import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { X, FileText, Calendar, DollarSign, Briefcase, Building, AlertCircle } from 'lucide-react';
import axios from '../../lib/axios';
import Button from '../ui/Button';
import toast from 'react-hot-toast';
import SignOfferModal from './SignOfferModal';

const OfferLetterView = ({ isOpen, onClose, applicationId }) => {
    const queryClient = useQueryClient();
    const [isSignModalOpen, setIsSignModalOpen] = useState(false);

    const { data: offer, isLoading } = useQuery({
        queryKey: ['offer-details', applicationId],
        queryFn: async () => {
            const res = await axios.get(`/offers/application/${applicationId}`);
            return res.data;
        },
        enabled: isOpen && !!applicationId,
        retry: false
    });

    const rejectOfferMutation = useMutation({
        mutationFn: async () => {
            if (!offer) return;
            const res = await axios.patch(`/offers/${offer.id}/reject`);
            return res.data;
        },
        onSuccess: () => {
            toast.success('Offer rejected successfully.');
            queryClient.invalidateQueries(['student-applications']);
            queryClient.invalidateQueries(['offer-details', applicationId]);
        },
        onError: () => {
            toast.error('Failed to reject offer');
        }
    });

    const handleReject = () => {
        if (window.confirm("Are you sure you want to reject this offer? This action cannot be undone.")) {
            rejectOfferMutation.mutate();
        }
    };

    return (
        <>
            <Transition appear show={isOpen} as={Fragment}>
                <Dialog as="div" className="relative z-40" onClose={onClose}>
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
                                <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-gray-900 border border-gray-800 p-8 text-left align-middle shadow-xl transition-all">
                                    <Dialog.Title
                                        as="h3"
                                        className="text-2xl font-bold leading-6 text-white mb-6 flex justify-between items-center pb-4 border-b border-gray-800"
                                    >
                                        <div className="flex items-center gap-3">
                                            <FileText className="w-6 h-6 text-primary-400" />
                                            Official Offer Letter
                                        </div>
                                        <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                                            <X className="w-6 h-6" />
                                        </button>
                                    </Dialog.Title>

                                    {isLoading ? (
                                        <div className="animate-pulse space-y-4">
                                            <div className="h-4 bg-gray-800 rounded w-3/4"></div>
                                            <div className="h-12 bg-gray-800 rounded"></div>
                                            <div className="h-4 bg-gray-800 rounded w-1/2"></div>
                                        </div>
                                    ) : !offer ? (
                                        <div className="text-center py-8">
                                            <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-3" />
                                            <p className="text-gray-400">Offer details not found or not yet generated.</p>
                                        </div>
                                    ) : (
                                        <div className="space-y-6">
                                            {/* Status Banner */}
                                            {offer.status === 'ACCEPTED' && (
                                                <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-4 py-3 rounded-lg flex items-center justify-between">
                                                    <span className="font-semibold">You have accepted this offer!</span>
                                                    <span className="text-sm">Signed: {new Date(offer.signedAt).toLocaleDateString()}</span>
                                                </div>
                                            )}
                                            {offer.status === 'REJECTED' && (
                                                <div className="bg-red-500/10 border border-red-500/20 text-red-400 px-4 py-3 rounded-lg font-semibold">
                                                    You have rejected this offer.
                                                </div>
                                            )}

                                            <div className="grid grid-cols-2 gap-6 bg-gray-800/30 p-6 rounded-xl border border-gray-700/50">
                                                <div>
                                                    <p className="text-sm text-gray-400 flex items-center gap-2 mb-1">
                                                        <Building className="w-4 h-4" /> Company
                                                    </p>
                                                    <p className="font-semibold text-white text-lg">{offer.company?.companyProfile?.companyName || offer.company?.name}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-400 flex items-center gap-2 mb-1">
                                                        <Briefcase className="w-4 h-4" /> Role
                                                    </p>
                                                    <p className="font-semibold text-white text-lg">{offer.application?.job?.title}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-400 flex items-center gap-2 mb-1">
                                                        <DollarSign className="w-4 h-4" /> Base Salary (LPA)
                                                    </p>
                                                    <p className="font-semibold text-emerald-400 text-lg">₹{offer.baseSalary.toLocaleString()}</p>
                                                </div>
                                                <div>
                                                    <p className="text-sm text-gray-400 flex items-center gap-2 mb-1">
                                                        <Calendar className="w-4 h-4" /> Date of Joining
                                                    </p>
                                                    <p className="font-semibold text-white text-lg">{new Date(offer.joiningDate).toLocaleDateString('en-IN', {
                                                        day: 'numeric', month: 'long', year: 'numeric'
                                                    })}</p>
                                                </div>
                                            </div>

                                            {offer.additionalTerms && (
                                                <div>
                                                    <h4 className="text-md font-semibold text-white mb-2">Additional Terms & Conditions</h4>
                                                    <div className="bg-gray-800/30 p-4 rounded-lg border border-gray-700/50 text-gray-300 text-sm whitespace-pre-wrap">
                                                        {offer.additionalTerms}
                                                    </div>
                                                </div>
                                            )}

                                            {offer.status === 'ACCEPTED' && offer.studentSignature && (
                                                <div className="mt-8 pt-6 border-t border-gray-800">
                                                    <p className="text-sm text-gray-400 mb-2">Digital Signature</p>
                                                    <p className="text-2xl font-serif italic text-white tracking-wide">{offer.studentSignature}</p>
                                                </div>
                                            )}

                                            {offer.status === 'PENDING' && (
                                                <div className="mt-8 flex justify-end gap-4 pt-6 border-t border-gray-800">
                                                    <Button variant="danger" onClick={handleReject} isLoading={rejectOfferMutation.isPending}>
                                                        Reject Offer
                                                    </Button>
                                                    <Button variant="success" onClick={() => setIsSignModalOpen(true)}>
                                                        Review & Sign
                                                    </Button>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>

            {/* Signature Modal */}
            {offer && (
                <SignOfferModal
                    isOpen={isSignModalOpen}
                    onClose={() => setIsSignModalOpen(false)}
                    offer={offer}
                />
            )}
        </>
    );
};

export default OfferLetterView;
