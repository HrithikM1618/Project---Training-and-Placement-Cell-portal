import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from '../../lib/axios';
import { motion } from 'framer-motion';
import { Search, Loader2 } from 'lucide-react';
import Card from '../../components/ui/Card';
import ReferralCard from '../../components/network/ReferralCard';

const AlumniDirectory = () => {
    const [searchTerm, setSearchTerm] = useState('');

    const { data: referrals, isLoading: loadingReferrals } = useQuery({
        queryKey: ['all-referrals'],
        queryFn: async () => {
            const res = await axios.get('/alumni/referrals');
            return res.data;
        }
    });

    const filteredReferrals = referrals?.filter(ref =>
        (ref.company?.toLowerCase() || '').includes(searchTerm.toLowerCase()) ||
        (ref.position?.toLowerCase() || '').includes(searchTerm.toLowerCase())
    );

    if (loadingReferrals) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-10 h-10 animate-spin text-primary-400" />
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                <h1 className="text-3xl font-bold text-white mb-2">Alumni Network</h1>
                <p className="text-gray-400">Connect with alumni and explore referral opportunities</p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Filters/Search Column (Placeholder for future expansion) */}
                <div className="lg:col-span-1 space-y-6">
                    <Card className="p-6">
                        <h3 className="font-semibold text-white mb-4">Search Referrals</h3>
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search by company..."
                                className="input-field pl-10"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </Card>
                </div>

                {/* Main Content Area */}
                <div className="lg:col-span-3">
                    <h2 className="text-xl font-bold text-white mb-6">Latest Opportunities</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {filteredReferrals?.length === 0 ? (
                            <div className="col-span-full text-center py-12 glass rounded-xl">
                                <h3 className="text-xl font-medium text-white mb-2">No Referrals Found</h3>
                                <p className="text-gray-400">Try adjusting your search terms.</p>
                            </div>
                        ) : (
                            filteredReferrals?.map((referral, index) => (
                                <motion.div
                                    key={referral.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.3, delay: index * 0.1 }}
                                >
                                    <ReferralCard referral={referral} />
                                </motion.div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AlumniDirectory;
