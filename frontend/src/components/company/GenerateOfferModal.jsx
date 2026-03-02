import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Dialog, Transition } from '@headlessui/react';
import { Fragment } from 'react';
import { X, FileSignature } from 'lucide-react';
import axios from '../../lib/axios';
import Button from '../ui/Button';
import toast from 'react-hot-toast';

const GenerateOfferModal = ({ isOpen, onClose, application }) => {
    const queryClient = useQueryClient();
    const [offerForm, setOfferForm] = useState({
        baseSalary: '',
        joiningDate: '',
        additionalTerms: ''
    });

    const generateOfferMutation = useMutation({
        mutationFn: async (data) => {
            const res = await axios.post(`/offers/generate/${application.id}`, data);
            return res.data;
        },
        onSuccess: () => {
            toast.success('Offer letter generated and sent!');
            // Invalidate applications query to refresh the status to OFFERED
            queryClient.invalidateQueries(['job-applications']);
            setOfferForm({ baseSalary: '', joiningDate: '', additionalTerms: '' });
            onClose();
        },
        onError: (err) => {
            toast.error(err.response?.data?.message || 'Failed to generate offer');
        }
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        // Basic validation
        if (!offerForm.baseSalary || !offerForm.joiningDate) {
            toast.error("Please fill in all required fields");
            return;
        }

        generateOfferMutation.mutate({
            ...offerForm,
            baseSalary: parseFloat(offerForm.baseSalary)
        });
    };

    if (!application) return null;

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
                                        <FileSignature className="w-5 h-5 text-primary-400" />
                                        Generate Offer Letter
                                    </div>
                                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                                        <X className="w-5 h-5" />
                                    </button>
                                </Dialog.Title>

                                <div className="mb-6 bg-gray-800/50 p-4 rounded-xl border border-gray-700/50">
                                    <p className="text-sm text-gray-400">Candidate</p>
                                    <p className="font-semibold text-white">{application.student?.name}</p>
                                    <p className="text-sm text-gray-400 mt-2">Role</p>
                                    <p className="font-semibold text-white">{application.job?.title}</p>
                                </div>

                                <form onSubmit={handleSubmit} className="space-y-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-1">
                                                Base Salary (Annual) <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="number"
                                                required
                                                min="0"
                                                step="1000"
                                                className="input-field"
                                                value={offerForm.baseSalary}
                                                onChange={(e) => setOfferForm({ ...offerForm, baseSalary: e.target.value })}
                                                placeholder="e.g. 1000000"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-300 mb-1">
                                                Joining Date <span className="text-red-500">*</span>
                                            </label>
                                            <input
                                                type="date"
                                                required
                                                className="input-field"
                                                value={offerForm.joiningDate}
                                                onChange={(e) => setOfferForm({ ...offerForm, joiningDate: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-medium text-gray-300 mb-1">
                                            Additional Terms & Conditions
                                        </label>
                                        <textarea
                                            rows={4}
                                            className="input-field py-2"
                                            placeholder="Any special clauses, equity grants, relocation bonuses, etc."
                                            value={offerForm.additionalTerms}
                                            onChange={(e) => setOfferForm({ ...offerForm, additionalTerms: e.target.value })}
                                        />
                                    </div>

                                    <div className="mt-8 flex justify-end gap-3">
                                        <Button type="button" variant="secondary" onClick={onClose}>
                                            Cancel
                                        </Button>
                                        <Button
                                            type="submit"
                                            variant="primary"
                                            icon={FileSignature}
                                            isLoading={generateOfferMutation.isPending}
                                        >
                                            Issue Offer &rarr;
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

export default GenerateOfferModal;
