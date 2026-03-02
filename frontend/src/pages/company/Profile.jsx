import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Save, Building2, Globe, FileText, Image } from 'lucide-react';
import axios from '../../lib/axios';
import toast from 'react-hot-toast';
import Button from '../../components/ui/Button';

const CompanyProfile = () => {
    const [loading, setLoading] = useState(true);
    const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm();

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const response = await axios.get('/profile/company');
                const data = response.data;
                setValue('industry', data.industry);
                setValue('websiteLink', data.websiteLink);
                setValue('companyDescription', data.companyDescription);
                setValue('logoUrl', data.logoUrl);
            } catch (error) {
                console.error('Error fetching profile:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();
    }, [setValue]);

    const onSubmit = async (data) => {
        try {
            await axios.put('/profile/company', data);
            toast.success('Company profile updated successfully!');
        } catch (error) {
            console.error('Error updating profile:', error);
            toast.error('Failed to update profile.');
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500"></div>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass rounded-2xl p-8"
            >
                <div className="flex items-center gap-4 mb-8">
                    <div className="p-3 rounded-xl bg-primary-500/20 text-primary-400">
                        <Building2 className="w-8 h-8" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-white">Admin Profile</h1>
                        <p className="text-gray-400">Manage your admin details</p>
                    </div>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Industry */}
                        <div className="col-span-2 md:col-span-1">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Industry
                            </label>
                            <div className="relative">
                                <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                <input
                                    type="text"
                                    {...register('industry', { required: 'Industry is required' })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                                    placeholder="Technology, Finance, etc."
                                />
                            </div>
                            {errors.industry && (
                                <p className="mt-1 text-sm text-red-500">{errors.industry.message}</p>
                            )}
                        </div>

                        {/* Website Link */}
                        <div className="col-span-2 md:col-span-1">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Website Link
                            </label>
                            <div className="relative">
                                <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                <input
                                    type="url"
                                    {...register('websiteLink', { required: 'Website link is required' })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                                    placeholder="https://example.com"
                                />
                            </div>
                            {errors.websiteLink && (
                                <p className="mt-1 text-sm text-red-500">{errors.websiteLink.message}</p>
                            )}
                        </div>

                        {/* Logo URL */}
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Logo URL
                            </label>
                            <div className="relative">
                                <Image className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                                <input
                                    type="url"
                                    {...register('logoUrl')}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                                    placeholder="https://example.com/logo.png"
                                />
                            </div>
                        </div>

                        {/* Description */}
                        <div className="col-span-2">
                            <label className="block text-sm font-medium text-gray-300 mb-2">
                                Admin Description
                            </label>
                            <div className="relative">
                                <FileText className="absolute left-3 top-3 w-5 h-5 text-gray-500" />
                                <textarea
                                    {...register('companyDescription', { required: 'Description is required' })}
                                    rows={4}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500 transition-colors"
                                    placeholder="Tell us about yourself or your organization..."
                                />
                            </div>
                            {errors.companyDescription && (
                                <p className="mt-1 text-sm text-red-500">{errors.companyDescription.message}</p>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end pt-4">
                        <Button type="submit" isLoading={isSubmitting} icon={Save}>
                            Save Changes
                        </Button>
                    </div>
                </form>
            </motion.div>
        </div>
    );
};

export default CompanyProfile;
