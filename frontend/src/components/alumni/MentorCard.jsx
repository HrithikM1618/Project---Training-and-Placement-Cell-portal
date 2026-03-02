import { motion } from 'framer-motion';
import { Briefcase, Building2, UserCircle, Star, Send } from 'lucide-react';
import Button from '../ui/Button';

const MentorCard = ({ mentor, onConnect, isConnecting }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col h-full bg-gray-900/50 backdrop-blur-md rounded-2xl border border-white/10 overflow-hidden hover:border-primary-500/50 transition-colors group"
        >
            <div className="p-6 flex-1 flex flex-col items-center text-center">
                <div className="relative mb-4">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 flex items-center justify-center p-1">
                        <div className="w-full h-full bg-gray-900 rounded-full flex items-center justify-center">
                            <span className="text-2xl font-bold tracking-wider text-white">
                                {mentor.name.substring(0, 2).toUpperCase()}
                            </span>
                        </div>
                    </div>
                    {mentor.matchScore > 80 && (
                        <div className="absolute -top-2 -right-2 bg-yellow-500 text-gray-900 p-1.5 rounded-full shadow-lg border-2 border-gray-900" title="Top Match">
                            <Star className="w-4 h-4 fill-current" />
                        </div>
                    )}
                </div>

                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary-400 transition-colors">
                    {mentor.name}
                </h3>

                <div className="flex items-center justify-center gap-2 text-sm text-gray-400 mb-4">
                    <Briefcase className="w-4 h-4" />
                    <span>{mentor.currentRole}</span>
                    <span className="text-gray-600">•</span>
                    <Building2 className="w-4 h-4" />
                    <span>{mentor.currentCompany}</span>
                </div>

                <div className="mt-auto w-full glass p-3 rounded-xl border-primary-500/20 text-left">
                    <p className="text-xs text-primary-400 font-semibold uppercase tracking-wider mb-1 flex items-center justify-between">
                        <span>Why connect?</span>
                        <span className="text-white font-bold">{Math.round(mentor.matchScore)}% Match</span>
                    </p>
                    <p className="text-sm text-gray-300">
                        {mentor.matchReason}
                    </p>
                </div>
            </div>

            <div className="p-4 border-t border-white/5 bg-white/[0.02]">
                <Button
                    className="w-full"
                    icon={Send}
                    loading={isConnecting}
                    onClick={() => onConnect(mentor)}
                >
                    Request Mentorship
                </Button>
            </div>
        </motion.div>
    );
};

export default MentorCard;
