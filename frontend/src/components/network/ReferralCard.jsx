import { useState } from 'react';
import { ExternalLink, Handshake } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import MentorshipModal from './MentorshipModal';

const ReferralCard = ({ referral }) => {
    const [isMentorshipModalOpen, setIsMentorshipModalOpen] = useState(false);

    return (
        <>
            <Card hover className="h-full flex flex-col relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-bl-3xl transition-opacity group-hover:opacity-10">
                    <Handshake className="w-20 h-20 text-white" />
                </div>

                <div className="flex-1 relative z-10">
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-primary-400 transition-colors">
                        {referral.jobTitle}
                    </h3>
                    <p className="text-secondary-400 font-medium mb-3">{referral.companyName}</p>

                    <p className="text-gray-400 text-sm line-clamp-3 mb-4">
                        {referral.description}
                    </p>

                    <div className="text-xs text-gray-500 mb-4">
                        Posted by Alumni ID: {referral.alumni.id}
                    </div>
                </div>

                <div className="mt-auto pt-4 border-t border-gray-800 flex flex-col gap-2 relative z-10">
                    <a
                        href={referral.applicationLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full"
                    >
                        <Button variant="secondary" className="w-full flex items-center justify-center gap-2">
                            View Job Posting <ExternalLink className="w-4 h-4" />
                        </Button>
                    </a>

                    <Button
                        variant="primary"
                        className="w-full"
                        onClick={() => setIsMentorshipModalOpen(true)}
                    >
                        Request Mentorship
                    </Button>
                </div>
            </Card>

            <MentorshipModal
                isOpen={isMentorshipModalOpen}
                onClose={() => setIsMentorshipModalOpen(false)}
                alumniId={referral.alumni.id}
                alumniName={`Alumni #${referral.alumni.id}`}
            />
        </>
    );
};

export default ReferralCard;
